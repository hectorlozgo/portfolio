import Link from 'next/link'
import { lusitana } from './fonts'

export default function NotFound() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-20 left-0 w-72 h-72 bg-blue-600/20 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* 404 Number */}
        <div className="mb-8 relative">
          <h1
            className={`${lusitana.className} text-9xl sm:text-[12rem] md:text-[14rem] font-bold text-transparent bg-clip-text bg-linear-to-r from-accent via-blue-500 to-cyan-500 animate-fade-in-up`}
          >
            404
          </h1>
          <div className="absolute inset-0 -z-10 blur-3xl opacity-30">
            <h1
              className={`${lusitana.className} text-9xl sm:text-[12rem] md:text-[14rem] font-bold text-accent`}
            >
              404
            </h1>
          </div>
        </div>

        {/* Message */}
        <div className="space-y-4 mb-10 animate-fade-in-up [animation-delay:0.2s] opacity-0">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            Página no encontrada
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Lo sentimos, la página que estás buscando no existe o ha sido movida.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up [animation-delay:0.4s] opacity-0">
          <Link
            href="/"
            className="group relative px-8 py-4 bg-accent text-white font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent/50"
          >
            <span className="relative z-10">Volver al inicio</span>
            <div className="absolute inset-0 bg-linear-to-r from-accent to-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
          </Link>

          <Link
            href="/#contact"
            className="group px-8 py-4 border-2 border-accent text-accent font-semibold rounded-lg transition-all duration-300 hover:bg-accent hover:text-white hover:scale-105"
          >
            Contactar
          </Link>
        </div>

        {/* Decorative Elements */}
        <div className="mt-16 flex justify-center gap-2 animate-fade-in-up [animation-delay:0.6s] opacity-0">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse [animation-delay:0.2s]"></div>
          <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse [animation-delay:0.4s]"></div>
        </div>
      </div>
    </main>
  )
}
