/* Gestileerde mocks voor apps achter een login: geen interne data, alleen vorm. */
export function TermMock() {
  return (
    <div className="mock mock-term" aria-hidden={true}>
      <div className="ln"><span className="dim">$</span> copilot --sandbox <b>devcontainer</b></div>
      <div className="ln"><b>✔</b> linux · non-root · no host access</div>
      <div className="ln"><b>✔</b> hooks: block rm -rf, secrets, force-push</div>
      <div className="ln"><b>✔</b> mcp: jira · confluence · bitbucket</div>
      <div className="ln"><b>✔</b> audit log → security team</div>
      <div className="ln"><span className="dim">devs online</span> 25+ · <span className="dim">pull requests</span> 57</div>
      <div className="ln"><span className="dim">$</span> <i className="cursor" /></div>
    </div>
  )
}

export function LayersMock({ en }: { en?: boolean }) {
  const L = en ? ['Patterns', 'Text classifier', 'Features', 'Fingerprint', 'Fine-tuned model'] : ['Patronen', 'Tekstclassifier', 'Kenmerken', 'Fingerprint', 'Gefinetuned model']
  return (
    <div className="mock" aria-hidden={true}>
      <div className="layers">
        {L.map((l, i) => (
          <div key={l} className={`layer${i === 4 ? ' hit' : ''}`} style={{ marginLeft: `${i * 6}%` }}>
            <i>{i + 1}</i>{l}{i === 4 ? (en ? ' · blocked' : ' · geblokkeerd') : ''}
          </div>
        ))}
      </div>
    </div>
  )
}

export function RowsMock({ en }: { en?: boolean }) {
  const rows = [
    ['Schakel de voeding uit voordat u de behuizing opent.', 'Switch off the power supply before opening the housing.', 'tm'],
    ['Draai de vier bouten los met een sleutel van 13 mm.', 'Loosen the four bolts with a 13 mm wrench.', 'tm'],
    ['Controleer de ventilator op vrije loop.', 'Check that the fan rotates freely.', 'ai'],
  ]
  return (
    <div className="mock" aria-hidden={true}>
      <div className="mock-rows">
        {rows.map(([a, b, k], i) => (
          <div className="mock-row" key={i}>
            <div>{a}</div>
            <div className={k} data-tag={k === 'tm' ? 'translation memory · 100%' : en ? 'ai · to review' : 'ai · ter controle'}>{b}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function TilesMock({ en }: { en?: boolean }) {
  const T = en ? ['Image', 'Video', 'Voice', 'Editing', 'Posts', 'Schedule'] : ['Beeld', 'Video', 'Stem', 'Montage', 'Posts', 'Planning']
  return (
    <div className="mock" aria-hidden={true}>
      <div className="mock-tiles">
        {T.map((x, i) => (
          <div key={x} className={`mock-tile${i === 3 ? ' on' : ''}`}>
            <span>{x}</span><span className="bar" /><span className="bar acc" />
          </div>
        ))}
      </div>
    </div>
  )
}
