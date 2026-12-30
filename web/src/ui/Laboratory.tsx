import { useState } from 'react'
import { defaults, experiment, limits, policies, presets, type Policy, type Settings } from '../engine/laboratory'
import type { Action } from '../engine/decision'
import { focusOnMount } from './focus'

const names = { free: 'No clues', one: 'Always buy one', all: 'Always buy both', optimal: 'Optimal adaptive' }
const labels = { trades: 'Future trades', first: 'First clue price', second: 'Second clue price' }
type Results = ReturnType<typeof experiment>

function points(value: number) {
  if (Math.abs(value) <= 1e-9) return '0.00'
  return (value > 0 ? '+' : '−') + Math.abs(value).toFixed(2)
}

function SettingsPanel({ settings, change }: { settings: Settings, change: (next: Settings) => void }) {
  const keys = Object.keys(limits) as (keyof Settings)[]
  const preset = presets.find(p => keys.every(key => p.settings[key] === settings[key]))
  return (
    <section className="lab-settings">
      <div className="lab-line">
        <h2>Parameters</h2>
        <button className="quiet" onClick={() => change(defaults)}>Reset</button>
      </div>
      <label htmlFor="preset" className="sr-only">Chapter preset</label>
      <select id="preset" value={preset?.title ?? ''} onChange={event => {
        const selected = presets.find(p => p.title === event.target.value)
        if (selected) change(selected.settings)
      }}>
        <option value="" disabled>Custom experiment</option>
        {presets.map(p => <option key={p.title}>{p.title}</option>)}
      </select>
      {keys.map(key => {
        const [min, max] = limits[key]
        const value = settings[key]
        const unit = key === 'trades' ? 'trade' : 'point'
        return (
          <div className="lab-control" key={key}>
            <div className="lab-line">
              <label htmlFor={key}>{labels[key]}</label>
              <strong>{value}{key !== 'trades' && ' pt'}</strong>
            </div>
            <input type="range" id={key} min={min} max={max} step={1} value={value}
              aria-valuetext={value + ' ' + unit + (value === 1 ? '' : 's')}
              onChange={event => change({ ...settings, [key]: event.target.valueAsNumber })} />
            <div className="lab-line ends" aria-hidden="true"><span>{min}</span><span>{max}</span></div>
          </div>
        )
      })}
    </section>
  )
}

function Comparison({ result, prediction }: { result: Results, prediction: Policy | null }) {
  const { net, best } = result
  const bound = Math.max(...Object.values(net).map(Math.abs))
  const correct = prediction && best.includes(prediction)
  const bestLabel = best.length > 1 ? 'shares the best return.' : 'has the best return.'
  return (
    <>
      <h2 ref={focusOnMount} tabIndex={-1}>Expected net return</h2>
      <p>Average points per round after fees, rounded to two decimals. An individual round can turn out differently.</p>
      <table>
        <caption className="sr-only">Expected net points by strategy</caption>
        <thead><tr><th scope="col">Strategy</th><th aria-hidden="true" className="axis">0</th><th scope="col">Points</th></tr></thead>
        <tbody>{policies.map(key => {
          const value = net[key]
          const width = bound ? 50 * Math.abs(value) / bound : 0
          return (
            <tr key={key}>
              <th scope="row">{names[key]}{best.includes(key) && <small>Best{best.length > 1 && ' · tie'}</small>}</th>
              <td aria-hidden="true" className="axis">
                <span style={{ width: width + '%', left: (value < 0 ? 50 - width : 50) + '%' }} />
              </td>
              <td>{points(value)}</td>
            </tr>
          )
        })}</tbody>
      </table>
      {prediction && <p className="prediction-note">{correct ? 'Correct' : 'Your prediction'} · {names[prediction]} {correct
        ? bestLabel
        : 'earns ' + (net.optimal - net[prediction]).toFixed(2) + ' points less than the best return.'}</p>}
    </>
  )
}

function recommendation(actions: Action[], clue: string) {
  if (!actions.includes('buy')) return actions.length === 2 ? 'Pick either market' : 'Pick ' + actions[0]
  if (actions.length === 1) return 'Buy ' + clue
  return (actions.length === 3 ? 'Pick either market' : 'Pick ' + actions[0]) + ' or buy ' + clue + ' (tie)'
}

