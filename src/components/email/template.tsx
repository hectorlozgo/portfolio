import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
  Hr,
  Tailwind
} from '@react-email/components'

interface EmailTemplateProps {
  firstName: string
  subject: string
  message: string
}

export default function EmailTemplate({ firstName, subject, message }: EmailTemplateProps) {
  return (
    <Html>
      <Head />
      <Preview>Mensaje de {firstName}</Preview>
      <Tailwind>
        <Body className="bg-slate-900 font-sans py-8 px-4">
          <Container className="bg-slate-800 mx-auto px-8 py-10 rounded-lg border border-slate-700 max-w-2xl">
            {/* Header */}
            <Heading className="text-3xl font-bold text-white m-0 mb-3">
              Mensaje de {firstName}
            </Heading>
            <div className="mb-8"></div>

            {/* Content */}
            <Section>
              {/* Info Card */}
              <div className="bg-slate-900 p-6 rounded-lg border border-slate-700 mb-6">
                <div className="mb-5">
                  <Text className="text-slate-400 text-xs uppercase m-0 mb-2">Remitente</Text>
                  <Text className="text-white text-xl font-semibold m-0">{firstName}</Text>
                </div>

                <Hr className="border-slate-700 h-px bg-cyan-400 my-4" />

                <div>
                  <Text className="text-slate-400 text-xs uppercase m-0 mb-2">Asunto</Text>
                  <Text className="text-cyan-400 text-xl font-semibold m-0">{subject}</Text>
                </div>
              </div>

              {/* Message */}
              <div>
                <Text className="text-slate-400 text-xs uppercase m-0 mb-3">Mensaje</Text>
                <div className="bg-slate-900 p-6 rounded-lg border border-slate-700">
                  <Text className="text-slate-200 text-base leading-7 m-0">{message}</Text>
                </div>
              </div>
            </Section>

            {/* Footer */}
            <div className="mt-10 pt-6 border-t border-slate-700">
              <Text className="text-slate-500 text-xs text-center m-0">
                Este mensaje fue enviado desde tu{' '}
                <a
                  href="https://hectorlozgo.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-400"
                >
                  Portfolio
                </a>
              </Text>
            </div>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}
