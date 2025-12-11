import { TIMELINE } from '@/app/constants'
import { Badge } from './badge'

export default function Timeline() {
  return (
    <div className="items-center relative p-6 border-l-2 border-accent/40 space-y-16">
      {TIMELINE.map((item, index) => (
        <div key={index} className="relative max-w-lg">
          {/* Punto */}
          <Badge className="w-4 h-4 rounded-full bg-accent absolute -left-[34px] top-4.5" />

          <h4 className="text-lg text-accent font-extrabold pt-2.5">
            {item.year}
          </h4>
          <p className="text-md max-w-lg leading-relaxed">{item.text}</p>
        </div>
      ))}
    </div>
  )
}
