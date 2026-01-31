import type { ReactNode } from 'react'

type Props = {
  className?: string
  imageSrc: string
  overlayClassName?: string
  imageClassName?: string
  children: ReactNode
}

export default function ImageBackgroundSection({
  className,
  imageSrc,
  overlayClassName = 'bg-black/40',
  imageClassName = '',
  children,
}: Props) {
  return (
    <div className={`relative overflow-hidden ${className ?? ''}`.trim()}>
      <img
        src={imageSrc}
        alt=""
        className={`absolute inset-0 h-full w-full object-cover ${imageClassName}`.trim()}
        loading="lazy"
      />
      <div className={`absolute inset-0 ${overlayClassName}`} aria-hidden="true" />
      <div className="relative">{children}</div>
    </div>
  )
}
