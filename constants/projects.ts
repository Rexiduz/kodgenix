import type { Locale } from './i18n'

export interface Project {
  src: string
  title: string
  href: string
  tag: Record<Locale, string>
  description: Record<Locale, string>
}

// Ordered strongest first: real businesses before demos.
export const projects: Project[] = [
  {
    src: '/zqcargo.png',
    title: 'ZQ Cargo',
    href: 'https://zq-cargo.com',
    tag: { th: 'เว็บไซต์ + ระบบติดตามพัสดุ', en: 'Website + tracking system' },
    description: {
      th: 'เว็บไซต์และเว็บแอปสำหรับธุรกิจนำเข้าสินค้าจากจีน ลูกค้าติดตามสถานะพัสดุได้เองตลอด 24 ชั่วโมง',
      en: 'Website and web app for an import business, where customers track their parcels themselves around the clock.'
    }
  },
  {
    src: '/siwaporn-houses.png',
    title: 'Siwaporn Houses',
    href: 'https://siwaporn-houses.netlify.app/',
    tag: { th: 'เว็บไซต์ธุรกิจ', en: 'Business website' },
    description: {
      th: 'เว็บไซต์ธุรกิจรับสร้างบ้านสั่งทำและบ้านโมดูลาร์สำเร็จรูป พร้อมบริการจัดส่งถึงที่',
      en: 'A website for a builder of custom and prefabricated modular homes with delivery.'
    }
  },
  {
    src: '/univest.png',
    title: 'Univest',
    href: 'https://univests.netlify.app/',
    tag: { th: 'เว็บแอป · แดชบอร์ด', en: 'Web app · Dashboard' },
    description: {
      th: 'รวมมูลค่าสินทรัพย์ทุกประเภทไว้ในที่เดียว ช่วยให้นักลงทุนเห็นภาพรวมพอร์ตได้ในไม่กี่วินาที',
      en: 'Every kind of asset in one place, so investors see their whole portfolio in seconds.'
    }
  },
  {
    src: '/fbcms.png',
    title: 'FB CMS',
    href: 'https://fbcms.netlify.app/',
    tag: { th: 'เว็บแอป · ระบบจัดการเนื้อหา', en: 'Web app · CMS' },
    description: {
      th: 'ระบบจัดการเนื้อหาสไตล์ Facebook ลองใช้ได้ด้วย demo@fbcms.com / P@ssword',
      en: 'A content management app modelled on Facebook. Try it with demo@fbcms.com / P@ssword.'
    }
  }
]
