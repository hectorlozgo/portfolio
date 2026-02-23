'use client'

import { useTheme } from 'next-themes'
import LightPillar from './light-pillar'

export default function Background() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  // Colores del LightPillar
  const topColor = isDark ? '#5227FF' : '#ffffff'
  const bottomColor = isDark ? '#9ee7ff' : '#ffffff'

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Static CSS Gradient Skeleton - Visible Instantly */}
      <div className="absolute inset-0 bg-linear-to-b from-(--bg-gradient-from) to-(--bg-gradient-to) opacity-20" />

      {/* WebGL Component */}
      <div className="absolute inset-0 blur-lg">
        <LightPillar
          key={resolvedTheme}
          topColor={topColor}
          bottomColor={bottomColor}
          intensity={1.0}
          rotationSpeed={1.0}
          glowAmount={0.002}
          pillarWidth={3.0}
          pillarHeight={0.4}
          noiseIntensity={0.5}
          pillarRotation={34}
          interactive={false}
          mixBlendMode="normal"
        />
      </div>

      {/* Overlay controlado por CSS */}
      <div className="background-overlay absolute inset-0 transition-all duration-700" />
    </div>
  )
}
