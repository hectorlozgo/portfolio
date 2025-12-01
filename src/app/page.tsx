import Navbar from '@/components/ui/navbar'

export default function Home() {
  return (
    <div className="min-h-screen bg-primary text-text-main">
      <Navbar />
      <main className="flex min-h-screen items-center justify-center bg-background text-foreground"></main>
    </div>
  )
}
