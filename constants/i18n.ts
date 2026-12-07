import { LINE_ID, PRICE_FROM_THB } from './site'

export type Locale = 'th' | 'en'

export const locales: Locale[] = ['th', 'en']

export const localePath: Record<Locale, string> = {
  th: '/',
  en: '/en'
}

export type IndustryIcon =
  | 'food'
  | 'stay'
  | 'shop'
  | 'clinic'
  | 'company'
  | 'system'

export type ServiceIcon = 'website' | 'webapp' | 'mobile' | 'care'

const price = PRICE_FROM_THB.toLocaleString('en-US')

const th = {
  meta: {
    title: `รับทำเว็บไซต์ สุรินทร์ และทั่วประเทศ เริ่มต้น ${price} บาท | KodGenix`,
    description:
      `รับทำเว็บไซต์ เว็บแอป และระบบหลังบ้าน ราคาเริ่มต้น ${price} บาท โดยนักพัฒนา Full Stack ประจำจังหวัดสุรินทร์ ` +
      `รับงานทั่วประเทศ ปรึกษาและประเมินราคาฟรีทาง LINE: ${LINE_ID}`,
    ogLocale: 'th_TH',
    ogImageAlt: 'KodGenix รับทำเว็บไซต์ สุรินทร์ และทั่วประเทศ'
  },
  nav: {
    label: 'เมนูหลัก',
    home: 'KodGenix หน้าแรก',
    links: [
      { href: '#services', label: 'บริการ' },
      { href: '#process', label: 'ขั้นตอน' },
      { href: '#projects', label: 'ผลงาน' },
      { href: '#faq', label: 'คำถาม' }
    ],
    switchLabel: 'EN',
    switchAria: 'Switch to English',
    lineCta: 'แอดไลน์'
  },
  cta: {
    line: 'ทัก LINE ปรึกษาฟรี',
    quote: 'ขอประเมินราคาฟรี'
  },
  hero: {
    badge: 'ประจำอยู่ที่สุรินทร์ · รับงานทั่วประเทศ',
    titleBefore: 'รับทำเว็บไซต์',
    titleHighlight: 'ที่ลูกค้าหาเจอ',
    description:
      'ออกแบบและพัฒนาเว็บไซต์ ระบบหลังบ้าน และแอปพลิเคชัน ให้ร้านค้าและธุรกิจทุกขนาด ' +
      'ลูกค้าค้นเจอใน Google ใช้งานง่ายบนมือถือ และดูแลต่อได้ไม่ยุ่งยาก',
    priceLabel: 'เริ่มต้น',
    priceUnit: 'บาท',
    priceNote: 'ประเมินราคาฟรี',
    secondaryCta: 'ดูผลงาน',
    points: [
      'คุยงานกับคนทำโดยตรง ไม่ผ่านคนกลาง',
      'ใช้งานได้ดีบนมือถือทุกหน้า',
      'วางโครงสร้างให้ Google ค้นเจอ'
    ],
    showcaseCaption: 'ผลงานจริง: เว็บไซต์และระบบติดตามพัสดุ ZQ Cargo',
    showcaseAlt: 'หน้าเว็บไซต์ ZQ Cargo ผลงานรับทำเว็บไซต์ของ KodGenix'
  },
  industries: {
    eyebrow: 'เหมาะกับใคร',
    heading: 'ทำเว็บให้ธุรกิจแบบไหนได้บ้าง',
    intro:
      'ตัวอย่างธุรกิจที่เว็บไซต์ช่วยให้ลูกค้าหาเจอ และตัดสินใจเลือกคุณได้ง่ายขึ้น',
    items: [
      {
        icon: 'food' as IndustryIcon,
        title: 'ร้านอาหาร & คาเฟ่',
        description:
          'เมนูพร้อมรูป เวลาเปิด-ปิด แผนที่ร้าน และปุ่มโทรหรือสั่งอาหารได้ในคลิกเดียว'
      },
      {
        icon: 'stay' as IndustryIcon,
        title: 'โฮมสเตย์ & ที่พัก',
        description:
          'รูปห้องพัก ราคา สิ่งอำนวยความสะดวก และช่องทางให้ลูกค้าจองตรงกับคุณ'
      },
      {
        icon: 'shop' as IndustryIcon,
        title: 'ร้านค้า & สินค้า OTOP',
        description:
          'แคตตาล็อกสินค้าอย่างผ้าไหมและงานฝีมือ พร้อมรูปสวย ๆ และสั่งซื้อผ่าน LINE ได้ทันที'
      },
      {
        icon: 'clinic' as IndustryIcon,
        title: 'คลินิก & ร้านบริการ',
        description:
          'รายการบริการ ราคา รีวิวจากลูกค้า และช่องทางนัดหมายล่วงหน้า'
      },
      {
        icon: 'company' as IndustryIcon,
        title: 'บริษัท & ห้างร้าน',
        description:
          'เว็บไซต์แนะนำบริษัทที่ดูน่าเชื่อถือ เพิ่มโอกาสได้ลูกค้าและคู่ค้าใหม่'
      },
      {
        icon: 'system' as IndustryIcon,
        title: 'ธุรกิจที่ต้องการระบบ',
        description:
          'ระบบหลังบ้าน สต็อกสินค้า สมาชิก หรือติดตามพัสดุ แบบที่ทำให้ ZQ Cargo'
      }
    ]
  },
  services: {
    eyebrow: 'บริการ',
    heading: 'บริการรับทำเว็บไซต์',
    intro:
      'ดูแลให้ครบตั้งแต่ออกแบบ พัฒนา จนนำขึ้นออนไลน์พร้อมใช้งาน',
    items: [
      {
        icon: 'website' as ServiceIcon,
        title: 'เว็บไซต์ธุรกิจ & ร้านค้า',
        description:
          'เว็บไซต์แนะนำร้าน บริษัท หรือแลนดิ้งเพจ รองรับมือถือ โหลดเร็ว และพร้อมให้ลูกค้าค้นเจอใน Google'
      },
      {
        icon: 'webapp' as ServiceIcon,
        title: 'เว็บแอป & ระบบหลังบ้าน',
        description:
          'ระบบจัดการข้อมูล ระบบสมาชิก ระบบติดตามสินค้าและพัสดุ หรือระบบที่ออกแบบตามการทำงานของคุณ'
      },
      {
        icon: 'mobile' as ServiceIcon,
        title: 'แอปพลิเคชันมือถือ',
        description:
          'แอปที่เชื่อมกับระบบหลังบ้านชุดเดียวกับเว็บไซต์ จัดการข้อมูลได้จากที่เดียว'
      },
      {
        icon: 'care' as ServiceIcon,
        title: 'ปรับปรุงเว็บเดิม & ดูแลเซิร์ฟเวอร์',
        description:
          'แก้ไข อัปเดต ย้ายโฮสติ้ง ตั้งค่าโดเมน และดูแลเซิร์ฟเวอร์บน AWS หรือ DigitalOcean'
      }
    ],
    price: {
      label: 'ราคาเริ่มต้น',
      unit: 'บาท',
      note: 'ราคาจริงขึ้นอยู่กับขอบเขตงาน',
      points: ['ประเมินราคาฟรี ไม่มีข้อผูกมัด', 'แจ้งราคาและระยะเวลาก่อนเริ่มงาน']
    },
    areaHeading: 'รับงานทั่วประเทศ',
    area:
      'ประจำอยู่ที่จังหวัดสุรินทร์ คุยงาน ส่งงาน และตรวจงานผ่าน LINE ได้ทุกที่ ' +
      'ไม่ว่าคุณจะอยู่สุรินทร์ บุรีรัมย์ ศรีสะเกษ กรุงเทพฯ หรือจังหวัดไหนก็ตาม'
  },
  process: {
    eyebrow: 'ขั้นตอน',
    heading: 'ขั้นตอนการทำงาน',
    intro: 'ง่าย ๆ 4 ขั้นตอน คุยกันผ่าน LINE ได้ตลอด',
    steps: [
      {
        title: 'ทัก LINE',
        description:
          'เล่าว่าธุรกิจของคุณคืออะไร อยากได้เว็บแบบไหน มีเว็บตัวอย่างที่ชอบก็ส่งมาได้'
      },
      {
        title: 'ประเมินราคาฟรี',
        description:
          'สรุปขอบเขตงาน ราคา และระยะเวลาให้ก่อน ตกลงกันแล้วค่อยเริ่มทำ'
      },
      {
        title: 'ออกแบบและพัฒนา',
        description: 'ส่งงานให้ดูระหว่างทำ ปรับแก้ได้ก่อนเปิดใช้งานจริง'
      },
      {
        title: 'เปิดใช้งานจริง',
        description:
          'นำเว็บขึ้นออนไลน์ ตั้งค่าโดเมน และพร้อมให้ลูกค้าค้นเจอใน Google'
      }
    ]
  },
  projects: {
    eyebrow: 'ผลงาน',
    heading: 'ผลงานที่ผ่านมา',
    intro: 'เว็บไซต์และระบบที่ใช้งานจริง ลองเข้าไปดูได้เลย',
    imageAltPrefix: 'ผลงานรับทำเว็บไซต์',
    visit: 'ดูเว็บไซต์'
  },
  tech: {
    eyebrow: 'เครื่องมือ',
    heading: 'เทคโนโลยีที่ใช้',
    intro: 'เครื่องมือมาตรฐานที่ใช้ทำเว็บไซต์และระบบในปัจจุบัน ปลอดภัย และต่อยอดได้'
  },
  faq: {
    eyebrow: 'คำถาม',
    heading: 'คำถามที่พบบ่อย',
    items: [
      {
        question: 'ทำเว็บไซต์ราคาเท่าไหร่?',
        answer: `เริ่มต้น ${price} บาท ราคาจริงขึ้นอยู่กับจำนวนหน้าและฟีเจอร์ที่ต้องการ ทัก LINE มาเล่ารายละเอียด แล้วจะประเมินราคาให้ฟรี`
      },
      {
        question: 'มีเพจ Facebook แล้ว ยังต้องมีเว็บไซต์ไหม?',
        answer:
          'เพจช่วยให้คนที่ติดตามอยู่แล้วเห็นคุณ แต่เว็บไซต์ช่วยให้ลูกค้าใหม่ค้นเจอใน Google ดูน่าเชื่อถือกว่า ' +
          'และเป็นพื้นที่ของคุณเองที่ไม่ขึ้นกับอัลกอริทึมของโซเชียล ใช้ทั้งสองอย่างคู่กันได้ผลดีที่สุด'
      },
      {
        question: 'ยังไม่มีโดเมนหรือโฮสติ้ง ทำได้ไหม?',
        answer: 'ได้ ช่วยแนะนำการจดโดเมน และตั้งค่าให้เว็บออนไลน์ได้ครบ'
      },
      {
        question: 'อยู่ที่ไหน รับงานพื้นที่ไหนบ้าง?',
        answer:
          'ประจำอยู่ที่จังหวัดสุรินทร์ และรับงานทั่วประเทศ คุยงาน ส่งงาน และตรวจงานผ่าน LINE ได้ทั้งหมด ' +
          'ไม่ว่าจะอยู่ในสุรินทร์ จังหวัดใกล้เคียง หรือต่างจังหวัด'
      },
      {
        question: 'ใช้เวลาทำนานแค่ไหน?',
        answer: 'ขึ้นอยู่กับขอบเขตงาน จะแจ้งระยะเวลาพร้อมราคาให้ก่อนเริ่มงาน'
      },
      {
        question: 'เว็บเสร็จแล้ว อยากแก้ไขเพิ่มต้องทำอย่างไร?',
        answer: 'ทัก LINE มาได้เลย มีบริการแก้ไขและอัปเดตเว็บไซต์'
      }
    ]
  },
  contact: {
    status: 'เปิดรับงานอยู่',
    heading: 'พร้อมมีเว็บไซต์ของตัวเองหรือยัง?',
    description:
      'ทักมาเล่าไอเดียได้เลย ปรึกษาและประเมินราคาฟรี ไม่มีข้อผูกมัด',
    lineIdLabel: 'LINE ID',
    qrCaption: 'สแกนเพื่อแอดไลน์',
    emailLabel: 'หรืออีเมล'
  },
  footer: {
    tagline: 'รับทำเว็บไซต์ · ประจำอยู่ที่สุรินทร์ รับงานทั่วประเทศ'
  },
  schema: {
    areaServed: ['จังหวัดสุรินทร์', 'จังหวัดบุรีรัมย์', 'จังหวัดศรีสะเกษ'],
    country: 'ประเทศไทย',
    locality: 'สุรินทร์',
    region: 'สุรินทร์'
  }
}

