// url=https://www.figma.com/design/hkBd3SpEX17ytdCoR6o6hj/%EA%B9%80%EC%8A%AC%EA%B8%B0-%EA%B0%9C%EC%9D%B8%EA%B3%BC%EC%A0%9C%EC%9A%A9-Figma?node-id=10-34
// source=src/components/ui/Tabs.tsx
// component=Tabs
const figma = require('figma')
const instance = figma.selectedInstance

const active = instance.getEnum('active', {
  overview: 'overview',
  activity: 'activity',
  alerts: 'alerts',
})

export default {
  example: figma.tsx`<Tabs active="${active}" items={[{ value: "overview", label: "개요" }, { value: "activity", label: "활동" }, { value: "alerts", label: "알림" }]} />`,
  imports: ['import { Tabs } from "./Tabs"'],
  id: 'tabs',
}
