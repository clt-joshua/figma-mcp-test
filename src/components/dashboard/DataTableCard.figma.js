// url=https://www.figma.com/design/hkBd3SpEX17ytdCoR6o6hj/%EA%B9%80%EC%8A%AC%EA%B8%B0-%EA%B0%9C%EC%9D%B8%EA%B3%BC%EC%A0%9C%EC%9A%A9-Figma?node-id=10-77
// source=src/components/dashboard/DataTableCard.tsx
// component=DataTableCard
const figma = require('figma')
const instance = figma.selectedInstance

const title = instance.getString('Title')

export default {
  example: figma.tsx`<DataTableCard title="${title}" actionLabel="CSV 내보내기" columns={["서비스", "담당자", "상태", "SLA", "최근 갱신"]} rows={[{ id: "sample-row", service: "정산 API", owner: "김은지", status: "normal", statusLabel: "정상", sla: "99.8%", updated: "2분 전" }]} />`,
  imports: ['import { DataTableCard } from "./DataTableCard"'],
  id: 'data-table-card',
}
