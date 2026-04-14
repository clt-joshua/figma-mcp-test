// url=https://www.figma.com/design/hkBd3SpEX17ytdCoR6o6hj/%EA%B9%80%EC%8A%AC%EA%B8%B0-%EA%B0%9C%EC%9D%B8%EA%B3%BC%EC%A0%9C%EC%9A%A9-Figma?node-id=32-11
// source=src/components/ui/IconPrimitives.tsx
// component=ChevronIcon
const figma = require('figma')
const instance = figma.selectedInstance

const direction = instance.getEnum('direction', {
  up: 'up',
  down: 'down',
})

export default {
  example: figma.tsx`<ChevronIcon direction="${direction}" />`,
  imports: ['import { ChevronIcon } from "./IconPrimitives"'],
  id: 'chevron-icon',
}