function Branches({ result, settings }: { result: Results, settings: Settings }) {
  return (
    <section className="lab-branches">
      <small className="kicker">Adaptive strategy</small>
      <h2>First move · {recommendation(result.start, 'clue 1')}</h2>
      <p>With the option to buy again, the first clue is worth <strong>{result.firstValue.toFixed(2)}</strong> points
        before its fee of <strong>{settings.first}</strong>. Once you pay, only the next fee matters.
        Compare each branch below with the second price of <strong>{settings.second}</strong>.</p>
      <div className="branch-pair">
        {(['win', 'loss'] as const).map(outcome => {
          const branch = result[outcome]
          return (
            <article key={outcome}>
              <small>After a {outcome} · {outcome === 'win' ? '40%' : '60%'}</small>
              <h3>{recommendation(branch.optimalActions, 'clue 2')}</h3>
              <p>{outcome === 'win' ? 'A stays ahead either way. When the second clue costs points, skipping it saves the entire fee.' :
                'B leads now. A win on clue 2 would switch the pick to A. Another loss keeps B ahead.'}</p>
              <p className="branch-value">Extra value before fee <strong>{points(branch.gross)}</strong><br />
                Gain after fee <strong>{points(branch.gain)}</strong></p>
            </article>
          )
        })}
      </div>
      <p>More trades make a better market choice worth more. Higher prices can make it better to stop. The adaptive rule pays only when the expected improvement exceeds the fee. Either action earns full credit at a tie.</p>
      <details>
        <summary>Show the math</summary>
        <p>Let n be future trades, a the first price and b the second. The two market assignments start equally likely. In the mixed market, 40% of customers are informed. Dealer wins have probability 0.50 in the random market and 0.30 in the mixed market.</p>
        <p>After W wins and L losses in A, its probability of being random is p = r / (r + m), where r = 0.5^(W + L) and m = 0.3^W × 0.7^L. A earns 2n(2p − 1) in expectation and B earns the opposite.</p>
        <p>Work backwards. One clue improves the expected market choice by 0.4n. A second adds nothing after a win and 2n/15 after a loss. A loss occurs 60% of the time, so always buying both adds 0.08n before fees.</p>
        <dl>
          <div><dt>No clues</dt><dd>0</dd></div>
          <div><dt>One</dt><dd>0.4n − a</dd></div>
          <div><dt>Both</dt><dd>0.48n − a − b</dd></div>
          <div><dt>Adaptive</dt><dd>max(0, 0.4n − a + 0.6 × max(0, 2n/15 − b))</dd></div>
        </dl>
        <p>The inner maximum lets you decline the second clue after a loss. The outer maximum lets you decline the first. Decisions use unrounded values.</p>
      </details>
    </section>
  )
}

export function Laboratory({ onReturn, resume }: { onReturn: () => void, resume: boolean }) {
  const [settings, setSettings] = useState<Settings>(defaults)
  const [prediction, predict] = useState<Policy | null>(null)
  const [revealed, reveal] = useState(false)
  const result = revealed ? experiment(settings) : null

  function change(next: Settings) {
    setSettings(next)
    predict(null)
    reveal(false)
  }

  return (
    <main className="laboratory">
      <div className="lab-line">
        <small className="kicker">Independent study · Unscored</small>
        <button className="quiet" onClick={onReturn}>{resume ? 'Return to round' : 'Back to start'}</button>
      </div>
      <h1 ref={focusOnMount} tabIndex={-1}>Research <em>Laboratory</em></h1>
      <p className="lab-intro">When is another clue worth its price? Change the size of the round and the cost of evidence without affecting your game or progress.</p>
      <div className="lab-grid">
        <SettingsPanel settings={settings} change={change} />
        <section className="lab-study">
          {result ? <>
            <Comparison result={result} prediction={prediction} />
            <button className="quiet" onClick={() => {
              change(settings)
              document.getElementById('preset')?.focus()
            }}>Predict again</button>
          </> : <>
            <h2>Which strategy earns the most?</h2>
            <p>Each strategy picks the better market given its evidence. The first three fix how many clues to buy. The adaptive strategy can stop before either purchase.</p>
            <fieldset>
              <legend>Make a prediction · Optional</legend>
              {policies.map(key => (
                <label key={key}>
                  <input type="radio" name="prediction" checked={prediction === key} onChange={() => predict(key)} />
                  {names[key]}
                </label>
              ))}
            </fieldset>
            <button onClick={() => reveal(true)}>Reveal results</button>
          </>}
        </section>
      </div>
      {result && <Branches result={result} settings={settings} />}
    </main>
  )
}
