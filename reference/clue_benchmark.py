"""Pricing clues in two synthetic markets. Python 3.10+ and standard library only.

Reference calculation for design review, not the web game. All amounts are points.
Run: python3 clue_benchmark.py --rounds 1000000 --seed 241226
Or:  python3 clue_benchmark.py --json > cases.json
Use --trades, --first and --second for a custom two-clue experiment.
The JSON contains exact-model values rounded to floating point for display.
'free' commits without any paid evidence. 'one' always buys the first clue.
'all' always buys every available clue. 'optimal' chooses whether to buy at
each step to maximize expected net points. All break ties in favor of A, then B.

W and L always describe the DEALER on a historical trade in market A.
R means every customer chooses a side randomly. M means 40% know the value.
A and B have opposite types. The type assignment lasts one round. The 1,000
direction-only records can be integrated out because their likelihood is the
same under either assignment. All historical and future values are fresh.
"""

import argparse
from fractions import Fraction as F
from functools import lru_cache
import json
from math import comb, sqrt
from random import Random

CASES = {
    "one_clue": (10, (3,)),
    "second_clue": (10, (3, 1)),
    "short_round": (5, (3, 1)),
    "unlock": (12, (5, 1)),
}
WIN_R, WIN_M = F(1, 2), F(3, 10)


def likelihood(history, p_win):
    return p_win ** history.count("W") * (1 - p_win) ** history.count("L")


def belief(history):
    """P(A is R | visible history) and probability of this history under equal priors."""
    if any(x not in "WL" for x in history):
        raise ValueError("History can contain W and L only")
    r, m = likelihood(history, WIN_R), likelihood(history, WIN_M)
    return r / (r + m), (r + m) / 2


@lru_cache(None)
def decision(n, fees, history=""):
    """Branch values before already-paid fees. Each future fee appears once."""
    if len(history) > len(fees):
        raise ValueError("History exceeds the number of clues")
    p, _ = belief(history)
    a = 2 * n * (2 * p - 1)
    actions = {"A": a, "B": -a}
    if len(history) < len(fees):
        pw = p * WIN_R + (1 - p) * WIN_M
        after_win = max(decision(n, fees, history + "W").values())
        after_loss = max(decision(n, fees, history + "L").values())
        actions["buy"] = pw * after_win + (1 - pw) * after_loss - fees[len(history)]
    return actions


def action(n, fees, h, rule):
    """Predefined rules choose the more likely random market when they stop."""
    choices = decision(n, fees, h)
    if "buy" in choices:
        if rule == "optimal":
            return max(choices, key=choices.get)  # Stop at a tie
        if rule == "all" or (rule == "one" and not h):
            return "buy"
    return "A" if choices["A"] >= choices["B"] else "B"


def leaves(n, fees, rule, h=""):
    a = action(n, fees, h, rule)
    if a == "buy":
        for symbol in "WL":
            yield from leaves(n, fees, rule, h + symbol)
    else:
        yield h, a


def loss_probability(n, fee, p):
    """Integer score for k wins is 20*k - 8*n - fee. Zero is a tie."""
    return sum((comb(n, k) * p**k * (1 - p)**(n - k)
                for k in range(n + 1) if 20 * k - 8 * n - fee < 0), F(0))


def exact(n, fees, rule):
    correct = paid = loss = mass = F(0)
    for h, market in leaves(n, fees, rule):
        p, prob = belief(h)
        chance_right = p if market == "A" else 1 - p
        cost = sum(fees[:len(h)])
        correct += prob * chance_right
        paid += prob * cost
        mass += prob
        loss += prob * (chance_right * loss_probability(n, cost, WIN_R)
                        + (1 - chance_right) * loss_probability(n, cost, WIN_M))
    assert mass == 1
    ev = 2 * n * (2 * correct - 1) - paid
    if rule == "optimal":
        assert ev == max(decision(n, fees).values())
    return {"accuracy": float(correct), "mean_fee": float(paid),
            "mean_net": float(ev), "p_negative": float(loss)}


def audit(n, fees, history, market, wins):
    """Explain a completed round without grading past choices using future facts.

    Conditional action values assume optimal continuation. At each purchase
    we charge any gap to the best action, then record the surprise from the
    newly observed clue. Trade outcomes add the final, separate surprise.
    """
    if market not in ("A", "B") or not 0 <= wins <= n or len(history) > len(fees):
        raise ValueError("Check market, wins and number of clues")
    if any(c not in "WL" for c in history):
        raise ValueError("Use W and L for the past dealer outcomes")
    start = max(decision(n, fees).values())
    missed = surprise = F(0)
    for i in range(len(history)):
        before = decision(n, fees, history[:i])
        after = decision(n, fees, history[:i+1])
        missed += max(before.values()) - before["buy"]
        surprise += max(after.values()) - (before["buy"] + fees[i])
    end = decision(n, fees, history)
    missed += max(end.values()) - end[market]
    gross = 20 * wins - 8 * n
    settlement = gross - end[market]
    net = gross - sum(fees[:len(history)])
    assert start - missed + surprise + settlement == net
    return {"best_start": float(start), "points_forgone": float(missed),
            "clue_surprise": float(surprise), "trade_surprise": float(settlement),
            "net": net}


def cases_json(cases):
    """Optional reference fixtures for matching the TypeScript scoring code."""
    result = {}
    for name, (n, fees) in cases.items():
        nodes = {}

        def visit(h):
            vals = decision(n, fees, h)
            best = max(vals.values())
            nodes[h or "start"] = {
                "p_A_random": float(belief(h)[0]),
                "future_ev": {a: float(x) for a, x in vals.items()},
                "points_forgone": {a: float(best - x) for a, x in vals.items()},
                "optimal_actions": [a for a, x in vals.items() if x == best],
            }
            if "buy" in vals:
                visit(h + "W")
                visit(h + "L")

        visit("")
        result[name] = {
            "trades": n, "fees": fees, "nodes": nodes,
            "policies": {k: exact(n, fees, k) for k in ("free", "one", "all", "optimal")},
        }
    return result


