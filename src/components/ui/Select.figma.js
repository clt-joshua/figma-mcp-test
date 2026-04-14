// url=https://www.figma.com/design/hkBd3SpEX17ytdCoR6o6hj/%EA%B9%80%EC%8A%AC%EA%B8%B0-%EA%B0%9C%EC%9D%B8%EA%B3%BC%EC%A0%9C%EC%9A%A9-Figma?node-id=7-94
// source=src/components/ui/Select.tsx
// component=Select
const figma = require('figma')
const instance = figma.selectedInstance

const value = instance.getString('Value')
const state = instance.getEnum('state', {
  closed: 'closed',
  open: 'open',
  hover: 'hover',
  disabled: 'disabled',
})

export default {
  example: figma.tsx`<Select value="all" state="${state}" options={[{ value: "all", label: "${value}" }, { value: "normal", label: "정상" }, { value: "warning", label: "주의" }, { value: "error", label: "장애" }]} />`,
  imports: ['import { Select } from "./Select"'],
  id: 'select',
}
