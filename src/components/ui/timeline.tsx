import { TIMELINE } from '@/app/constants'
import { Badge } from '@/components/ui/badge'

export default function Timeline() {
  return (
    <div className="items-center relative p-6 border-l-2 border-accent/40 space-y-16">
      {TIMELINE.map((item, index) => (
        <div key={index} className="relative max-w-lg">
          {/* Punto */}
          <Badge className="w-4 h-4 rounded-full bg-accent absolute -left-8.5 top-4.5" />

          <h3 className="text-lg text-accent font-extrabold pt-2.5">{item.year}</h3>
          <p className="text-md max-w-lg leading-relaxed">{item.text}</p>
        </div>
      ))}
    </div>
  )
}
