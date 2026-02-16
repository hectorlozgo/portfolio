import { SOCIALS_ITEMS } from '@/app/constants'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export default function Socials() {
  return (
    <div className="flex gap-6 justify-end">
      {SOCIALS_ITEMS.map((item) => (
        <Tooltip key={item.name}>
          <TooltipTrigger asChild>
            <div className="relative group p-2.5 rounded-full backdrop-blur-sm border border-none hover:border-accent/50 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-accent/20">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.aria}
                className="text-text-muted hover:text-accent transition-colors"
              >
                {item.icon}
              </a>
            </div>
          </TooltipTrigger>
          <TooltipContent side="top">{item.label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  )
}
