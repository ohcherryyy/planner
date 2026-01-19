import { InputHTMLAttributes, forwardRef } from 'react'
import { CheckIcon } from '@heroicons/react/24/solid'

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className = '', checked, ...props }, ref) => {
    return (
      <label className={`inline-flex items-center gap-2 cursor-pointer ${className}`}>
        <div className="relative">
          <input
            ref={ref}
            type="checkbox"
            checked={checked}
            className="sr-only peer"
            {...props}
          />
          <div className={`
            w-5 h-5 border-2 rounded transition-all duration-200
            peer-focus:ring-2 peer-focus:ring-primary-500/20 peer-focus:ring-offset-1
            ${checked 
              ? 'bg-primary-600 border-primary-600' 
              : 'bg-white border-slate-300 hover:border-slate-400'
            }
          `}>
            {checked && (
              <CheckIcon className="w-4 h-4 text-white absolute top-0.5 left-0.5" />
            )}
          </div>
        </div>
        {label && (
          <span className={`text-sm ${checked ? 'text-slate-500 line-through' : 'text-slate-700'}`}>
            {label}
          </span>
        )}
      </label>
    )
  }
)

Checkbox.displayName = 'Checkbox'

export default Checkbox

