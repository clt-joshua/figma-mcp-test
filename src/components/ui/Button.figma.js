// url=https://www.figma.com/design/hkBd3SpEX17ytdCoR6o6hj/%EA%B9%80%EC%8A%AC%EA%B8%B0-%EA%B0%9C%EC%9D%B8%EA%B3%BC%EC%A0%9C%EC%9A%A9-Figma?node-id=7-68
// source=src/components/ui/Button.tsx
// component=Button
const figma = require('figma')
const instance = figma.selectedInstance

const label = instance.getString('Label')
const variant = instance.getEnum('variant', {
  default: 'default',
  secondary: 'secondary',
  outline: 'outline',
  ghost: 'ghost',
  destructive: 'destructive',
})
const size = instance.getEnum('size', {
  sm: 'sm',
  default: 'default',
  lg: 'lg',
  icon: 'icon',
})
const hasIcon = instance.getBoolean('Has icon')
const showIcon = hasIcon || size === 'icon'
const iconProp = showIcon ? figma.tsx`icon={<PlusIcon />}` : ''
const iconLabelProp = size === 'icon' ? `aria-label="${label}"` : ''
const children = size === 'icon' ? '' : label

export default {
  example: figma.tsx`<Button variant="${variant}" size="${size}" ${iconLabelProp} ${iconProp}>${children}</Button>`,
  imports: [
    'import { Button } from "./Button"',
    'import { PlusIcon } from "./IconPrimitives"',
  ],
  id: 'button',
}
