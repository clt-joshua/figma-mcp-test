import { useState } from 'react'

import { cx } from '../../lib/cx'
import { ChevronIcon } from './IconPrimitives'

export type SelectState = 'closed' | 'open' | 'hover' | 'disabled'

export interface SelectOption {
  label: string
  value: string
}

type SelectProps = {
  className?: string
  disabled?: boolean
  onChange?: (value: string) => void
  onOpenChange?: (open: boolean) => void
  options: SelectOption[]
  state?: SelectState
  value: string
}

export function Select({
  className,
  disabled,
  onChange,
  onOpenChange,
  options,
  state,
  value,
}: SelectProps) {
  const isControlled = state !== undefined
  const [internalOpen, setInternalOpen] = useState(state === 'open')
  const isDisabled = state === 'disabled' || disabled
  const isOpen = isControlled ? state === 'open' : internalOpen
  const visualState = state ?? (isOpen ? 'open' : 'closed')
  const activeOption = options.find((option) => option.value === value) ?? options[0]

  const setOpen = (nextOpen: boolean) => {
    if (isDisabled) {
      return
    }

    if (!isControlled) {
      setInternalOpen(nextOpen)
    }
    onOpenChange?.(nextOpen)
  }

  return (
    <div className={cx('ui-select', className)} data-state={visualState}>
      <button
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        className="ui-select__trigger"
        disabled={isDisabled}
        onClick={() => setOpen(!isOpen)}
        type="button"
      >
        <span className="ui-select__value">{activeOption?.label ?? value}</span>
        <span aria-hidden="true" className="ui-select__chevron">
          <ChevronIcon direction={isOpen ? 'up' : 'down'} />
        </span>
      </button>
      {isOpen && !isDisabled ? (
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
                  if (isDisabled) {
                    return
                  }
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
