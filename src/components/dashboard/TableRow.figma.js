// url=https://www.figma.com/design/hkBd3SpEX17ytdCoR6o6hj/%EA%B9%80%EC%8A%AC%EA%B8%B0-%EA%B0%9C%EC%9D%B8%EA%B3%BC%EC%A0%9C%EC%9A%A9-Figma?node-id=21-120
// source=src/components/dashboard/TableRow.tsx
// component=TableRow
const figma = require('figma')
const instance = figma.selectedInstance

const service = instance.getString('Service')
const owner = instance.getString('Owner')
const statusLabel = instance.getString('Status label')
const sla = instance.getString('SLA')
const updated = instance.getString('Updated')
const status = instance.getEnum('status', {
  normal: 'normal',
  warning: 'warning',
  error: 'error',
})

export default {
  example: figma.tsx`<TableRow service="${service}" owner="${owner}" status="${status}" statusLabel="${statusLabel}" sla="${sla}" updated="${updated}" />`,
  imports: ['import { TableRow } from "./TableRow"'],
  id: 'table-row',
}
