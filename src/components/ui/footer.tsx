'use client'
import Socials from './socials'

const Footer = () => {
  return (
    <footer className="bg-secondary py-8 border-t border-slate-800">
      <div className="container-custom flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-text-muted text-sm flex items-center gap-1">
          &copy; hectorlozgo.dev {new Date().getFullYear()}
        </p>
        <Socials />
      </div>
    </footer>
  )
}

export default Footer
