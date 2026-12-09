import type { IconType } from 'react-icons'
import {
  PiBed,
  PiBuildings,
  PiChatCircleDots,
  PiDatabase,
  PiDeviceMobile,
  PiForkKnife,
  PiGlobeSimple,
  PiLightning,
  PiMagnifyingGlass,
  PiSquaresFour,
  PiStethoscope,
  PiStorefront,
  PiUser,
  PiWrench
} from 'react-icons/pi'
import type { BenefitIcon, IndustryIcon, ServiceIcon } from '@/constants/i18n'

// Phosphor icons only (landing-page-design B6).
export const benefitIcons: Record<BenefitIcon, IconType> = {
  search: PiMagnifyingGlass,
  mobile: PiDeviceMobile,
  speed: PiLightning,
  chat: PiChatCircleDots,
  person: PiUser
}

export const serviceIcons: Record<ServiceIcon, IconType> = {
  website: PiGlobeSimple,
  webapp: PiSquaresFour,
  mobile: PiDeviceMobile,
  care: PiWrench
}

export const industryIcons: Record<IndustryIcon, IconType> = {
  food: PiForkKnife,
  stay: PiBed,
  shop: PiStorefront,
  clinic: PiStethoscope,
  company: PiBuildings,
  system: PiDatabase
}
