type IconProps = {
  className?: string
}

export function PlusIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 12 12"
    >
      <rect x="5" y="1" width="2" height="10" rx="1" fill="currentColor" />
      <rect x="1" y="5" width="10" height="2" rx="1" fill="currentColor" />
    </svg>
  )
}

type ChevronIconProps = IconProps & {
  direction?: 'down' | 'up'
}

export function ChevronIcon({
  className,
  direction = 'down',
}: ChevronIconProps) {
  const points =
    direction === 'up'
      ? {
          left: { x1: 3, y1: 10, x2: 8, y2: 5 },
          right: { x1: 8, y1: 5, x2: 13, y2: 10 },
        }
      : {
          left: { x1: 3, y1: 6, x2: 8, y2: 11 },
          right: { x1: 8, y1: 11, x2: 13, y2: 6 },
        }

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 16 16"
    >
      <path
        d={`M${points.left.x1} ${points.left.y1}L${points.left.x2} ${points.left.y2}`}
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
      <path
        d={`M${points.right.x1} ${points.right.y1}L${points.right.x2} ${points.right.y2}`}
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 16 16"
    >
      <circle
        cx="6"
        cy="6"
        r="4.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M10.5 10.5L13 13"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      />
    </svg>
  )
}
