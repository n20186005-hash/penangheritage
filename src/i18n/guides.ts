export const guideLabels = {
  ms: {
    visitLinks: { officialHours: 'Waktu rasmi', tourBooking: 'Tempah lawatan di laman rasmi' },
    ratingSource: 'Ulasan Google melalui Wanderlog', ratingChecked: 'Disemak pada', discover: 'Kenali tempat ini', category: 'Jenis tarikan', visitDuration: 'Tempoh lawatan cadangan', culture: 'Budaya setempat', experience: 'Pengalaman utama', seeRating: 'Lihat penilaian di Google Maps', reviewCount: (count: string) => `${count} ulasan`,
    home: 'Warisan George Town', index: 'Tempat menarik berdekatan', all: 'Lihat semua tempat berdekatan', region: 'Pulau Pinang, Malaysia',
    indexIntro: 'Pilih rumah kongsi, muzium, pasar atau ruang awam untuk disinggahi. Setiap panduan menyediakan laluan lawatan dan pautan peta tersendiri.',
    groups: ['Rumah kongsi dan tempat ibadat', 'Muzium dan bangunan bersejarah', 'Jalan, pasar dan taman'],
    about: (name: string) => `Tentang ${name}`, explore: 'Rancang lawatan', operatorSource: 'Rujukan pengurusan', heritageSource: 'Rujukan warisan', guideLink: 'Baca panduan',
    character: 'Sejarah, budaya dan pengalaman', history: 'Latar sejarah', architecture: 'Seni bina dan landskap', observation: 'Perincian untuk diperhatikan', gallery: 'Foto lokasi', navigate: 'Dapatkan arah',
    highlights: 'Tarikan utama', essentials: 'Maklumat asas', area: 'Lokasi', operator: 'Pengurusan', hours: 'Waktu lawatan', fee: 'Tiket dan bayaran', transport: 'Cara ke sana',
    route: 'Laluan lawatan', tips: 'Tip lawatan', photo: 'Sudut foto', stay: 'Tempat menginap', reviews: 'Ulasan pengunjung', readReviews: 'Baca ulasan di Google Maps', directions: 'Alamat dan peta', map: 'Buka di Google Maps',
    faq: 'Soalan lazim', source: 'Rujukan pelawat', photoSource: 'Sumber foto', related: 'Panduan tempat berdekatan', cookies: 'Tetapan kuki'
  },
  en: {
    visitLinks: { officialHours: 'Official visiting hours', tourBooking: 'Book on the official tour page' },
    ratingSource: 'Google reviews via Wanderlog', ratingChecked: 'Checked on', discover: 'Discover the attraction', category: 'Attraction type', visitDuration: 'Suggested visit duration', culture: 'Local culture', experience: 'What to experience', seeRating: 'See ratings on Google Maps', reviewCount: (count: string) => `${count} reviews`,
    home: 'George Town Heritage', index: 'Nearby attractions', all: 'Explore all nearby attractions', region: 'Penang, Malaysia',
    indexIntro: 'Choose a clan house, museum, market or public space to visit. Each guide includes a suggested route and a dedicated map link.',
    groups: ['Clan houses and places of worship', 'Museums and historic buildings', 'Streets, markets and gardens'],
    about: (name: string) => `About ${name}`, explore: 'Plan your visit', operatorSource: 'Management source', heritageSource: 'Heritage source', guideLink: 'Read the guide',
    character: 'History, culture and experiences', history: 'Historical background', architecture: 'Architecture and landscape', observation: 'Details to look for', gallery: 'Photos of the site', navigate: 'Get directions',
    highlights: 'What to look for', essentials: 'Visitor information', area: 'Location', operator: 'Management', hours: 'Visiting hours', fee: 'Tickets and fees', transport: 'Getting there',
    route: 'Suggested route', tips: 'Visiting tips', photo: 'Photo spots', stay: 'Where to stay', reviews: 'Visitor reviews', readReviews: 'Read reviews on Google Maps', directions: 'Address and map', map: 'Open in Google Maps',
    faq: 'Frequently asked questions', source: 'Visitor information source', photoSource: 'Photo source', related: 'More nearby attraction guides', cookies: 'Cookie settings'
  },
  zh: {
    visitLinks: { officialHours: '查看官方开放时间', tourBooking: '前往官网预约导览' },
    ratingSource: 'Google 评价数据，经 Wanderlog 查阅', ratingChecked: '查阅于', discover: '探索景点', category: '景点类型', visitDuration: '建议停留时间', culture: '地方文化', experience: '核心体验', seeRating: '在 Google 地图查看评分', reviewCount: (count: string) => `${count} 条评价`,
    home: '乔治市遗产指南', index: '周边景点', all: '查看全部周边景点', region: '马来西亚槟城',
    indexIntro: '从宗祠、博物馆、市场或公共空间选一站。每篇指南都提供建议游览路线和景点专属地图。',
    groups: ['宗祠与宗教建筑', '博物馆与历史建筑', '街区、市场与花园'],
    about: (name: string) => `关于${name}`, explore: '游览建议', operatorSource: '管理主体资料来源', heritageSource: '历史与文化资料来源', guideLink: '查看景点指南',
    character: '发现景点魅力', history: '历史背景', architecture: '建筑与景观', observation: '实地观察重点', gallery: '景点实景照片', navigate: '开始导航',
    highlights: '景区看点', essentials: '基础信息', area: '地点', operator: '管理主体', hours: '开放时间', fee: '门票价格', transport: '交通方式',
    route: '游览路线', tips: '游览须知', photo: '拍照机位', stay: '住宿建议', reviews: '游客评价', readReviews: '在 Google 地图查看游客评价', directions: '地址与地图', map: '在 Google 地图打开',
    faq: '常见问题', source: '访客资讯来源', photoSource: '照片来源', related: '更多周边景点指南', cookies: 'Cookie 设置'
  }
} as const;
