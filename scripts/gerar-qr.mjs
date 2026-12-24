import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { QRCodeSVG } from 'qrcode.react'

const dataUrl = new URL('../src/data.ts', import.meta.url)
const outputUrl = new URL('../tickets-qr/', import.meta.url)
const source = await readFile(dataUrl, 'utf8')
const codes = [...source.matchAll(/code:\s*'([a-f0-9]{24})'/g)].map(match => match[1])

if (codes.length !== 20 || new Set(codes).size !== 20) {
  throw new Error('Esperados 20 códigos únicos em src/data.ts.')
}

await mkdir(outputUrl, { recursive: true })
await Promise.all(codes.map(async (code, index) => {
  const svg = renderToStaticMarkup(createElement(QRCodeSVG, {
    value: `nosso-natal:${code}`,
    size: 512,
    marginSize: 4,
    level: 'M',
    bgColor: '#ffffff',
    fgColor: '#000000',
  }))
  const name = `ticket-${String(index + 1).padStart(2, '0')}.svg`
  await writeFile(new URL(name, outputUrl), `${svg}\n`, 'utf8')
}))
console.log(`20 QR codes gerados em ${fileURLToPath(outputUrl)}`)
