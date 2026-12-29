import { useRef, useState } from 'react'

type Props = { link: string } | { result: string }

export function ShareRound(props: Props) {
  const [message, setMessage] = useState('')
  const field = useRef<HTMLInputElement>(null)
  const invitation = 'link' in props
  const content = invitation ? props.link : props.result
  const label = invitation ? 'link' : 'result'

  async function share() {
    const data = invitation ? { url: content } : { text: content }
    try {
      if (navigator.share && (!navigator.canShare || navigator.canShare(data))) {
        await navigator.share(data)
        setMessage('')
        return
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return
    }
    setMessage('Sharing is unavailable. Copy the ' + label + ' below.')
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(content)
      setMessage(invitation ? 'Link copied.' : 'Result copied.')
    } catch {
      field.current?.select()
      setMessage('Select the ' + label + ' and copy it manually.')
    }
  }

  return (
    <details className="panel mt-4">
      <summary>{invitation ? 'Challenge a friend' : 'Share my result'}</summary>
      <p>{invitation ? 'Your friend starts the same round with no clues bought. The link leaves out your choices and score.'
        : 'This shares your score separately from the challenge.'}</p>
      <div className="actions">
        {typeof navigator.share === 'function' && (
          <button onClick={share}>{invitation ? 'Share challenge' : 'Share result'}</button>
        )}
        <button className="secondary" onClick={copy}>Copy {label}</button>
      </div>
      <p role="status">{message}</p>
      <input className="w-full select-all" aria-label={invitation ? 'Challenge link' : 'Result text'}
        readOnly value={content} ref={field} onFocus={event => event.currentTarget.select()} />
    </details>
  )
}
