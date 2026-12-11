interface Props { src: string; widths: number[]; alt: string; sizes?: string; eager?: boolean; className?: string; width?: number; height?: number }

/* AVIF + WebP uit /img, gegenereerd met vaste breedtes. */
export default function Picture({ src, widths, alt, sizes = '(min-width: 960px) 58vw, 100vw', eager, className, width, height }: Props) {
  const set = (ext: string) => widths.map(w => `/img/${src}-${w}.${ext} ${w}w`).join(', ')
  const last = widths[widths.length - 1]
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img src={`/img/${src}-${last}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={eager ? 'high' : undefined} width={width} height={height} />
    </picture>
  )
}
