# Portfolio Personal

Portfolio web personal construido con Next.js 16, TypeScript y TailwindCSS con secciones de presentación, proyectos, habilidades y formulario de contacto.

## Tech Stack

- **Next.js 16** - Framework React con App Router
- **React 19** - Biblioteca UI
- **TypeScript** - Tipado estático
- **TailwindCSS 4** - Framework CSS utility-first
- **Zod** - Validación de esquemas
- **Resend** - Servicio de envío de emails
- **Upstash Redis** - Rate limiting
- **Three.js** - Gráficos 3D
- **Radix UI** - Componentes accesibles

## Características

- ✅ Diseño responsive
- ✅ Tema claro/oscuro
- ✅ Lazy loading de componentes
- ✅ Optimización de imágenes (AVIF/WebP)
- ✅ SEO optimizado (sitemap, robots.txt)
- ✅ Formulario de contacto con validación y rate limiting
- ✅ Headers de seguridad HTTP
- ✅ PWA ready

## Instalación

### Requisitos

- Node.js >= 22.x < 25.x
- Cuenta en [Resend](https://resend.com)
- Base de datos [Upstash Redis](https://upstash.com)

### Setup

1. **Instalar dependencias**

```bash
npm install
```

2. **Configurar variables de entorno**

Crear archivo `.env o .env.local`:

```env
RESEND_API_KEY=your_resend_api_key
UPSTASH_REDIS_REST_URL=your_upstash_redis_rest_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_rest_token
EMAIL_TO=your_email@example.com
```

3. **Ejecutar en desarrollo**

```bash
npm run dev
```

Aplicación disponible en `http://localhost:3000`

## 📜 Scripts

```bash
npm run dev        # Servidor de desarrollo
npm run build      # Build de producción
npm start          # Servidor de producción
npm run lint       # Linter (ESLint con auto-fix)
npm run format     # Formatear código (Prettier + ESLint)
npm run email:dev  # Servidor de desarrollo de emails
```

## 🚀 Deployment

### Vercel

1. Importar proyecto en Vercel
2. Configurar variables de entorno
3. Deploy automático

Variables requeridas:

- `RESEND_API_KEY`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`
- `EMAIL_TO`

## 👤 Autor

**Héctor Lozano**

- LinkedIn: [hectorlozgo](https://www.linkedin.com/in/hectorlozgo/)
