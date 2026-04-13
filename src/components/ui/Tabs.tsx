import { cx } from '../../lib/cx'
import type { DashboardTab } from '../../types/dashboard'

type TabItem = {
  label: string
  value: DashboardTab
}

type TabsProps = {
  active: DashboardTab
  className?: string
  items: TabItem[]
  onChange?: (value: DashboardTab) => void
}

export function Tabs({ active, className, items, onChange }: TabsProps) {
  return (
    <div className={cx('ui-tabs', className)} role="tablist">
      {items.map((item) => {
        const selected = item.value === active

        return (
          <button
            aria-selected={selected}
            className="ui-tabs__tab"
            data-active={selected}
            key={item.value}
            onClick={() => onChange?.(item.value)}
            role="tab"
            type="button"
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
