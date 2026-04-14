import type { HTMLAttributes } from 'react'

import { cx } from '../../lib/cx'
import type { ServiceStatus } from '../../types/dashboard'
import { Badge, type BadgeVariant } from '../ui/Badge'

type TableRowProps = HTMLAttributes<HTMLDivElement> & {
  owner: string
  service: string
  sla: string
  status: ServiceStatus
  statusLabel: string
  updated: string
}

const badgeByStatus: Record<ServiceStatus, BadgeVariant> = {
  error: 'destructive',
  normal: 'default',
  warning: 'secondary',
}

export function TableRow({
  className,
  owner,
  service,
  sla,
  status,
  statusLabel,
  updated,
  ...props
}: TableRowProps) {
  return (
    <div className={cx('dashboard-table-grid', 'dashboard-table-row', className)} {...props}>
      <span className="type-body-sm dashboard-table-row__text">{service}</span>
      <span className="type-body-sm dashboard-table-row__text">{owner}</span>
      <span className="dashboard-table-row__badge">
        <Badge variant={badgeByStatus[status]}>{statusLabel}</Badge>
      </span>
      <span className="type-body-sm dashboard-table-row__text">{sla}</span>
      <span className="type-body-sm dashboard-table-row__text dashboard-table-row__text--muted">
        {updated}
      </span>
    </div>
  )
}
