import HomePage from '@/components/HomePage'
import { lineQrSvg } from '@/utils/lineQr'

export default async function EnglishHome() {
  return <HomePage locale="en" qrSvg={await lineQrSvg()} />
}
