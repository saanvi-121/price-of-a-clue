import type { Market } from '../engine/world'

export function Dossiers({ onChoose, practice = false }: {
  onChoose: (market: Market) => void
  practice?: boolean
}) {
  return (
    <div className="actions dossiers">
      {(['A', 'B'] as const).map(market => (
        <button key={market} onClick={() => onChoose(market)}>
          <Folder market={market} />
          <span className="commit">{practice ? 'Market' : 'Choose'} {market}</span>
        </button>
      ))}
    </div>
  )
}

export function Folder({ market }: { market: Market }) {
  return (
    <span className="folder" aria-hidden="true">
      <img src="/art/folder.webp" width="620" height="465" alt="" />
      <span>Market<b>{market}</b></span>
    </span>
  )
}
