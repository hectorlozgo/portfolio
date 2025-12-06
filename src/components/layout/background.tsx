'use client'

import LightPillar from './light-pillar'
import { useTheme } from 'next-themes'

export default function Background() {
  const { resolvedTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  // Colores del LightPillar
  const topColor = isDark ? '#5227FF' : '#ffffff'
  const bottomColor = isDark ? '#9ee7ff' : '#ffffff'

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <LightPillar
        key={resolvedTheme}
        topColor={topColor}
        bottomColor={bottomColor}
        intensity={1.0}
        rotationSpeed={0.5}
        glowAmount={0.002}
        pillarWidth={3.0}
        pillarHeight={0.4}
        noiseIntensity={0.5}
        pillarRotation={34}
        interactive={false}
        mixBlendMode="normal"
      />

      {/* Overlay controlado por CSS */}
      <div className="background-overlay absolute inset-0 transition-all duration-700" />
    </div>
  )
}