def interval(total, squares, count):
    mean = total / count
    se = sqrt(max(0.0, (squares - total * mean) / (count - 1)) / count)
    return f"{mean:+.4f}  [{mean-1.96*se:+.4f}, {mean+1.96*se:+.4f}]"


def simulate(n, fees, rounds, seed):
    """Independent raw-trade generator and paired policy comparison.

    Each policy sees the same pre-generated round. The solver does not receive
    hidden labels or future payoffs. Sampling error is across whole rounds.
    """
    rand = Random(seed).random

    def trade(is_random):
        high = rand() < 0.5
        informed = rand() < 0.4 and not is_random
        random_buy = rand() < 0.5
        customer_buys = high if informed else random_buy
        value = 110 if high else 90
        return 102 - value if customer_buys else value - 98

    rules = ("free", "one", "all", "optimal")
    plans = {}
    for first in "WL":
        for second in "WL":
            path = first + second
            plans[path] = []
            for rule in rules:
                h, market = next(pair for pair in leaves(n, fees, rule)
                                 if path.startswith(pair[0]))
                plans[path].append((0 if market == "A" else 1, sum(fees[:len(h)])))
    # Last two entries track paired differences, not two independent samples.
    sums, squares = [0] * 6, [0] * 6
    for _ in range(rounds):
        a_random = rand() < 0.5
        full_history = ("W" if trade(a_random) > 0 else "L") + (
                        "W" if trade(a_random) > 0 else "L")
        profits = [0, 0]
        for _ in range(n):
            profits[0] += trade(a_random)
            profits[1] += trade(not a_random)
        scores = [profits[idx] - fee for idx, fee in plans[full_history]]
        scores.extend([scores[3] - scores[1], scores[3] - scores[2]])
        if n == 10 and fees == (3, 1):
            # After W both rules choose A. Selective avoids a one-point fee.
            assert scores[3] - scores[2] == int(full_history[0] == "W")
        for i, x in enumerate(scores):
            sums[i] += x
            squares[i] += x * x
    return {label: interval(sums[i], squares[i], rounds)
            for i, label in enumerate(rules + ("optimal minus one", "optimal minus all"))}


def check():
    assert audit(10, (3, 1), "W", "A", 4) == {
        "best_start": 1.2, "points_forgone": 0., "clue_surprise": 0.8,
        "trade_surprise": -5., "net": -3}
    assert audit(10, (3, 1), "WL", "A", 5)["points_forgone"] == 1
    assert exact(10, (3,), "optimal")["p_negative"] == 0.56606454196
    assert belief("W")[0] == F(5, 8) and belief("L")[0] == F(5, 12)
    assert belief("WL")[0] == belief("LW")[0] == F(25, 46)
    assert decision(10, (3, 1), "W")["buy"] == 4
    assert decision(10, (3, 1), "L")["buy"] == F(11, 3)
    assert max(decision(10, (3, 1)).values()) == F(6, 5)
    assert max(decision(5, (3, 1)).values()) == 0
    assert max(decision(12, (5, 1)).values()) == F(4, 25)
    assert max(decision(10, (4,)).values()) == 0
    assert decision(10, (3, 1))["A"] == decision(10, (3, 1))["B"] == 0


def main():
    parser = argparse.ArgumentParser(description="Exact clue values and optional paired simulations")
    parser.add_argument("--rounds", type=int, default=0, help="simulate the second-clue or custom case")
    parser.add_argument("--seed", type=int, default=241226)
    parser.add_argument("--trades", type=int)
    parser.add_argument("--first", type=int)
    parser.add_argument("--second", type=int)
    parser.add_argument("--json", action="store_true", help="print exact values for the front end")
    args = parser.parse_args()
    if args.rounds != 0 and not 2 <= args.rounds <= 5000000:
        parser.error("Use 2 to 5,000,000 rounds or 0 for exact values only")
    custom = any(x is not None for x in (args.trades, args.first, args.second))
    n = args.trades if args.trades is not None else 10
    fees = (args.first if args.first is not None else 3,
            args.second if args.second is not None else 1)
    if not 1 <= n <= 100 or not 0 <= min(fees) <= max(fees) <= 1000:
        parser.error("Use 1 to 100 future trades and integer fees from 0 to 1000")
    if args.json and args.rounds:
        parser.error("Use --json for exact fixtures or --rounds for simulation")
    check()
    cases = {"custom": (n, fees)} if custom else CASES
    table = cases_json(cases)
    if args.json:
        print(json.dumps(table, indent=2))
        return
    for name, result in table.items():
        print(f"\n{name}    {result['trades']} trades, fees {result['fees']}")
        print("policy    correct   mean fee   net points   loss chance")
        for rule, values in result["policies"].items():
            print(f"{rule:8} {values['accuracy']:8.2%} {values['mean_fee']:10.2f}"
                  f" {values['mean_net']:12.3f} {values['p_negative']:12.3%}")
    if args.rounds:
        print(f"\n{args.rounds:,} common rounds, seed {args.seed}, {n} trades, fees {fees}")
        print("Monte Carlo means with approximate 95% intervals for sampling error")
        for label, result in simulate(n, fees, args.rounds, args.seed).items():
            print(f"{label:20} {result}")


if __name__ == "__main__":
    main()
