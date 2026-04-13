import type { HTMLAttributes } from 'react'

import { cx } from '../../lib/cx'
import type { ServiceRow } from '../../types/dashboard'
import { Button } from '../ui/Button'
import { TableRow } from './TableRow'

type DataTableCardProps = HTMLAttributes<HTMLDivElement> & {
  actionLabel: string
  columns: string[]
  onAction?: () => void
  rows: ServiceRow[]
  title: string
}

export function DataTableCard({
  actionLabel,
  className,
  columns,
  onAction,
  rows,
  title,
  ...props
}: DataTableCardProps) {
  return (
    <section className={cx('data-table-card', className)} {...props}>
      <div className="data-table-card__header">
        <h3 className="type-label data-table-card__title">{title}</h3>
        <Button onClick={onAction} size="default" variant="outline">
          {actionLabel}
        </Button>
      </div>
      <div className="data-table-card__scroll">
        <div className="data-table-card__table">
          <div className="dashboard-table-grid data-table-card__columns">
            {columns.map((column) => (
              <span className="type-caption data-table-card__column" key={column}>
                {column}
              </span>
            ))}
          </div>
          {rows.length > 0 ? (
            rows.map((row) => <TableRow key={row.id} {...row} />)
          ) : (
            <div className="data-table-card__empty">
              <p className="type-body-sm">조건에 맞는 서비스가 없습니다.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
