// Builds every icon (website + Android app) and the social share image from the real logo.
// The logo artwork is only trimmed, scaled and placed on white — never redrawn or recoloured.
import sharp from 'sharp'
import { mkdirSync, writeFileSync } from 'node:fs'

const WHITE = { r: 255, g: 255, b: 255, alpha: 1 }
const CLEAR = { r: 0, g: 0, b: 0, alpha: 0 }
const logo = await sharp('src/assets/logo_anchor.webp').trim().png().toBuffer()

// A square canvas with the logo centred at `share` of its width.
async function square(size, share, background = WHITE) {
  const w = Math.round(size * share)
  const art = await sharp(logo).resize({ width: w, height: w, fit: 'inside' }).png().toBuffer()
  return sharp({ create: { width: size, height: size, channels: 4, background } }).composite([{ input: art, gravity: 'centre' }]).png()
}

for (const [name, size, share] of [['icon-512.png', 512, .88], ['icon-192.png', 192, .88], ['apple-touch-icon.png', 180, .86], ['favicon-48.png', 48, .96], ['favicon-32.png', 32, .98], ['icon-maskable-512.png', 512, .66]]) {
  await (await square(size, share)).toFile(`public/${name}`)
}

// favicon.ico = PNG-in-ICO (supported by every modern browser)
const png = await (await square(48, .96)).toBuffer()
const ico = Buffer.alloc(22)
ico.writeUInt16LE(1, 2); ico.writeUInt16LE(1, 4)
ico.writeUInt8(48, 6); ico.writeUInt8(48, 7); ico.writeUInt16LE(1, 10); ico.writeUInt16LE(32, 12)
ico.writeUInt32LE(png.length, 14); ico.writeUInt32LE(22, 18)
writeFileSync('public/favicon.ico', Buffer.concat([ico, png]))

// Android: legacy icon, adaptive foreground (logo kept inside the circular safe zone) and splash logo.
const res = 'android/app/src/main/res'
for (const [density, scale] of [['mdpi', 1], ['hdpi', 1.5], ['xhdpi', 2], ['xxhdpi', 3], ['xxxhdpi', 4]]) {
  const dir = `${res}/mipmap-${density}`
  mkdirSync(dir, { recursive: true })
  await (await square(48 * scale, .9)).toFile(`${dir}/ic_launcher.png`)
  await (await square(108 * scale, .52, CLEAR)).toFile(`${dir}/ic_launcher_foreground.png`)
}
mkdirSync(`${res}/drawable-nodpi`, { recursive: true })
await (await square(960, .5, CLEAR)).toFile(`${res}/drawable-nodpi/splash_logo.png`)

// Open Graph / WhatsApp / Facebook share image 1200x630
const bg = await sharp('src/assets/homevisit1.webp').resize(1200, 630, { fit: 'cover', position: 'attention' }).toBuffer()
const card = await sharp(logo).resize({ width: 300 }).png().toBuffer()
const { height } = await sharp(card).metadata()
const overlay = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#040a1f" stop-opacity=".96"/><stop offset=".6" stop-color="#071033" stop-opacity=".82"/><stop offset="1" stop-color="#12245f" stop-opacity=".35"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="70" y="56" width="340" height="${height + 40}" rx="24" fill="#fff"/>
  <text x="70" y="400" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="800" fill="#fff">Empowering communities</text>
  <text x="70" y="480" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="800" fill="#46d9ff">across Kenya</text>
  <text x="70" y="555" font-family="Segoe UI, Arial, sans-serif" font-size="32" font-weight="600" fill="#cdd6ff" letter-spacing="3">MINDSET  ·  EQUIPPING  ·  EMPOWERMENT</text>
</svg>`)
await sharp(bg).composite([{ input: overlay }, { input: card, left: 90, top: 76 }]).jpeg({ quality: 84, mozjpeg: true }).toFile('public/og-image.jpg')
console.log('icons + splash + og-image written')
