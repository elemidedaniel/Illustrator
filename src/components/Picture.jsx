import images from '../data/images.json'

export default function Picture({ name, alt, thumb = false, eager = false, className = '' }) {
  const size = images[name]
  return (
    <img
      src={`/images/${name}${thumb ? '-thumb' : ''}.webp`}
      width={thumb ? size.tw : size.w}
      height={thumb ? size.th : size.h}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
    />
  )
}
