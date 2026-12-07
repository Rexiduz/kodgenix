import HomePage from '@/components/HomePage'
import { lineQrSvg } from '@/utils/lineQr'

export default async function Home() {
  return <HomePage locale="th" qrSvg={await lineQrSvg()} />
}
