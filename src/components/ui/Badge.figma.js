// url=https://www.figma.com/design/hkBd3SpEX17ytdCoR6o6hj/%EA%B9%80%EC%8A%AC%EA%B8%B0-%EA%B0%9C%EC%9D%B8%EA%B3%BC%EC%A0%9C%EC%9A%A9-Figma?node-id=7-106
// source=src/components/ui/Badge.tsx
// component=Badge
const figma = require('figma')
const instance = figma.selectedInstance

const label = instance.getString('Label')
const variant = instance.getEnum('variant', {
  default: 'default',
  secondary: 'secondary',
  outline: 'outline',
  destructive: 'destructive',
})

export default {
  example: figma.tsx`<Badge variant="${variant}">${label}</Badge>`,
  imports: ['import { Badge } from "./Badge"'],
  id: 'badge',
}
