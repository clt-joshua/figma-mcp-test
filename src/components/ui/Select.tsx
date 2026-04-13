import { useState } from 'react'

import { cx } from '../../lib/cx'

export type SelectState = 'closed' | 'open'

export interface SelectOption {
  label: string
  value: string
}

type SelectProps = {
  className?: string
  onChange?: (value: string) => void
  onOpenChange?: (open: boolean) => void
  options: SelectOption[]
  state?: SelectState
  value: string
}

export function Select({
  className,
  onChange,
  onOpenChange,
  options,
  state,
  value,
}: SelectProps) {
  const isControlled = state !== undefined
  const [internalOpen, setInternalOpen] = useState(state === 'open')
  const isOpen = isControlled ? state === 'open' : internalOpen
  const activeOption = options.find((option) => option.value === value) ?? options[0]

  const setOpen = (nextOpen: boolean) => {
    if (!isControlled) {
      setInternalOpen(nextOpen)
    }
    onOpenChange?.(nextOpen)
  }

  return (
    <div className={cx('ui-select', className)} data-state={isOpen ? 'open' : 'closed'}>
      <button
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className="ui-select__trigger"
        onClick={() => setOpen(!isOpen)}
        type="button"
      >
        <span className="ui-select__value">{activeOption?.label ?? value}</span>
        <span aria-hidden="true" className="ui-select__chevron">
          ⌄
        </span>
      </button>
      {isOpen ? (
        <div className="ui-select__menu" role="listbox">
          {options.map((option) => {
            const selected = option.value === value

            return (
              <button
                aria-selected={selected}
                className="ui-select__option"
                data-selected={selected}
                key={option.value}
                onClick={() => {
                  onChange?.(option.value)
                  setOpen(false)
                }}
                role="option"
                type="button"
              >
                {option.label}
              </button>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}
