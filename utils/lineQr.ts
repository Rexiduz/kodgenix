import QRCode from 'qrcode'
import { LINE_URL } from '@/constants/site'

/** SVG markup of a QR code for the LINE add-friend link, made at build time. */
export function lineQrSvg(): Promise<string> {
  return QRCode.toString(LINE_URL, {
    type: 'svg',
    margin: 0,
    errorCorrectionLevel: 'M',
    color: { dark: '#0B0A14', light: '#FFFFFF' }
  })
}
