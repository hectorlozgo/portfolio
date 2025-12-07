import { Close, Menu } from '@/icons'
import { ThemeToggle } from '@/components/layout/theme-toggle'

interface MenuToggleProps {
  isOpen: boolean
  setIsOpen: (isOpen: boolean) => void
}

export const MenuToggle = ({ isOpen, setIsOpen }: MenuToggleProps) => {
  return (
    <div className="lg:hidden flex items-center gap-8">
      <ThemeToggle />

      <button
        className="text-text-main hover:text-accent transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <Close width={24} /> : <Menu width={24} />}
      </button>
    </div>
  )
}
