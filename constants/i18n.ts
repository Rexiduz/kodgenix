import { LINE_ID, PRICE_FROM_THB } from './site'

export type Locale = 'th' | 'en'

export const locales: Locale[] = ['th', 'en']

export const localePath: Record<Locale, string> = {
  th: '/',
  en: '/en'
}

export const languages: Record<Locale, { short: string; name: string }> = {
  th: { short: 'TH', name: 'ภาษาไทย' },
  en: { short: 'EN', name: 'English' }
}

export type BenefitIcon = 'search' | 'mobile' | 'speed' | 'chat' | 'person'
export type ServiceIcon = 'website' | 'webapp' | 'mobile' | 'care'
export type IndustryIcon = 'food' | 'stay' | 'shop' | 'clinic' | 'company' | 'system'

const price = PRICE_FROM_THB.toLocaleString('en-US')

/*
 * Copy rules from the landing-page-design skill: no hyphens or dashes inside
 * visible text, sentence case for headings and buttons, no invented facts.
 * Surin stays in the meta tags, JSON-LD and a few natural mentions; the rest
 * of the copy offers work anywhere in the country.
 */
const th = {
  meta: {
    title: `รับทำเว็บไซต์ สุรินทร์ และทั่วประเทศ เริ่มต้น ${price} บาท | KodGenix`,
    description:
      `รับทำเว็บไซต์ เว็บแอป และระบบหลังบ้าน ราคาเริ่มต้น ${price} บาท โดยนักพัฒนา Full Stack ประจำจังหวัดสุรินทร์ ` +
      `รับงานทั่วประเทศ ปรึกษาและประเมินราคาฟรีทาง LINE: ${LINE_ID}`,
    ogLocale: 'th_TH',
    ogImageAlt: 'KodGenix รับทำเว็บไซต์ สุรินทร์ และทั่วประเทศ'
  },
  skipLink: 'ข้ามไปยังเนื้อหา',
  nav: {
    label: 'เมนูหลัก',
    home: 'KodGenix หน้าแรก',
    links: [
      { id: 'benefits', label: 'จุดเด่น' },
      { id: 'services', label: 'บริการและราคา' },
      { id: 'process', label: 'ขั้นตอน' },
      { id: 'projects', label: 'ผลงาน' },
      { id: 'faq', label: 'คำถาม' }
    ],
    languageLabel: 'เลือกภาษา',
    menuOpen: 'เปิดเมนู',
    menuClose: 'ปิดเมนู',
    cta: 'ขอราคา'
  },
  cta: {
    primary: 'ขอประเมินราคาฟรีทาง LINE',
    reassurance: 'ไม่มีข้อผูกมัด คุยก่อนแล้วค่อยตัดสินใจ'
  },
  hero: {
    eyebrow: 'ประจำอยู่ที่สุรินทร์ · รับงานทั่วประเทศ',
    // Each entry is one line of the H1, broken where the thought breaks.
    titleLines: ['รับทำเว็บไซต์ให้ธุรกิจ', 'ที่ลูกค้าค้นหาแล้วเจอ'],
    subtitle:
      'เว็บไซต์สำหรับร้านอาหาร ที่พัก ร้านค้า คลินิก และบริษัท เปิดบนมือถือได้ลื่น โหลดเร็ว ' +
      `และวางโครงสร้างให้ Google เข้าใจว่าคุณทำอะไร ราคาเริ่มต้น ${price} บาท`,
    proofLabel: 'ผลงานที่ผ่านมา',
    // Small badges floating around the showcase on wide screens
    chips: [
      { icon: 'search' as BenefitIcon, label: 'ค้นเจอบน Google' },
      { icon: 'speed' as BenefitIcon, label: 'เปิดเร็วบนมือถือ' },
      { icon: 'chat' as BenefitIcon, label: 'ทักผ่าน LINE ได้ทันที' }
    ],
    showcaseCaption: 'ผลงานจริง: เว็บไซต์และระบบติดตามพัสดุ ZQ Cargo',
    showcaseAlt: 'หน้าเว็บไซต์ ZQ Cargo ผลงานรับทำเว็บไซต์ของ KodGenix'
  },
  problem: {
    eyebrow: 'ทำไมต้องมีเว็บไซต์',
    heading: ['ลูกค้ากำลังค้นหาสิ่งที่คุณขาย', 'แต่ยังไม่เจอคุณ'],
    items: [
      {
        title: 'ค้นใน Google แล้วไม่เจอร้านคุณ',
        description: 'ลูกค้าพิมพ์หาบริการแบบที่คุณมี แต่ผลการค้นหามีแค่ร้านอื่น'
      },
      {
        title: 'ข้อมูลกระจายอยู่ในโพสต์เก่า',
        description:
          'ราคา เวลาเปิดปิด และแผนที่ ซ่อนอยู่ในเพจ ลูกค้าต้องเลื่อนหาเองหรือทักมาถามซ้ำ'
      },
      {
        title: 'เว็บเดิมใช้บนมือถือยาก',
        description: 'ตัวหนังสือเล็ก ปุ่มกดยาก โหลดช้า ลูกค้าปิดไปก่อนได้ติดต่อ'
      }
    ],
    solutionTitle: 'เว็บไซต์ที่ลูกค้าหาเจอ และตัดสินใจได้ในหน้าเดียว',
    solution:
      'รวมบริการ ราคา รูปผลงาน แผนที่ และปุ่ม LINE ไว้ในที่เดียว ใช้ง่ายบนมือถือ ' +
      'และบอก Google ชัดเจนว่าคุณทำอะไร อยู่ที่ไหน'
  },
  benefits: {
    eyebrow: 'สิ่งที่คุณได้',
    heading: 'เว็บไซต์ที่ช่วยหาลูกค้าให้คุณทุกวัน',
    items: [
      {
        icon: 'search' as BenefitIcon,
        title: 'ลูกค้าค้นเจอบน Google',
        description:
          'ตั้งชื่อหน้า คำอธิบาย และข้อมูลธุรกิจในรูปแบบที่ Google อ่านเข้าใจ ตั้งแต่วันแรกที่เปิดเว็บ'
      },
      {
        icon: 'mobile' as BenefitIcon,
        title: 'ใช้ง่ายบนมือถือทุกหน้า',
        description: 'ออกแบบจากจอมือถือก่อน ตัวหนังสืออ่านง่าย ปุ่มใหญ่พอให้กดด้วยนิ้วเดียว'
      },
      {
        icon: 'speed' as BenefitIcon,
        title: 'เปิดเร็วแม้ใช้เน็ตมือถือ',
        description: 'หน้าเว็บเบา ไม่มีสคริปต์ที่ไม่จำเป็น ลูกค้าเห็นข้อมูลก่อนจะเปลี่ยนใจ'
      },
      {
        icon: 'chat' as BenefitIcon,
        title: 'ทักหาคุณได้ในคลิกเดียว',
        description: 'ปุ่ม LINE โทร และแผนที่ อยู่ในจุดที่เห็นทันที ลูกค้าไม่ต้องเลื่อนหา'
      },
      {
        icon: 'person' as BenefitIcon,
        title: 'คุยกับคนทำโดยตรง',
        description: 'ไม่มีคนกลาง ถามหรือขอแก้อะไรก็ได้คำตอบจากคนที่เขียนเว็บให้คุณเอง'
      }
    ]
  },
  tagline: {
    // "|" marks where a line may wrap on narrow screens; Thai has no spaces to break at.
    lines: ['เว็บไซต์ที่ดี|ไม่ได้มีไว้แค่สวย', 'แต่ทำให้ลูกค้า|ตัดสินใจทักหาคุณ']
  },
  services: {
    eyebrow: 'บริการและราคา',
    heading: 'บริการรับทำเว็บไซต์',
    intro: 'ดูแลครบตั้งแต่ออกแบบ พัฒนา จนนำขึ้นออนไลน์พร้อมใช้งาน',
    items: [
      {
        icon: 'website' as ServiceIcon,
        title: 'เว็บไซต์ธุรกิจและร้านค้า',
        description:
          'เว็บไซต์แนะนำร้าน บริษัท หรือแลนดิ้งเพจ ใช้ง่ายบนมือถือ โหลดเร็ว และพร้อมให้ลูกค้าค้นเจอใน Google'
      },
      {
        icon: 'webapp' as ServiceIcon,
        title: 'เว็บแอปและระบบหลังบ้าน',
        description:
          'ระบบจัดการข้อมูล ระบบสมาชิก ระบบติดตามสินค้าและพัสดุ หรือระบบที่ออกแบบตามการทำงานของคุณ'
      },
      {
        icon: 'mobile' as ServiceIcon,
        title: 'แอปพลิเคชันมือถือ',
        description: 'แอปที่เชื่อมกับระบบหลังบ้านชุดเดียวกับเว็บไซต์ จัดการข้อมูลได้จากที่เดียว'
      },
      {
        icon: 'care' as ServiceIcon,
        title: 'ปรับปรุงเว็บเดิมและดูแลเซิร์ฟเวอร์',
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
    industriesHeading: 'เหมาะกับธุรกิจแบบไหน',
    industries: [
      { icon: 'food' as IndustryIcon, label: 'ร้านอาหารและคาเฟ่' },
      { icon: 'stay' as IndustryIcon, label: 'โฮมสเตย์และที่พัก' },
      { icon: 'shop' as IndustryIcon, label: 'ร้านค้าและสินค้า OTOP' },
      { icon: 'clinic' as IndustryIcon, label: 'คลินิกและร้านบริการ' },
      { icon: 'company' as IndustryIcon, label: 'บริษัทและห้างร้าน' },
      { icon: 'system' as IndustryIcon, label: 'ธุรกิจที่ต้องการระบบหลังบ้าน' }
    ],
    areaHeading: 'รับงานทั่วประเทศ',
    area:
      'ประจำอยู่ที่จังหวัดสุรินทร์ คุยงาน ส่งงาน และตรวจงานผ่าน LINE ได้ทุกที่ ' +
      'ไม่ว่าคุณจะอยู่สุรินทร์ บุรีรัมย์ ศรีสะเกษ กรุงเทพฯ หรือจังหวัดไหนก็ตาม'
  },
  process: {
    eyebrow: 'ขั้นตอน',
    heading: 'มีเว็บไซต์ของตัวเองใน 3 ขั้นตอน',
    intro: 'คุยกันผ่าน LINE ได้ตลอดทาง ไม่ต้องนัดเจอ',
    steps: [
      {
        title: 'ทัก LINE เล่าสิ่งที่อยากได้',
        description:
          'บอกว่าธุรกิจคุณทำอะไร อยากได้เว็บแบบไหน มีเว็บตัวอย่างที่ชอบก็ส่งมาได้ ' +
          'แล้วรับขอบเขตงาน ราคา และระยะเวลาก่อนตัดสินใจ'
      },
      {
        title: 'ออกแบบและพัฒนา',
        description: 'เห็นงานระหว่างทำ และขอปรับแก้ได้ก่อนเปิดใช้งานจริง'
      },
      {
        title: 'เปิดใช้งานจริง',
        description: 'นำเว็บขึ้นออนไลน์ ตั้งค่าโดเมน และพร้อมให้ลูกค้าค้นเจอใน Google'
      }
    ]
  },
  projects: {
    eyebrow: 'ผลงาน',
    heading: 'ผลงานที่ผ่านมา',
    intro: 'เว็บไซต์และเว็บแอปที่เปิดใช้งานอยู่ กดเข้าไปลองใช้ได้เลย',
    imageAltPrefix: 'ผลงานรับทำเว็บไซต์',
    visit: 'เปิดเว็บไซต์',
    toolsHeading: 'เครื่องมือที่ใช้สร้าง'
  },
  faq: {
    eyebrow: 'คำถาม',
    heading: 'คำถามที่พบบ่อย',
    intro: 'ไม่เจอคำตอบที่หา ทัก LINE มาถามได้เลย',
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
        question: 'ต้องเตรียมอะไรบ้างก่อนเริ่ม?',
        answer:
          'แค่รู้ว่าอยากให้ลูกค้าเห็นอะไร ส่วนข้อมูลร้าน รูปภาพ และโลโก้ ส่งมาทาง LINE ได้ ยังไม่ครบก็ค่อย ๆ เพิ่มระหว่างทำได้'
      },
      {
        question: 'ทำเว็บสองภาษาได้ไหม?',
        answer: 'ได้ ทำได้ทั้งภาษาไทยและภาษาอังกฤษ แบบเดียวกับเว็บไซต์นี้'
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
    heading: ['พร้อมให้ลูกค้า', 'หาคุณเจอแล้วหรือยัง?'],
    description: 'ทักมาเล่าว่าธุรกิจคุณทำอะไร แล้วรับราคาและระยะเวลาก่อนตัดสินใจ',
    assurances: [
      { title: 'ประเมินราคาฟรี', description: 'ไม่มีข้อผูกมัด คุยแล้วไม่ทำต่อก็ได้' },
      { title: 'รู้ราคาก่อนเริ่มงาน', description: 'สรุปขอบเขต ราคา และระยะเวลาให้ก่อนเสมอ' },
      { title: 'เห็นงานก่อนเปิดจริง', description: 'ขอปรับแก้ได้ระหว่างทำ ก่อนเว็บขึ้นออนไลน์' }
    ],
    lineIdLabel: 'LINE ID',
    qrCaption: 'สแกนเพื่อแอดไลน์',
    emailLabel: 'หรืออีเมล'
  },
  notFound: {
    eyebrow: 'ข้อผิดพลาด 404',
    heading: 'ไม่พบหน้าที่คุณกำลังหา',
    description: 'ลิงก์อาจพิมพ์ผิด หรือหน้านี้ถูกย้ายไปแล้ว ลองกลับไปเริ่มที่หน้าแรก',
    back: 'กลับหน้าแรก'
  },
  footer: {
    tagline: 'รับทำเว็บไซต์ · ประจำอยู่ที่สุรินทร์ รับงานทั่วประเทศ',
    menuHeading: 'เมนู',
    contactHeading: 'ติดต่อ'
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
    title: `Website Development in Surin & Across Thailand, from ${price} THB | KodGenix`,
    description:
      `Websites, web apps and back office systems from ${price} THB, by a full stack developer based in Surin ` +
      `and working with clients across Thailand. Free consultation on LINE: ${LINE_ID}`,
    ogLocale: 'en_US',
    ogImageAlt: 'KodGenix website development in Surin and across Thailand'
  },
  skipLink: 'Skip to content',
  nav: {
    label: 'Main navigation',
    home: 'KodGenix home',
    links: [
      { id: 'benefits', label: 'Benefits' },
      { id: 'services', label: 'Services' },
      { id: 'process', label: 'Process' },
      { id: 'projects', label: 'Work' },
      { id: 'faq', label: 'FAQ' }
    ],
    languageLabel: 'Choose language',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    cta: 'Get a quote'
  },
  cta: {
    primary: 'Get a free quote on LINE',
    reassurance: 'No obligation. Talk first, decide later.'
  },
  hero: {
    eyebrow: 'Based in Surin · Working nationwide',
    titleLines: ['A website that gets', 'your business found'],
    subtitle:
      'Websites for restaurants, homestays, shops, clinics and companies. Smooth on a phone, quick to load, ' +
      `and structured so Google understands what you do. From ${price} THB.`,
    proofLabel: 'Recent work',
    chips: [
      { icon: 'search', label: 'Found on Google' },
      { icon: 'speed', label: 'Fast on mobile' },
      { icon: 'chat', label: 'One tap to LINE' }
    ],
    showcaseCaption: 'Real work: the ZQ Cargo website and parcel tracking system',
    showcaseAlt: 'The ZQ Cargo website, built by KodGenix'
  },
  problem: {
    eyebrow: 'Why a website',
    heading: ['Customers are searching for what you sell,', 'but not finding you'],
    items: [
      {
        title: 'Google shows everyone but you',
        description: 'People search for the service you offer, and the results list other businesses.'
      },
      {
        title: 'Your details are buried in old posts',
        description:
          'Prices, opening hours and the map sit somewhere on your page, so customers scroll or ask again.'
      },
      {
        title: 'Your old site is hard to use on a phone',
        description: 'Tiny text, fiddly buttons and slow loading. Visitors leave before they get in touch.'
      }
    ],
    solutionTitle: 'One page where customers find you and decide',
    solution:
      'Services, prices, photos, the map and a LINE button in one place. Easy on a phone, ' +
      'and clear to Google about what you do and where you are.'
  },
  benefits: {
    eyebrow: 'What you get',
    heading: 'A website that brings in customers every day',
    items: [
      {
        icon: 'search',
        title: 'Found on Google',
        description:
          'Page titles, descriptions and business details written in a form Google understands, from the day you launch.'
      },
      {
        icon: 'mobile',
        title: 'Easy on every phone',
        description: 'Designed for phones first, with readable text and buttons big enough for one thumb.'
      },
      {
        icon: 'speed',
        title: 'Quick on mobile data',
        description: 'Light pages with no unnecessary scripts, so customers see your details before they lose interest.'
      },
      {
        icon: 'chat',
        title: 'One tap to reach you',
        description: 'LINE, phone and map buttons sit where people see them first. Nobody has to hunt for them.'
      },
      {
        icon: 'person',
        title: 'Talk to the person building it',
        description: 'No middleman. Questions and changes go straight to the developer who writes your site.'
      }
    ]
  },
  tagline: {
    lines: ['A good website does more than look nice.', 'It gets the right customers to message you.']
  },
  services: {
    eyebrow: 'Services and pricing',
    heading: 'Website development services',
    intro: 'Everything from design and development through to launch.',
    items: [
      {
        icon: 'website',
        title: 'Business and shop websites',
        description:
          'Company profiles, shop websites and landing pages that work well on phones, load fast and are ready for Google.'
      },
      {
        icon: 'webapp',
        title: 'Web apps and back office systems',
        description:
          'Data management, membership, product and parcel tracking, or a system built around how you work.'
      },
      {
        icon: 'mobile',
        title: 'Mobile apps',
        description:
          'Apps connected to the same back office as your website, so all your data lives in one place.'
      },
      {
        icon: 'care',
        title: 'Website updates and server care',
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
    industriesHeading: 'Who it suits',
    industries: [
      { icon: 'food', label: 'Restaurants and cafés' },
      { icon: 'stay', label: 'Homestays and hotels' },
      { icon: 'shop', label: 'Shops and local products' },
      { icon: 'clinic', label: 'Clinics and services' },
      { icon: 'company', label: 'Companies' },
      { icon: 'system', label: 'Businesses that need a system' }
    ],
    areaHeading: 'Working nationwide',
    area:
      'Based in Surin province. Briefing, delivery and reviews all happen over LINE, ' +
      'whether you are in Surin, Buriram, Sisaket, Bangkok or anywhere else in Thailand.'
  },
  process: {
    eyebrow: 'Process',
    heading: 'Your website in 3 steps',
    intro: 'Everything happens over LINE. No meetings needed.',
    steps: [
      {
        title: 'Tell me what you need on LINE',
        description:
          'Describe your business and the website you want, with examples if you have them. ' +
          'You get the scope, price and timeline before you decide.'
      },
      {
        title: 'Design and build',
        description: 'See the work as it progresses and ask for changes before launch.'
      },
      {
        title: 'Go live',
        description: 'The site goes online with your domain, ready to be found on Google.'
      }
    ]
  },
  projects: {
    eyebrow: 'Work',
    heading: 'Recent work',
    intro: 'Websites and web apps that are live today. Open one and try it.',
    imageAltPrefix: 'Website project',
    visit: 'Open site',
    toolsHeading: 'Built with'
  },
  faq: {
    eyebrow: 'FAQ',
    heading: 'Frequently asked questions',
    intro: 'Can’t find your answer? Ask on LINE.',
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
        question: 'What do I need to prepare?',
        answer:
          'Just an idea of what customers should see. Business details, photos and your logo can be sent over LINE, and anything missing can be added as we go.'
      },
      {
        question: 'Can the website be in two languages?',
        answer: 'Yes. Thai and English, just like this website.'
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
    heading: ['Ready for customers', 'to find you?'],
    description: 'Tell me what your business does, and get a price and timeline before you decide.',
    assurances: [
      { title: 'Free quote', description: 'No obligation. You can stop after the first chat.' },
      { title: 'Price before work starts', description: 'Scope, price and timeline are always agreed first.' },
      { title: 'See it before launch', description: 'Ask for changes while it is built, before the site goes live.' }
    ],
    lineIdLabel: 'LINE ID',
    qrCaption: 'Scan to add on LINE',
    emailLabel: 'or email'
  },
  notFound: {
    eyebrow: 'Error 404',
    heading: 'This page could not be found',
    description: 'The link may be mistyped, or the page has moved. Start again from the home page.',
    back: 'Back to the home page'
  },
  footer: {
    tagline: 'Website development · Based in Surin, working across Thailand',
    menuHeading: 'Menu',
    contactHeading: 'Contact'
  },
  schema: {
    areaServed: ['Surin Province', 'Buriram Province', 'Sisaket Province'],
    country: 'Thailand',
    locality: 'Surin',
    region: 'Surin'
  }
}

export const dictionaries: Record<Locale, Dictionary> = { th, en }

/** Home page path plus a section anchor, so links also work from the 404 page. */
export function sectionHref(locale: Locale, id: string) {
  return `${localePath[locale]}#${id}`
}
