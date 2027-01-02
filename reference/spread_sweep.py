"""T33. From the root, run python3 reference/spread_sweep.py (standard library)."""
import csv
from collections import Counter
from fractions import Fraction as F
from html import escape
from itertools import product
from pathlib import Path
from typing import NamedTuple

from spread_search import T27, branches, scores

DOCS = Path(__file__).resolve().parents[1] / 'docs'
SHARES = range(0, 101, 5)
FEES = (0, 50, 100, 109, 110, 111, 150, 200)
N = T27.opportunities
CAUSES = {'B': 'buy', 'S': 'skip', 'Q': 'quote', 'M': 'market', 'O': 'sit_out'}


class Plan(NamedTuple):
    immediate: str = ''
    win: str = ''
    loss: str = ''

    @property
    def buys(self):
        return not self.immediate


def tree(share):
    """Rows are (reach probability conditional on taking this path, gross scores)."""
    m = T27._replace(informed=share)
    return [(F(1), scores(m, m.prior))] + [
        (b.probability, scores(m, b.posterior)) for b in branches(m)
    ]


def immediate(nodes):
    values = nodes[0][1]
    return Plan(max(values, key=values.get))


def net(plan, nodes, fee):
    return sum(q * values[action] for action, (q, values) in zip(plan, nodes)
               if action) - (fee if plan.buys else 0)


def choose(nodes, fee):
    # scores() inserts actions in tie order. Stable max prefers stopping first.
    buy = Plan('', *(max(values, key=values.get) for _, values in nodes[1:]))
    return max((immediate(nodes), buy), key=lambda plan: net(plan, nodes, fee))


def explain(plan, nodes, fee, optimum):
    """Root regret, then commitment regret on the policy's own reachable paths."""
    costs = dict.fromkeys(CAUSES, F(0))
    constrained = sum(q * max(values.values()) for action, (q, values)
                      in zip(plan, nodes) if action) - (fee if plan.buys else 0)
    costs['B' if plan.buys else 'S'] = optimum - constrained
    for action, (q, values) in zip(plan, nodes):
        if not action:
            continue
        best = max(values.values())
        if action == 'sit out' or best == values['sit out']:
            costs['O'] += q * (best - values[action])
        else:
            # Optimize the quote in the chosen market before comparing markets.
            within = max(v for a, v in values.items() if a[0] == action[0])
            costs['Q'] += q * (within - values[action])
            costs['M'] += q * (best - within)
    assert min(costs.values()) >= 0
    assert sum(costs.values()) == optimum - net(plan, nodes, fee)
    return costs


def sweep():
    assumed = tree(T27.informed)
    fixed = immediate(assumed)
    assert fixed == Plan('A wide')
    rows = {}
    for pct, cents in product(SHARES, FEES):
        truth, fee = tree(F(pct, 100)), F(cents, 100)
        adaptive, benchmark = choose(assumed, fee), choose(truth, fee)
        optimum = net(benchmark, truth, fee)
        # Independently check all 5 immediate and 25 contingent plans.
        actions = truth[0][1].keys()
        assert optimum == max(
            max(truth[0][1].values()),
            max(net(Plan('', w, l), truth, fee) for w, l in product(actions, repeat=2)))
        row = dict(true_share_pct=pct, clue_fee=f'{cents // 100}.{cents % 100:02}')
        for name, plan in [('fixed', fixed), ('adaptive40', adaptive), ('benchmark', benchmark)]:
            value = net(plan, truth, fee)
            assert value <= optimum
            for key, item in dict(buy=int(plan.buys), **plan._asdict(), net_round=value,
                                  net_per_opportunity=value/N,
                                  gap_per_opportunity=(optimum-value)/N).items():
                row[f'{name}_{key}'] = item
        costs = explain(adaptive, truth, fee, optimum)
        row['causes'] = ''.join(k for k in costs if costs[k]) or '-'
        for key, label in CAUSES.items():
            row[f'adaptive40_{label}_cost_per_opportunity'] = costs[key]/N
        if pct == 40:
            assert adaptive == benchmark and row['adaptive40_gap_per_opportunity'] == 0
            assert row['fixed_net_round'] == 23
            if cents == 100:
                assert adaptive == Plan('', 'A tight', 'A wide') and optimum == F(231, 10)
                assert row['fixed_gap_per_opportunity'] == F(1, 300)
            if cents == 110:
                assert net(Plan('', 'A tight', 'A wide'), truth, fee) == optimum == 23
                assert adaptive == fixed
        if (pct, cents) == (50, 100):
            assert benchmark == fixed and adaptive == Plan('', 'A tight', 'A wide')
            assert optimum == F(35, 2) and row['adaptive40_net_round'] == F(137, 8)
            assert costs['B'] == F(3, 8)
        rows[pct, cents] = row
    assert len(rows) == 168
    return rows


