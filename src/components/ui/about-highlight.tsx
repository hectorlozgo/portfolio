type AboutHighlightsProps = {
  title: string
  description: string
  icon: React.ReactNode
}

export default function AboutHighlight({ title, description, icon }: AboutHighlightsProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="p-2 bg-secondary rounded-lg text-accent">{icon}</div>
      <div>
        <p className="text-md text-text-main">{title}</p>
        <p className="font-semibold">{description}</p>
      </div>
    </div>
  )
}
