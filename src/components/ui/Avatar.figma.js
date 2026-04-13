// url=https://www.figma.com/design/hkBd3SpEX17ytdCoR6o6hj/%EA%B9%80%EC%8A%AC%EA%B8%B0-%EA%B0%9C%EC%9D%B8%EA%B3%BC%EC%A0%9C%EC%9A%A9-Figma?node-id=7-107
// source=src/components/ui/Avatar.tsx
// component=Avatar
const figma = require('figma')
const instance = figma.selectedInstance

const initials = instance.getString('Initials')
const showStatus = instance.getBoolean('Show status')

export default {
  example: figma.tsx`<Avatar initials="${initials}" ${showStatus ? 'showStatus' : 'showStatus={false}'} />`,
  imports: ['import { Avatar } from "./Avatar"'],
  id: 'avatar',
}
