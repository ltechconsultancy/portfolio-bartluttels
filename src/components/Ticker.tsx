export default function Ticker({ items, ink, reverse }: { items: string[]; ink?: boolean; reverse?: boolean }) {
  const half = (
    <span aria-hidden={true}>
      {items.map((it, i) => (
        <span key={i}><b>{it}</b><i /></span>
      ))}
    </span>
  )
  return (
    <div className={`ticker${ink ? ' ticker-ink' : ''}${reverse ? ' ticker-rev' : ''}`} role="marquee" aria-label={items.join(', ')}>
      <div className="ticker-track">{half}{half}</div>
    </div>
  )
}
