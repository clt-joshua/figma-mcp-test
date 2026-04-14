// url=https://www.figma.com/design/hkBd3SpEX17ytdCoR6o6hj/%EA%B9%80%EC%8A%AC%EA%B8%B0-%EA%B0%9C%EC%9D%B8%EA%B3%BC%EC%A0%9C%EC%9A%A9-Figma?node-id=7-78
// source=src/components/ui/Input.tsx
// component=Input
const figma = require('figma')
const instance = figma.selectedInstance

const value = instance.getString('Value')
const state = instance.getEnum('state', {
  default: 'default',
  disabled: 'disabled',
  error: 'error',
  hover: 'hover',
  focus: 'focus',
})

export default {
  example: figma.tsx`<Input state="${state}" value="${value}" />`,
  imports: ['import { Input } from "./Input"'],
  id: 'input',
}
