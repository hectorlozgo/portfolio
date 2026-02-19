'use client'

import Marquee from 'react-fast-marquee'
import { iconsMap } from '@/icons/icons-skills'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { SkillsKey } from '@/types/types'

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  titleSpan: string
  skills: SkillsKey[]
  className?: string
}

export default function Skill({ title, titleSpan, skills }: Props) {
  return (
    <section id="skills" className="py-2 md:py-4 max-w-7xl">
      <div className="relative z-10 pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-md text-2xl pb-2 sm:text-2xl md:text-3xl font-heading text-center mb-2">
            {title} <span className="text-accent">{titleSpan}</span>
          </h3>

          <Marquee
            speed={50}
            gradient={true}
            gradientColor="var(--background)"
            autoFill
            pauseOnHover
            className="bg-blue-200/10 p-1 items-center"
          >
            {skills.map((skill: SkillsKey, index) => {
              const Icon = iconsMap[skill]
              if (!Icon) return null

              return (
                <div
                  key={index}
                  className="group relative p-2 mx-8 flex items-center justify-center cursor-pointer"
                >
                  <Tooltip key={index}>
                    <TooltipTrigger asChild>
                      <Icon
                        aria-label={skill}
                        className="w-12 h-12 text-muted-foreground/50 group-hover:text-primary transition-all duration-300 group-hover:scale-120"
                      />
                    </TooltipTrigger>
                    <TooltipContent side="bottom" sideOffset={4}>
                      {skill}
                    </TooltipContent>
                  </Tooltip>
                </div>
              )
            })}
          </Marquee>
        </div>
      </div>
    </section>
  )
}
