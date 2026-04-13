export type ServiceStatus = 'normal' | 'warning' | 'error'

export type DashboardTab = 'overview' | 'activity' | 'alerts'

export type DashboardFilterStatus = 'all' | ServiceStatus

export type HeaderActionVariant = 'default' | 'outline' | 'destructive'

export interface DashboardNavItem {
  id: string
  label: string
  active?: boolean
}

export interface DashboardAction {
  id: string
  label: string
  variant: HeaderActionVariant
}

export interface MetricItem {
  id: string
  title: string
  value: string
  delta: string
  helperText: string
}

export interface DashboardMemoCard {
  title: string
  description: string
  body: string
}

export interface ServiceRow {
  id: string
  service: string
  owner: string
  status: ServiceStatus
  statusLabel: string
  sla: string
  updated: string
}

export interface ActivityItem {
  id: string
  initials: string
  text: string
  helper: string
  status: ServiceStatus
  tab: DashboardTab
}

export interface DashboardFilters {
  tabs: Array<{ value: DashboardTab; label: string }>
  statuses: Array<{ value: DashboardFilterStatus; label: string }>
  defaultTab: DashboardTab
  defaultStatus: DashboardFilterStatus
  searchPlaceholder: string
}

export interface DashboardData {
  brand: string
  teamLabel: string
  navigationLabel: string
  navItems: DashboardNavItem[]
  supportTitle: string
  supportBody: string
  screenTitle: string
  screenSubtitle: string
  headerActions: DashboardAction[]
  userInitials: string
  metrics: MetricItem[]
  filters: DashboardFilters
  memoCard: DashboardMemoCard
  dataTableTitle: string
  dataTableActionLabel: string
  tableColumns: string[]
  serviceRows: ServiceRow[]
  recentActivityTitle: string
  recentActivityHint: string
  recentActivityCtaLabel: string
  activityItems: ActivityItem[]
}
