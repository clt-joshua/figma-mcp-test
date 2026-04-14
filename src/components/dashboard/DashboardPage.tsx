import { startTransition, useDeferredValue, useState } from 'react'

import { dashboardData } from '../../data/dashboard'
import type {
  DashboardFilterStatus,
  DashboardTab,
  ServiceRow,
} from '../../types/dashboard'
import { Avatar } from '../ui/Avatar'
import { Badge, type BadgeVariant } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Input, type InputState } from '../ui/Input'
import { PlusIcon, SearchIcon } from '../ui/IconPrimitives'
import { Select } from '../ui/Select'
import { Tabs } from '../ui/Tabs'
import { ActionCenterPanel } from './ActionCenterPanel'
import { Card } from './Card'
import { DataTableCard } from './DataTableCard'
import { MetricCard } from './MetricCard'
import { OperationsQueuePanel } from './OperationsQueuePanel'
import { RecentActivityPanel } from './RecentActivityPanel'
import { WatchlistPanel } from './WatchlistPanel'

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

  const searchState: InputState =
    deferredSearch && visibleRows.length === 0
      ? 'error'
      : searchQuery
        ? 'focus'
        : 'default'

  const visibleActivities = dashboardData.activityItems.filter((item) => {
    if (activeTab === 'overview') {
      return true
    }

    return item.tab === activeTab
  })

  const exportRows = visibleRows.length > 0 ? visibleRows : rowsByTab
  const currentTabLabel =
    dashboardData.filters.tabs.find((tab) => tab.value === activeTab)?.label ??
    activeTab
  const currentStatusLabel =
    dashboardData.filters.statuses.find((status) => status.value === statusFilter)
      ?.label ?? statusFilter
  const activeFilterBadges: Array<{
    id: string
    label: string
    variant: BadgeVariant
  }> = [
    { id: 'tab', label: `${currentTabLabel} 탭`, variant: 'outline' as const },
    {
      id: 'status',
      label: currentStatusLabel,
      variant:
        statusFilter === 'error'
          ? 'destructive'
          : statusFilter === 'warning'
            ? 'secondary'
            : 'outline',
    },
    {
      id: 'count',
      label: `${visibleRows.length}개 서비스 표시`,
      variant:
        visibleRows.length === 0
          ? 'outline'
          : visibleRows.some((row) => row.status === 'error')
            ? 'destructive'
            : 'default',
    },
    ...(searchQuery
      ? [
          {
            id: 'query',
            label: `검색: ${searchQuery}`,
            variant: 'secondary' as const,
          },
        ]
      : []),
  ]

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

  const applyViewPreset = (options: {
    nextQuery?: string
    nextStatus?: DashboardFilterStatus
    nextTab?: DashboardTab
  }) => {
    startTransition(() => {
      if (options.nextTab) {
        setActiveTab(options.nextTab)
      }

      if (options.nextStatus) {
        setStatusFilter(options.nextStatus)
      }

      if (options.nextQuery !== undefined) {
        setSearchQuery(options.nextQuery)
      }
    })
  }

  const resetView = () => {
    startTransition(() => {
      setActiveTab(dashboardData.filters.defaultTab)
      setSearchQuery('')
      setStatusFilter(dashboardData.filters.defaultStatus)
    })
  }

  const handleHeaderAction = (actionId: string) => {
    if (actionId === 'incident') {
      applyViewPreset({
        nextQuery: '알림 허브',
        nextStatus: 'error',
        nextTab: 'alerts',
      })
      return
    }

    if (actionId === 'approve') {
      applyViewPreset({
        nextQuery: '정산 API',
        nextStatus: 'warning',
        nextTab: 'overview',
      })
      return
    }

    if (actionId === 'share') {
      applyViewPreset({
        nextQuery: '',
        nextStatus: 'all',
        nextTab: 'activity',
      })
      return
    }

    resetView()
  }

  const handleQueueAction = (itemId: string) => {
    if (itemId === 'deploy-approval') {
      applyViewPreset({
        nextQuery: '정산 API',
        nextStatus: 'warning',
        nextTab: 'overview',
      })
      return
    }

    if (itemId === 'portal-regression') {
      applyViewPreset({
        nextQuery: '운영 포털',
        nextStatus: 'warning',
        nextTab: 'activity',
      })
      return
    }

    applyViewPreset({
      nextQuery: '알림 허브',
      nextStatus: 'error',
      nextTab: 'alerts',
    })
  }

  const handleActionCenter = (actionId: string) => {
    if (actionId === 'warning-sweep') {
      applyViewPreset({
        nextQuery: '',
        nextStatus: 'warning',
        nextTab: 'activity',
      })
      return
    }

    if (actionId === 'alert-mode') {
      applyViewPreset({
        nextQuery: '알림 허브',
        nextStatus: 'error',
        nextTab: 'alerts',
      })
      return
    }

    if (actionId === 'draft-response') {
      applyViewPreset({
        nextQuery: '정산 API',
        nextStatus: 'all',
        nextTab: 'overview',
      })
      return
    }

    resetView()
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
              <div className="dashboard-sidebar__nav-item" key={item.id}>
                <Button
                  aria-current={item.active ? 'page' : undefined}
                  className="dashboard-sidebar__nav-button"
                  variant="ghost"
                >
                  {item.label}
                </Button>
                {item.count ? (
                  <Badge className="dashboard-sidebar__nav-count" variant="outline">
                    {item.count}
                  </Badge>
                ) : null}
              </div>
            ))}
          </nav>
        </div>

        <section className="dashboard-sidebar__support-card">
          <div className="dashboard-sidebar__support-top">
            <Badge variant="outline">{dashboardData.supportBadgeLabel}</Badge>
            <h3 className="type-label">{dashboardData.supportTitle}</h3>
          </div>
          <p className="type-body-sm dashboard-sidebar__support-copy">
            {dashboardData.supportBody}
          </p>
          <Button
            icon={<PlusIcon />}
            onClick={() =>
              applyViewPreset({
                nextQuery: '정산 API',
                nextStatus: 'all',
                nextTab: 'overview',
              })
            }
            size="sm"
            variant="secondary"
          >
            {dashboardData.supportCtaLabel}
          </Button>
        </section>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="dashboard-header__copy">
            <h1 className="type-heading-h1">{dashboardData.screenTitle}</h1>
            <p className="type-body dashboard-header__subtitle">
              {dashboardData.screenSubtitle}
            </p>
            <div className="dashboard-header__meta">
              {dashboardData.metaPills.map((pill) => (
                <Badge key={pill.id} variant={pill.variant}>
                  {pill.label}
                </Badge>
              ))}
            </div>
          </div>
          <div className="dashboard-header__actions">
            {dashboardData.headerActions.map((action) => (
              <Button
                aria-label={action.ariaLabel}
                icon={action.icon === 'plus' ? <PlusIcon /> : undefined}
                key={action.id}
                onClick={() => handleHeaderAction(action.id)}
                size={action.size}
                variant={action.variant}
              >
                {action.size === 'icon' ? null : action.label}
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
          <div className="dashboard-filters__search-shell">
            <span aria-hidden="true" className="dashboard-filters__search-icon">
              <SearchIcon />
            </span>
            <Input
              className="dashboard-filters__search"
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={dashboardData.filters.searchPlaceholder}
              state={searchState}
              value={searchQuery}
            />
          </div>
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
          <Button onClick={resetView} variant="outline">
            필터 초기화
          </Button>
        </section>

        <section className="dashboard-filter-summary" aria-label="현재 필터">
          {activeFilterBadges.map((badge) => (
            <Badge key={badge.id} variant={badge.variant}>
              {badge.label}
            </Badge>
          ))}
        </section>

        <section className="dashboard-ops-row">
          <Card
            body={dashboardData.memoCard.body}
            description={dashboardData.memoCard.description}
            title={dashboardData.memoCard.title}
          />
          <OperationsQueuePanel
            ctaLabel={dashboardData.queuePanelCtaLabel}
            hint={dashboardData.queuePanelHint}
            items={dashboardData.queueItems}
            onCtaClick={() =>
              applyViewPreset({
                nextQuery: '',
                nextStatus: 'all',
                nextTab: 'activity',
              })
            }
            onItemAction={handleQueueAction}
            title={dashboardData.queuePanelTitle}
          />
          <ActionCenterPanel
            description={dashboardData.actionCenterDescription}
            items={dashboardData.actionCenterItems}
            onAction={handleActionCenter}
            title={dashboardData.actionCenterTitle}
          />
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
            onCtaClick={() =>
              applyViewPreset({
                nextQuery: '',
                nextStatus: 'all',
                nextTab: 'activity',
              })
            }
            title={dashboardData.recentActivityTitle}
          />
        </section>

        <section className="dashboard-watchlist-row">
          <WatchlistPanel
            ctaLabel={dashboardData.watchlistCtaLabel}
            description={dashboardData.watchlistDescription}
            items={dashboardData.watchlistItems}
            onCtaClick={() =>
              applyViewPreset({
                nextQuery: '',
                nextStatus: 'error',
                nextTab: 'alerts',
              })
            }
            title={dashboardData.watchlistTitle}
          />
        </section>
      </main>
    </div>
  )
}
