import { Close, Menu } from '@/icons'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import { Tooltip, TooltipContent, TooltipTrigger } from '../tooltip'

interface MenuToggleProps {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}

export const MenuToggle = ({ isOpen, setIsOpen }: MenuToggleProps) => {
  return (
    <div className="lg:hidden flex items-center gap-2 sm:gap-4">
      <ThemeToggle />
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            className="text-text-main hover:text-accent transition-colors"
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <Close width={24} /> : <Menu width={24} />}
          </button>
        </TooltipTrigger>
        <TooltipContent side="bottom">{isOpen ? 'Cerrar menú' : 'Abrir menú'}</TooltipContent>
      </Tooltip>
    </div>
  )
}
