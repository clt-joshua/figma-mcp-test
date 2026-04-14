export type ServiceStatus = 'normal' | 'warning' | 'error'

export type DashboardTab = 'overview' | 'activity' | 'alerts'

export type DashboardFilterStatus = 'all' | ServiceStatus

export type DashboardBadgeTone =
  | 'default'
  | 'secondary'
  | 'outline'
  | 'destructive'

export type DashboardButtonVariant =
  | 'default'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'destructive'

export type DashboardButtonSize = 'sm' | 'default' | 'icon'

export interface DashboardNavItem {
  id: string
  label: string
  active?: boolean
  count?: string
}

export interface DashboardAction {
  ariaLabel?: string
  id: string
  icon?: 'plus'
  label: string
  size?: DashboardButtonSize
  variant: DashboardButtonVariant
}

export interface DashboardMetaPill {
  id: string
  label: string
  variant: DashboardBadgeTone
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

export interface QueueItem {
  actionLabel: string
  helper: string
  id: string
  ownerInitials: string
  status: ServiceStatus
  statusLabel: string
  title: string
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

export interface ActionCenterItem {
  ariaLabel?: string
  disabled?: boolean
  helper: string
  icon?: 'plus'
  id: string
  label: string
  size?: DashboardButtonSize
  variant: DashboardButtonVariant
}

export interface WatchlistItem {
  id: string
  note: string
  ownerInitials: string
  service: string
  status: ServiceStatus
  statusLabel: string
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
  metaPills: DashboardMetaPill[]
  headerActions: DashboardAction[]
  userInitials: string
  metrics: MetricItem[]
  filters: DashboardFilters
  memoCard: DashboardMemoCard
  queuePanelTitle: string
  queuePanelHint: string
  queuePanelCtaLabel: string
  queueItems: QueueItem[]
  actionCenterTitle: string
  actionCenterDescription: string
  actionCenterItems: ActionCenterItem[]
  dataTableTitle: string
  dataTableActionLabel: string
  tableColumns: string[]
  serviceRows: ServiceRow[]
  recentActivityTitle: string
  recentActivityHint: string
  recentActivityCtaLabel: string
  activityItems: ActivityItem[]
  supportBadgeLabel: string
  supportCtaLabel: string
  watchlistTitle: string
  watchlistDescription: string
  watchlistCtaLabel: string
  watchlistItems: WatchlistItem[]
}
