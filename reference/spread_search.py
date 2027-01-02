"""T28. Run python3 reference/spread_search.py [--all] from the repo root.

GRID is the Cartesian product in Model field order. Only the uninformed
wide fill varies among execution rules. The historical trade is always tight.
Use --all to print every qualifying configuration with its two runners-up.
"""
import argparse
from fractions import Fraction as F
from itertools import product
from typing import NamedTuple


class Model(NamedTuple):
    opportunities: int
    prior: F  # P(A is random)
    informed: F  # in the mixed market
    wide_fill: F  # uninformed customers
    fee: F


GRID = (
    (25, 30, 35),
    (F(1, 2), F(3, 5), F(2, 3), F(7, 10)),
    (F(3, 10), F(2, 5), F(1, 2)),
    (F(1, 5), F(1, 4), F(3, 10)),
    (F(1, 2), F(1), F(3, 2)),
)
T27 = Model(30, F(2, 3), F(2, 5), F(1, 4), F(1))
LOW, HIGH = 90, 110
HALF = F(1, 2)


def scores(m, p):
    """Gross round expectations in deterministic tie order."""
    values = {'sit out': F(0)}
    for market, mixed in [('A', 1 - p), ('B', p)]:
        x = mixed * m.informed
        for quote, bid, ask, fill in [('tight', 98, 102, F(1)),
                                      ('wide', 94, 106, m.wide_fill)]:
            # A random side and settlement produce four equally likely payoffs.
            random_mean = F(ask - LOW + ask - HIGH + LOW - bid + HIGH - bid, 4)
            informed_mean = HALF * (ask - HIGH + LOW - bid)
            # Informed orders always fill. Missed orders contribute zero.
            mean = (1 - x) * fill * random_mean + x * informed_mean
            values[f'{market} {quote}'] = m.opportunities * mean
    return values


class Branch(NamedTuple):
    probability: F
    posterior: F
    best: str
    gross: F
    rival: str
    margin: F


def branches(m):
    # Conditional on either historical side, only random customers can lose.
    win_r, win_m = HALF, (1 - m.informed) * HALF
    for r, mixed in [(win_r, win_m), (1 - win_r, 1 - win_m)]:
        probability = m.prior * r + (1 - m.prior) * mixed
        p = m.prior * r / probability
        values = scores(m, p)
        best, rival = sorted(values, key=values.get, reverse=True)[:2]
        yield Branch(probability, p, best, values[best], rival,
                     values[best] - values[rival])


class Result(NamedTuple):
    model: Model
    immediate: str
    value: F
    win: Branch
    loss: Branch
    gross: F

    @property
    def threshold(self):
        return self.gross - self.value


def search():
    for params in product(*GRID):
        m = Model(*params)
        w, l = branches(m)
        if min(w.margin, l.margin) <= 0 or 'sit out' in (w.best, l.best):
            continue
        market, quote = w.best.split()
        other_market, other_quote = l.best.split()
        if market != other_market or quote == other_quote:
            continue
        now = scores(m, m.prior)
        immediate = max(now, key=now.get)
        gross = w.probability * w.gross + l.probability * l.gross
        if gross - m.fee > now[immediate]:
            yield Result(m, immediate, now[immediate], w, l, gross)


def report(result):
    m, action, value, w, l, gross = result
    print(f'n={m.opportunities} prior={m.prior} informed={m.informed} '
          f'wide_fill={m.wide_fill} fee={m.fee}')
    print(f'  Immediate: {action} = {value}')
    for label, b in [('W', w), ('L', l)]:
        net = b.gross - m.fee
        print(f'  {label}: P={b.probability} posterior={b.posterior} '
              f'net {b.best}={net}, runner-up {b.rival}={net - b.margin}, '
              f'margin={b.margin}')
    print(f'  Buy gross={gross} net={gross - m.fee} '
          f'advantage={result.threshold - m.fee} break-even fee={result.threshold}')


def check_t27(result):
    # Regression expectations only. No score table participates in the search.
    m, action, value, w, l, gross = result
    if (action, value, gross, gross - m.fee, result.threshold) != (
            'A wide', 23, F(241, 10), F(231, 10), F(11, 10)):
        raise AssertionError(result)
    for b, denominator, best, net, rival, rival_net in [
        (w, 13, 'A tight', 407, 'A wide', 374),
        (l, 17, 'A wide', 286, 'A tight', 163),
    ]:
        if (b.probability, b.posterior, b.best, b.gross - m.fee,
            b.rival, b.gross - m.fee - b.margin) != (
                F(denominator, 30), F(10, denominator), best, F(net, denominator),
                rival, F(rival_net, denominator)):
            raise AssertionError(b)
    for offset, expected in [(-1, 'wins'), (0, 'ties'), (1, 'loses')]:
        fee = result.threshold + F(offset, 100)
        net = sum(b.probability * (b.gross - fee) for b in (w, l))
        outcome = 'wins' if net > value else 'loses' if net < value else 'ties'
        if outcome != expected:
            raise AssertionError((fee, net, value))
        print(f'  PASS fee={fee} net={net}: buying {outcome} vs {value}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--all', action='store_true', help='show every match')
    args = parser.parse_args()
    matches = list(search())
    print(f'{len(matches)} matches among {sum(1 for _ in product(*GRID))} cases')
    if args.all:
        for match in matches:
            if match.model != T27:
                report(match)
    recovered, = [match for match in matches if match.model == T27]
    print('T27 recovered')
    report(recovered)
    check_t27(recovered)
