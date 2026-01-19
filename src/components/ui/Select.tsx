import { Fragment } from 'react'
import { Listbox, Transition } from '@headlessui/react'
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/react/24/solid'

interface Option {
  value: string
  label: string
  color?: string
}

interface SelectProps {
  label?: string
  value: string
  onChange: (value: string) => void
  options: Option[]
  placeholder?: string
  error?: string
}

export default function Select({ 
  label, 
  value, 
  onChange, 
  options, 
  placeholder = '请选择',
  error
}: SelectProps) {
  const selected = options.find(opt => opt.value === value)

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-1">
          {label}
        </label>
      )}
      <Listbox value={value} onChange={onChange}>
        <div className="relative">
          <Listbox.Button className={`
            relative w-full cursor-pointer rounded-lg bg-white py-2 pl-4 pr-10 text-left border transition-all
            focus:outline-none focus:ring-2 focus:ring-offset-0
            ${error 
              ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20' 
              : 'border-slate-300 focus:border-primary-500 focus:ring-primary-500/20'
            }
          `}>
            <span className={`block truncate ${selected ? 'text-slate-900' : 'text-slate-400'}`}>
              {selected ? (
                <span className="flex items-center gap-2">
                  {selected.color && (
                    <span 
                      className="w-2 h-2 rounded-full" 
                      style={{ backgroundColor: selected.color }}
                    />
                  )}
                  {selected.label}
                </span>
              ) : placeholder}
            </span>
            <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
              <ChevronUpDownIcon
                className="h-5 w-5 text-slate-400"
                aria-hidden="true"
              />
            </span>
          </Listbox.Button>
          <Transition
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-lg bg-white py-1 shadow-lg ring-1 ring-black/5 focus:outline-none">
              {options.map((option) => (
                <Listbox.Option
                  key={option.value}
                  className={({ active }) =>
                    `relative cursor-pointer select-none py-2 pl-10 pr-4 ${
                      active ? 'bg-primary-50 text-primary-700' : 'text-slate-900'
                    }`
                  }
                  value={option.value}
                >
                  {({ selected }) => (
                    <>
                      <span className={`flex items-center gap-2 ${selected ? 'font-medium' : 'font-normal'}`}>
                        {option.color && (
                          <span 
                            className="w-2 h-2 rounded-full" 
                            style={{ backgroundColor: option.color }}
                          />
                        )}
                        {option.label}
                      </span>
                      {selected && (
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-primary-600">
                          <CheckIcon className="h-5 w-5" aria-hidden="true" />
                        </span>
                      )}
                    </>
                  )}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Transition>
        </div>
      </Listbox>
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}

