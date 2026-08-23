import Link from 'next/link'
import { Code } from '@/icons'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export const Logo = () => {
  return (
    <Tooltip>
      <TooltipTrigger>
        <Link
          href="/"
          className="flex items-center gap-1.5 sm:gap-2 text-lg sm:text-2xl font-bold text-text-main"
        >
          <Code className="text-accent size-6 sm:size-8" />
          <h4>
            hectorlozgo.<span className="text-accent">dev</span>
          </h4>
        </Link>
      </TooltipTrigger>
      <TooltipContent side="right">
        <p>Inicio</p>
      </TooltipContent>
    </Tooltip>
  )
}
