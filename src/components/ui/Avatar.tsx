import type { HTMLAttributes } from 'react'

import { cx } from '../../lib/cx'

type AvatarProps = HTMLAttributes<HTMLDivElement> & {
  initials: string
  showStatus?: boolean
}

export function Avatar({
  className,
  initials,
  showStatus = true,
  ...props
}: AvatarProps) {
  return (
    <div className={cx('ui-avatar', className)} {...props}>
      <span className="ui-avatar__initials">{initials}</span>
      {showStatus ? <span aria-hidden="true" className="ui-avatar__status-dot" /> : null}
    </div>
  )
}
