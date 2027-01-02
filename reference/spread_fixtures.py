"""Print T29 fixtures as JSON. Run with Python 3.10+ from the project root."""
import json
from fractions import Fraction as F

from spread_search import T27, branches, scores


def decisions(model):
    outcomes = list(branches(model))
    nodes = {}
    for evidence, probability, p in [('start', F(1), model.prior),
                                     ('W', outcomes[0].probability, outcomes[0].posterior),
                                     ('L', outcomes[1].probability, outcomes[1].posterior)]:
        values = scores(model, p)
        if evidence == 'start':
            values['buy'] = sum(b.probability * b.gross for b in outcomes) - model.fee
        else:
            values = {a: v - model.fee for a, v in values.items()}
        best = max(values.values())
        nodes[evidence] = dict(probability=probability, probabilityARandom=p, values=values,
                               optimalActions=[a for a, v in values.items() if v == best])
    return nodes


def draws(seed):
    """Unsigned 32-bit Mulberry32 draws as exact probabilities."""
    mask = 2**32 - 1
    while True:
        seed = (seed + 0x6D2B79F5) & mask
        t = ((seed ^ (seed >> 15)) * (seed | 1)) & mask
        t ^= (t + (t ^ (t >> 7)) * (t | 61)) & mask
        yield F(t ^ (t >> 14), 2**32)


def settlement(model, seed, action, purchased):
    rng = draws(seed)
    random_market = 'A' if next(rng) < model.prior else 'B'

    def order(market):
        high, informed, buy, accept = (next(rng) for _ in range(4))
        knows = market != random_market and informed < model.informed
        high = high < F(1, 2)
        buys = high if knows else buy < F(1, 2)
        return buys != high, knows or accept < model.wide_fill

    clue = 'W' if order('A')[0] else 'L'
    future = {m: [order(m) for _ in range(model.opportunities)] for m in 'AB'}
    payoffs = []
    if action != 'sit out':
        market, quote = action.split()
        for win, accepted in future[market]:
            if quote == 'tight':
                payoffs.append(12 if win else -8)
            else:
                payoffs.append((16 if win else -4) if accepted else 0)
    gross = sum(payoffs)
    fee = model.fee if purchased else F(0)
    return dict(seed=seed, action=action, purchased=purchased, randomMarket=random_market,
                clue=clue, payoffs=payoffs, fills=sum(x != 0 for x in payoffs),
                gross=gross, totalFees=fee, net=gross - fee)


def fixtures():
    cases = {
        'flagship': T27,
        'below': T27._replace(fee=F(109, 100)),
        'tie': T27._replace(fee=F(11, 10)),
        'above': T27._replace(fee=F(111, 100)),
        'sit': T27._replace(prior=F(1, 2), informed=F(3, 5), fee=F(30)),
        'allCommitmentsTie': T27._replace(prior=F(1, 2), wide_fill=F(1, 6), fee=F(30)),
    }
    result = {}
    for name, m in cases.items():
        rounds = [settlement(m, 26, 'A wide', True)]
        if name == 'flagship':
            rounds = [settlement(m, seed, action, paid) for seed in (0, 1, 2)
                      for action in scores(m, m.prior) for paid in (False, True)]
            rounds.extend(settlement(m, 1810, "A wide", paid) for paid in (False, True))
        result[name] = dict(model=dict(opportunities=m.opportunities, prior=float(m.prior),
                                       informed=float(m.informed), wideFill=float(m.wide_fill),
                                       fee=float(m.fee)),
                            nodes=decisions(m), rounds=rounds)
    return json.loads(json.dumps(result, default=str))


if __name__ == '__main__':
    print(json.dumps(fixtures(), indent=2))
