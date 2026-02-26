import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8 relative">
          <h1 className="text-9xl sm:text-[12rem] md:text-[14rem] font-bold text-transparent bg-clip-text bg-linear-to-r from-accent via-blue-500 to-cyan-500 animate-fade-in-up">
            404
          </h1>
          <div className="absolute inset-0 -z-10 blur-3xl opacity-30">
            <span
              aria-hidden="true"
              className="text-9xl sm:text-[12rem] md:text-[14rem] font-bold text-accent"
            >
              404
            </span>
          </div>
        </div>

        {/* Message */}
        <div className="space-y-4 mb-10 animate-fade-in-up [animation-delay:0.2s] opacity-0">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            Oooopss... parece que te has salido del scope.
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            La ruta que a la que intentas acceder no existe actualmente. Si buscabas algo concreto
            no dudes en contactarme para ayudarte a encontrarlo.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up [animation-delay:0.4s] opacity-0">
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 text-base font-medium rounded-2xl shadow-sm text-white bg-linear-to-r from-cyan-500 to-blue-500 transition-all duration-300 hover:from-cyan-600 hover:to-blue-600 hover:-translate-y-1 focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
          >
            Volver al inicio
          </Link>

          <Link
            href="/#contact"
            className="inline-flex items-center px-6 py-3 border border-slate-600 text-base font-medium rounded-2xl text-text-muted bg-transparent transition-all duration-300 hover:bg-secondary hover:text-text-main"
          >
            Contactar
          </Link>
        </div>

        {/* Decorative Elements */}
        {/* <div className="mt-16 flex justify-center gap-2 animate-fade-in-up [animation-delay:0.6s] opacity-0">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse [animation-delay:0.2s]"></div>
          <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse [animation-delay:0.4s]"></div>
        </div> */}
      </div>
    </main>
  )
}
