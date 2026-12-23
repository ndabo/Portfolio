import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const fontPath = 'node_modules/@fontsource/bebas-neue/files/bebas-neue-latin-400-normal.woff'
const loadFont = () => readFile(join(process.cwd(), fontPath))

export const socialSize = { width: 1200, height: 630 }

/** Image generation runs outside the browser, so CSS variables are not available here. */
const palette = { ground: '#0d0c0d', ink: '#f4f1ee', crimson: '#cf2039' }

export async function socialImage(title: string, subtitle: string) {
  const [font, photo] = await Promise.all([
    loadFont(),
    readFile(join(process.cwd(), 'public/athletics/brown-45.jpg'), 'base64'),
  ])
  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: palette.ground, color: palette.ink, fontFamily: 'Bebas' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: 740, padding: 64, borderLeft: `20px solid ${palette.crimson}` }}>
          <div style={{ fontSize: title.length > 20 ? 88 : 168, lineHeight: 0.95 }}>{title}</div>
          <div style={{ fontSize: 38, marginTop: 28 }}>{subtitle}</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={`data:image/jpeg;base64,${photo}`} width={460} height={630} style={{ objectFit: 'cover', objectPosition: '68% 40%' }} />
      </div>
    ),
    { ...socialSize, fonts: [{ name: 'Bebas', data: font }] },
  )
}

export async function monogram(size: number) {
  return new ImageResponse(
    (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', background: palette.crimson, color: palette.ink, fontFamily: 'Bebas', fontSize: size * 0.78, paddingTop: size * 0.06 }}>
        ND
      </div>
    ),
    { width: size, height: size, fonts: [{ name: 'Bebas', data: await loadFont() }] },
  )
}
