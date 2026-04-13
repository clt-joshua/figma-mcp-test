// url=https://www.figma.com/design/hkBd3SpEX17ytdCoR6o6hj/%EA%B9%80%EC%8A%AC%EA%B8%B0-%EA%B0%9C%EC%9D%B8%EA%B3%BC%EC%A0%9C%EC%9A%A9-Figma?node-id=10-6
// source=src/components/dashboard/Card.tsx
// component=Card
const figma = require('figma')
const instance = figma.selectedInstance

const title = instance.getString('Title')
const description = instance.getString('Description')
const body = instance.getString('Body copy')

export default {
  example: figma.tsx`<Card title="${title}" description="${description}" body="${body}" />`,
  imports: ['import { Card } from "./Card"'],
  id: 'dashboard-card',
}
