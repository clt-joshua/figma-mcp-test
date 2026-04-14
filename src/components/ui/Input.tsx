import type { InputHTMLAttributes } from 'react'

import { cx } from '../../lib/cx'

export type InputState = 'default' | 'disabled' | 'error' | 'hover' | 'focus'

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  state?: InputState
}

export function Input({
  className,
  disabled,
  readOnly,
  state = 'default',
  ...props
}: InputProps) {
  const isDisabled = state === 'disabled' || disabled

  return (
    <input
      aria-invalid={state === 'error'}
      className={cx('ui-input', className)}
      data-state={state}
      disabled={isDisabled}
      readOnly={readOnly}
      {...props}
    />
  )
}
