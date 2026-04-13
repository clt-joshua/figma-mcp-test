import { startTransition, useDeferredValue, useState } from 'react'

import { dashboardData } from '../../data/dashboard'
import type {
  DashboardFilterStatus,
  DashboardTab,
  ServiceRow,
} from '../../types/dashboard'
import { Avatar } from '../ui/Avatar'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Tabs } from '../ui/Tabs'
import { Card } from './Card'
import { DataTableCard } from './DataTableCard'
import { MetricCard } from './MetricCard'
import { RecentActivityPanel } from './RecentActivityPanel'

const tableHeaders = ['서비스', '담당자', '상태', 'SLA', '최근 갱신']

function matchesStatus(row: ServiceRow, filter: DashboardFilterStatus) {
  return filter === 'all' ? true : row.status === filter
}

function matchesSearch(row: ServiceRow, query: string) {
  if (!query) {
    return true
  }

  const value = `${row.service} ${row.owner} ${row.statusLabel}`.toLowerCase()
  return value.includes(query)
}

function csvEscape(value: string) {
  return `"${value.replaceAll('"', '""')}"`
}

export function DashboardPage() {
  const [activeTab, setActiveTab] = useState<DashboardTab>(
    dashboardData.filters.defaultTab,
  )
  const [statusFilter, setStatusFilter] = useState<DashboardFilterStatus>(
    dashboardData.filters.defaultStatus,
  )
  const [searchQuery, setSearchQuery] = useState('')

  const deferredSearch = useDeferredValue(searchQuery.trim().toLowerCase())

  const rowsByTab =
    activeTab === 'alerts'
      ? dashboardData.serviceRows.filter((row) => row.status !== 'normal')
      : dashboardData.serviceRows

  const visibleRows = rowsByTab.filter(
    (row) =>
      matchesStatus(row, statusFilter) && matchesSearch(row, deferredSearch),
  )

  const visibleActivities = dashboardData.activityItems.filter((item) => {
    if (activeTab === 'overview') {
      return true
    }

    return item.tab === activeTab
  })

  const exportRows = visibleRows.length > 0 ? visibleRows : rowsByTab

  const handleExport = () => {
    const csv = [
      tableHeaders,
      ...exportRows.map((row) => [
        row.service,
        row.owner,
        row.statusLabel,
        row.sla,
        row.updated,
      ]),
    ]
      .map((line) => line.map(csvEscape).join(','))
      .join('\n')

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'service-status.csv'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <div className="dashboard-sidebar__header">
          <h2 className="type-heading-h3 dashboard-sidebar__brand">
            {dashboardData.brand}
          </h2>
          <span className="type-caption dashboard-sidebar__team-chip">
            {dashboardData.teamLabel}
          </span>
        </div>

        <div className="dashboard-sidebar__navigation">
          <span className="type-caption dashboard-sidebar__caption">
            {dashboardData.navigationLabel}
          </span>
          <nav className="dashboard-sidebar__nav">
            {dashboardData.navItems.map((item) => (
              <Button
                aria-current={item.active ? 'page' : undefined}
                className="dashboard-sidebar__nav-button"
                key={item.id}
                variant="ghost"
              >
                {item.label}
              </Button>
            ))}
          </nav>
        </div>

        <section className="dashboard-sidebar__support-card">
          <h3 className="type-label">{dashboardData.supportTitle}</h3>
          <p className="type-body-sm dashboard-sidebar__support-copy">
            {dashboardData.supportBody}
          </p>
        </section>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="dashboard-header__copy">
            <h1 className="type-heading-h1">{dashboardData.screenTitle}</h1>
            <p className="type-body dashboard-header__subtitle">
              {dashboardData.screenSubtitle}
            </p>
          </div>
          <div className="dashboard-header__actions">
            {dashboardData.headerActions.map((action) => (
              <Button key={action.id} variant={action.variant}>
                {action.label}
              </Button>
            ))}
            <Avatar initials={dashboardData.userInitials} />
          </div>
        </header>

        <section className="dashboard-metrics" aria-label="핵심 지표">
          {dashboardData.metrics.map((metric) => (
            <MetricCard key={metric.id} {...metric} />
          ))}
        </section>

        <section className="dashboard-filters" aria-label="필터">
          <Tabs
            active={activeTab}
            items={dashboardData.filters.tabs}
            onChange={(nextTab) => {
              startTransition(() => {
                setActiveTab(nextTab)
              })
            }}
          />
          <Input
            className="dashboard-filters__search"
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder={dashboardData.filters.searchPlaceholder}
            value={searchQuery}
          />
          <Select
            className="dashboard-filters__select"
            onChange={(nextStatus) => {
              startTransition(() => {
                setStatusFilter(nextStatus as DashboardFilterStatus)
              })
            }}
            options={dashboardData.filters.statuses}
            value={statusFilter}
          />
          <Button
            onClick={() => {
              startTransition(() => {
                setActiveTab(dashboardData.filters.defaultTab)
                setSearchQuery('')
                setStatusFilter(dashboardData.filters.defaultStatus)
              })
            }}
            variant="outline"
          >
            새로고침
          </Button>
        </section>

        <section className="dashboard-memo-row">
          <Card
            body={dashboardData.memoCard.body}
            description={dashboardData.memoCard.description}
            title={dashboardData.memoCard.title}
          />
          <div aria-hidden="true" className="dashboard-memo-row__spacer" />
        </section>

        <section className="dashboard-data-row">
          <DataTableCard
            actionLabel={dashboardData.dataTableActionLabel}
            columns={dashboardData.tableColumns}
            onAction={handleExport}
            rows={visibleRows}
            title={dashboardData.dataTableTitle}
          />
          <RecentActivityPanel
            ctaLabel={dashboardData.recentActivityCtaLabel}
            hint={dashboardData.recentActivityHint}
            items={visibleActivities}
            title={dashboardData.recentActivityTitle}
          />
        </section>
      </main>
    </div>
  )
}
