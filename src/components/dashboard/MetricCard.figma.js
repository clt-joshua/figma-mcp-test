// url=https://www.figma.com/design/hkBd3SpEX17ytdCoR6o6hj/%EA%B9%80%EC%8A%AC%EA%B8%B0-%EA%B0%9C%EC%9D%B8%EA%B3%BC%EC%A0%9C%EC%9A%A9-Figma?node-id=10-70
// source=src/components/dashboard/MetricCard.tsx
// component=MetricCard
const figma = require('figma')
const instance = figma.selectedInstance

const title = instance.getString('Title')
const value = instance.getString('Value')
const delta = instance.getString('Delta')

export default {
  example: figma.tsx`<MetricCard title="${title}" value="${value}" delta="${delta}" helperText="지난 7일 대비" />`,
  imports: ['import { MetricCard } from "./MetricCard"'],
  id: 'metric-card',
}