def chart(rows):
    """A static SVG with exact fractions in cell tooltips. Only labels are rounded."""
    ink = '#15342f'
    colors = {'-': '#edf1ec', 'B': '#ffd9b3', 'S': '#ecd7f9', 'Q': '#b9e2f4',
              'O': '#f8c4c8', 'M': '#e4e0ac'}
    svg = ['<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="870" '
           'viewBox="0 0 1280 870" font-family="Arial, sans-serif" fill="#15342f">',
           '<title>Expected points lost per opportunity by the adaptive 40% policy</title>',
           '<rect width="1280" height="870" fill="#fffdf8"/>']

    def label(x, y, text, size=16, weight=400, anchor='start', color=ink):
        svg.append(f'<text x="{x}" y="{y}" font-size="{size}" font-weight="{weight}" '
                   f'text-anchor="{anchor}" fill="{color}">{escape(text)}</text>')

    label(44, 53, 'What does assuming 40% cost?', 36, 700)
    label(44, 88, 'Expected points lost per opportunity against the true-share benchmark. Each cell shows the gap and its cause.', 19)
    label(44, 127, 'TRUE INFORMED SHARE', 14, 700)
    label(1235, 127, 'CLUE FEE IN POINTS', 14, 700, 'end')
    for j, cents in enumerate(FEES):
        label(195 + j*139, 154, rows[0, cents]['clue_fee'], 17, 700, 'middle')
    for i, pct in enumerate(SHARES):
        y = 165 + 25*i
        label(100, y+17, f'{pct}%', 16, 700 if pct == 40 else 400, 'end')
        for j, cents in enumerate(FEES):
            x = 127 + 139*j
            row = rows[pct, cents]
            code, gap = row['causes'], row['adaptive40_gap_per_opportunity']
            highlight = (pct, cents) in [(35, 100), (50, 100)]
            border = ' stroke="#15342f" stroke-width="2"' if highlight else ''
            svg.append(f'<g><title>{pct}% / fee {row["clue_fee"]} / gap {gap} / {code}</title>'
                       f'<rect x="{x}" y="{y}" width="136" height="23" rx="3" '
                       f'fill="{colors.get(code, "#c3d4dc")}"{border}/>')
            if gap:
                label(x+14, y+17, f'{float(gap):.4f}', 15)
                label(x+120, y+17, code, 14, 700, 'end')
            else:
                label(x+68, y+17, '0', 15, 400, 'middle', '#527266')
            svg.append('</g>')
    label(44, 722, 'B  Bought needlessly  ·  S  Skipped a useful clue  ·  Q  Wrong quote  ·  O  Trade vs sit out  ·  M  Wrong market', 17, 700)
    label(44, 751, 'Combined letters indicate multiple costs. Zero means no loss. No market-selection cost occurs on this grid.', 16)
    label(44, 795, '35% at fee 1.00', 17, 700)
    label(224, 795, 'Both buy and choose A tight after a win or A wide after a loss. The gap is zero.', 17)
    label(44, 829, '50% at fee 1.00', 17, 700)
    label(224, 829, 'The clue adds only 0.625 before its fee. Buying costs 0.375 per round, or 0.0125 per opportunity.', 17)
    return '\n'.join(svg + ['</svg>', ''])


if __name__ == '__main__':
    if not __debug__:
        raise SystemExit('Run without -O to enable verification.')
    data = sweep()
    with (DOCS / 'spread-sweep.csv').open('w', encoding='utf-8', newline='') as out:
        writer = csv.DictWriter(out, fieldnames=next(iter(data.values())).keys(), lineterminator='\n')
        writer.writeheader()
        writer.writerows(data.values())
    (DOCS / 'spread-sweep.svg').write_text(chart(data), encoding='utf-8')
    print('PASS | 168 cells, benchmark dominance, 40% agreement, both anchors and 50% hand check')
    print('Adaptive 40% gap causes:', dict(Counter(row['causes'] for row in data.values())))
