import { Download } from '@/icons'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

interface DownloadResumeProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  pathFile?: string
  fileName?: string
  label?: string
}

export default function DownloadResume({
  pathFile = '/docs/cv.pdf',
  fileName = 'hectorlozgo-cv.pdf',
  label = 'Descargar CV',
  className,
  ...props
}: DownloadResumeProps) {
  return (
    <div className="relative items-center">
      <div className="flex col justify-center pt-6">
        <Tooltip>
          <TooltipTrigger asChild>
            <a
              href={pathFile}
              download={fileName}
              aria-label="Descargar CV"
              className={`
                inline-flex items-center gap-2 px-4 md:px-6 py-3 text-base font-semibold rounded-2xl shadow-sm text-white bg-linear-to-r from-cyan-500 to-blue-500 transition-all duration-300 hover:from-cyan-600 hover:to-blue-600 hover:-translate-y-1 focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 ${className}`}
              {...props}
            >
              <span className="inline">{label}</span>
              <Download />
            </a>
          </TooltipTrigger>
          <TooltipContent side="bottom" className="text-white" sideOffset={6}>
            <p>Descargar CV en PDF</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </div>
  )
}
