"""Run from the project root using Python 3.10+ with Node installed."""
from pathlib import Path
import argparse
from fractions import Fraction as F
import json
import shutil
import subprocess
import sys
ROOT = Path(__file__).resolve().parents[1]
REF = ROOT / 'reference'
sys.path.insert(0, str(REF))
sys.dont_write_bytecode = True
import clue_benchmark as model
import spread_fixtures


def same(a, b, path):
    """Allow harmless variation on decimal serialization of exact fractions."""
    if isinstance(a, (int, float)):
        assert abs(a-b) <= 1e-9, (path, a, b)
    elif isinstance(a, dict):
        assert set(a) == set(b), (path, set(a), set(b))
        for key in a:
            same(a[key], b[key], path + '/' + key)
    elif isinstance(a, (list, tuple)):
        assert len(a) == len(b), (path, len(a), len(b))
        for i, (x, y) in enumerate(zip(a, b)):
            same(x, y, path + '/' + str(i))
    else:
        assert a == b, (path, a, b)


def read(name):
    return json.loads((REF / (name + '.json')).read_text(encoding='utf-8'))


def check():
    if not __debug__:
        raise RuntimeError('Run without -O to enable assertions')
    model.check()
    spread = spread_fixtures.fixtures()
    same(spread, read('spread'), 'spread')
    for name, optimal in [('flagship', ['buy']), ('below', ['buy']),
                          ('tie', ['A wide', 'buy']), ('above', ['A wide']),
                          ('sit', ['sit out'])]:
        assert spread[name]['nodes']['start']['optimalActions'] == optimal
    empty = [r for r in spread['flagship']['rounds'] if r['seed'] == 1810]
    assert [(r['fills'], r['net']) for r in empty] == [(0, '0'), (0, '-1')]
    print('PASS | spread decisions, fee boundary and seeded settlements')
    main = model.cases_json(model.CASES)
    same(main, read('decisions'), 'decisions')
    paths = []
    for level,(n,fees) in model.CASES.items():
        for key in main[level]['nodes']:
            h = '' if key == 'start' else key
            for market in ('A', 'B'):
                for i in range(n+1):
                    audit = model.audit(n,fees,h,market,i)
                    paths.append(dict(level=level,history=h,market=market,wins=i,**audit))
    same(paths, read('audits'), 'audits')
    lab = [(1,0,0),(5,3,1),(10,4,1),(10,4,2),(12,5,1),(15,6,2),(25,10,4)]
    extra = {f'n{n}_a{a}_b{b}': (n,(a,b)) for n,a,b in lab}
    same(model.cases_json(extra), read('lab'), 'lab')
    assert len(paths)==486 and sum(len(v['nodes']) for v in main.values())==24
    print('PASS | 24 decision states, 486 completed paths, 7 lab cases', flush=True)
    count = 0
    for n in range(1,26):
        for first in range(11):
            for second in range(5):
                closed = max(0,F(2*n,5)-first+F(3,5)*max(0,F(2*n,15)-second))
                assert max(model.decision(n,(first,second)).values())==closed, (n,first,second)
                count += 1
    assert count == 1375
    print('PASS | 1,375 trade and fee settings against the independent formula', flush=True)
    subprocess.run(['node',str(REF/'round-v1.mjs')],check=True)
    seed=next(r for r in read('rounds') if r['seed']==26 and r['level']=='second_clue')
    assert seed['pattern']=='WL' and seed['grossA']==0 and seed['grossB']==60
    assert model.audit(10,(3,1),'W','A',4)['points_forgone']==0
    print('PASS | seed 26, buy once, choose A. Net -3, same-fee B +57, expected points missed 0.')


def sync(copy):
    web=ROOT/'web'
    if not (web/'package.json').exists():
        raise SystemExit('Create the Vite app in web/ first.')
    out=web/'tests'/'data'
    if copy:
        out.mkdir(parents=True,exist_ok=True)
    for name in ('decisions.json','audits.json','rounds.json','lab.json','spread.json'):
        src, dest=REF/name, out/name
        if copy and not dest.exists():
            shutil.copyfile(src,dest)
        if not dest.exists() or dest.read_bytes()!=src.read_bytes():
            raise SystemExit(f'Check {dest}. No existing file was overwritten.')
    print('PASS | five web test files match the reference')


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    flags=parser.add_mutually_exclusive_group()
    flags.add_argument('--sync',action='store_true',help='Copy missing JSON files to web/tests/data')
    flags.add_argument('--web',action='store_true',help='Check web test files without changing them')
    args=parser.parse_args()
    check()
    if args.sync or args.web:
        sync(args.sync)
