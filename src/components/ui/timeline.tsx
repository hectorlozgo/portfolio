import { TIMELINE } from '@/app/constants'
import { Badge } from '@/components/ui/badge'

export default function Timeline() {
  return (
    <div className="relative pl-8 sm:pl-10 py-6 border-l-2 border-accent/40 space-y-16">
      {TIMELINE.map((item, index) => (
        <div key={index} className="relative max-w-lg">
          <Badge className="w-4 h-4 rounded-full bg-accent absolute -left-8 sm:-left-10 top-4.5 -translate-x-1/2" />

          <h3 className="text-lg text-accent font-extrabold pt-2.5">{item.year}</h3>
          <p className="text-lg max-w-lg leading-relaxed">{item.text}</p>
          {item.description && <p className="text-md text-text-muted mt-2">- {item.description}</p>}
        </div>
      ))}
    </div>
  )
}
