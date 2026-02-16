import Link from 'next/link'
import { Code } from '@/icons'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export const Logo = () => {
  return (
    <Tooltip>
      <TooltipTrigger>
        <Link
          href="/"
          className="flex items-center gap-2 text-2xl font-bold font-heading text-text-main"
        >
          <Code className="text-accent" width={32} />
          <h1>
            hectorlozgo.<span className="text-accent">dev</span>
          </h1>
        </Link>
      </TooltipTrigger>
      <TooltipContent side="right">
        <p>Inicio</p>
      </TooltipContent>
    </Tooltip>
  )
}