export type Dictionary = typeof th

const en: Dictionary = {
  meta: {
    title: `Website Development in Surin & Across Thailand – from ${price} THB | KodGenix`,
    description:
      `Websites, web apps and back-office systems from ${price} THB, by a full stack developer based in Surin ` +
      `and working with clients across Thailand. Free consultation on LINE: ${LINE_ID}`,
    ogLocale: 'en_US',
    ogImageAlt: 'KodGenix – website development in Surin and across Thailand'
  },
  nav: {
    label: 'Main navigation',
    home: 'KodGenix home',
    links: [
      { href: '#services', label: 'Services' },
      { href: '#process', label: 'Process' },
      { href: '#projects', label: 'Work' },
      { href: '#faq', label: 'FAQ' }
    ],
    switchLabel: 'TH',
    switchAria: 'เปลี่ยนเป็นภาษาไทย',
    lineCta: 'Add on LINE'
  },
  cta: {
    line: 'Chat on LINE – free',
    quote: 'Get a free quote'
  },
  hero: {
    badge: 'Based in Surin · Working nationwide',
    titleBefore: 'Websites that get your business',
    titleHighlight: 'found',
    description:
      'Websites, back-office systems and apps for shops and businesses of every size. ' +
      'Easy to find on Google, easy to use on a phone, and easy to keep up to date.',
    priceLabel: 'From',
    priceUnit: 'THB',
    priceNote: 'free quote',
    secondaryCta: 'See the work',
    points: [
      'Talk directly to the person building it',
      'Works well on every phone',
      'Built so Google can find you'
    ],
    showcaseCaption: 'Real work: the ZQ Cargo website and parcel tracking system',
    showcaseAlt: 'The ZQ Cargo website, built by KodGenix'
  },
  industries: {
    eyebrow: 'Who it’s for',
    heading: 'Websites for every kind of local business',
    intro:
      'A few examples of businesses where a website helps customers find you and choose you.',
    items: [
      {
        icon: 'food',
        title: 'Restaurants & cafés',
        description:
          'Menu with photos, opening hours, a map, and one-tap buttons to call or order.'
      },
      {
        icon: 'stay',
        title: 'Homestays & hotels',
        description:
          'Room photos, rates, amenities, and a way for guests to book with you directly.'
      },
      {
        icon: 'shop',
        title: 'Shops & local products',
        description:
          'A catalogue for products like silk and handicrafts, with great photos and ordering via LINE.'
      },
      {
        icon: 'clinic',
        title: 'Clinics & services',
        description: 'Services, prices, customer reviews and online appointments.'
      },
      {
        icon: 'company',
        title: 'Companies',
        description:
          'A credible company website that helps you win new customers and partners.'
      },
      {
        icon: 'system',
        title: 'Businesses that need a system',
        description:
          'Back-office, stock, membership or parcel tracking – like the system built for ZQ Cargo.'
      }
    ]
  },
  services: {
    eyebrow: 'Services',
    heading: 'Website Development Services',
    intro: 'Everything from design and development through to launch.',
    items: [
      {
        icon: 'website',
        title: 'Business & shop websites',
        description:
          'Company profiles, shop websites and landing pages that are mobile-friendly, fast and ready for Google.'
      },
      {
        icon: 'webapp',
        title: 'Web apps & back-office systems',
        description:
          'Data management, membership, product and parcel tracking, or a system built around how you work.'
      },
      {
        icon: 'mobile',
        title: 'Mobile apps',
        description:
          'Apps connected to the same back-office as your website, so all your data lives in one place.'
      },
      {
        icon: 'care',
        title: 'Website updates & server care',
        description:
          'Fixes, updates, hosting migration, domain setup and server management on AWS or DigitalOcean.'
      }
    ],
    price: {
      label: 'Starting from',
      unit: 'THB',
      note: 'Final price depends on scope',
      points: ['Free quote, no obligation', 'Price and timeline agreed before work starts']
    },
    areaHeading: 'Working nationwide',
    area:
      'Based in Surin province. Briefing, delivery and reviews all happen over LINE, ' +
      'whether you are in Surin, Buriram, Sisaket, Bangkok or anywhere else in Thailand.'
  },
  process: {
    eyebrow: 'Process',
    heading: 'How it works',
    intro: 'Four simple steps, with LINE chat the whole way.',
    steps: [
      {
        title: 'Message on LINE',
        description:
          'Tell me about your business and the website you want. Examples you like are welcome.'
      },
      {
        title: 'Free quote',
        description:
          'You get the scope, price and timeline first. Work starts once we agree.'
      },
      {
        title: 'Design & build',
        description: 'See the work as it progresses and request changes before launch.'
      },
      {
        title: 'Go live',
        description:
          'The site goes online with your domain, ready to be found on Google.'
      }
    ]
  },
  projects: {
    eyebrow: 'Work',
    heading: 'Recent work',
    intro: 'Websites and systems in real use. Take a look.',
    imageAltPrefix: 'Website project',
    visit: 'Visit site'
  },
  tech: {
    eyebrow: 'Tools',
    heading: 'Technology',
    intro: 'Standard, secure tools used to build modern websites and systems that can grow with you.'
  },
  faq: {
    eyebrow: 'FAQ',
    heading: 'Frequently asked questions',
    items: [
      {
        question: 'How much does a website cost?',
        answer: `From ${price} THB. The final price depends on the number of pages and features. Send a message on LINE with the details for a free quote.`
      },
      {
        question: 'I already have a Facebook page. Do I still need a website?',
        answer:
          'A page reaches people who already follow you. A website helps new customers find you on Google, looks more credible, ' +
          'and is a space you own that does not depend on social media algorithms. The two work best together.'
      },
      {
        question: 'I don’t have a domain or hosting yet. Is that OK?',
        answer: 'Yes. You’ll get help registering a domain and everything needed to put the site online.'
      },
      {
        question: 'Where are you based, and where do you work?',
        answer:
          'Based in Surin province and working with clients across Thailand. Briefing, delivery and reviews ' +
          'all happen over LINE, wherever you are.'
      },
      {
        question: 'How long does it take?',
        answer: 'It depends on the scope. You’ll get the timeline together with the price before work starts.'
      },
      {
        question: 'What if I want changes after the site is finished?',
        answer: 'Just send a message on LINE. Website updates and changes are part of the services.'
      }
    ]
  },
  contact: {
    status: 'Open for new work',
    heading: 'Ready for a website of your own?',
    description:
      'Send your idea over. Consultation and quotes are free, with no obligation.',
    lineIdLabel: 'LINE ID',
    qrCaption: 'Scan to add on LINE',
    emailLabel: 'or email'
  },
  footer: {
    tagline: 'Website development · Based in Surin, working across Thailand'
  },
  schema: {
    areaServed: ['Surin Province', 'Buriram Province', 'Sisaket Province'],
    country: 'Thailand',
    locality: 'Surin',
    region: 'Surin'
  }
}

export const dictionaries: Record<Locale, Dictionary> = { th, en }
