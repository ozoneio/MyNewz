export type LanguageCode = 'zh' | 'en' | 'ms' | 'ta';

export const LANGUAGE_OPTIONS: { code: LanguageCode; label: string; nativeLabel: string }[] = [
  { code: 'zh', label: 'Chinese', nativeLabel: '简体中文' },
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'ms', label: 'Malay', nativeLabel: 'Bahasa Melayu' },
  { code: 'ta', label: 'Tamil', nativeLabel: 'தமிழ்' },
];

export interface TranslationDict {
  appName: string;
  appTagline: string;
  tabs: {
    feed: string;
    sources: string;
    saved: string;
    settings: string;
  };
  editions: {
    all: string;
    zh: string;
    en: string;
    ms: string;
  };
  categories: {
    all: string;
    local: string;
    world: string;
    business: string;
    tech: string;
    sports: string;
    entertainment: string;
    opinion: string;
  };
  feed: {
    allSources: string;
    searchPlaceholder: string;
    trending: string;
    articlesCount: string;
    updatedJustNow: string;
    pullToRefresh: string;
    noResultsTitle: string;
    noResultsBody: string;
    clearFilters: string;
    offlineBanner: string;
    cachedNotice: string;
    offlineSourcesBanner: string;
    loadingNews: string;
    liveAlert: string;
    viewAll: string;
    prevPage: string;
    nextPage: string;
    pageOf: string;
  };
  sources: {
    title: string;
    subtitle: string;
    liveApi: string;
    rssFeed: string;
    enabled: string;
    disabled: string;
    articlesLoaded: string;
    fetchError: string;
    offlineCount: string;
    onlineCount: string;
    tapToBrowse: string;
    descriptions: {
      sinchew: string;
      enanyang: string;
      guangming: string;
      orientaldaily: string;
      chinapress: string;
      seehua: string;
      malaymail: string;
      nst: string;
      theedge: string;
      thesun: string;
      thestar: string;
      bharian: string;
      hmetro: string;
      sinarharian: string;
    };
  };
  saved: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyBody: string;
    searchPlaceholder: string;
  };
  reader: {
    back: string;
    fontSize: string;
    bookmark: string;
    saved: string;
    share: string;
    openOriginal: string;
    readInApp: string;
    articleMode: string;
    webMode: string;
    webModeUnavailableOnWeb: string;
    selectArticleTitle: string;
    selectArticleBody: string;
    views: string;
    listenAudio: string;
    noSummaryFallback: string;
  };
  settings: {
    title: string;
    language: string;
    languageDesc: string;
    appearance: string;
    appearanceSystem: string;
    appearanceLight: string;
    appearanceDark: string;
    readerTypography: string;
    fontSample: string;
    fontSizes: {
      sm: string;
      md: string;
      lg: string;
      xl: string;
    };
    dataStorage: string;
    clearCache: string;
    cacheCleared: string;
    feedHealth: string;
    sourcesOnline: string;
    about: string;
    aboutDesc: string;
    version: string;
  };
  time: {
    justNow: string;
    minutesAgo: string;
    hoursAgo: string;
    daysAgo: string;
  };
  onboarding: {
    title: string;
    subtitle: string;
    continueBtn: string;
    sourcesHint: {
      zh: string;
      en: string;
      ms: string;
      ta: string;
    };
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  zh: {
    appName: 'MyNewz 大马新闻汇',
    appTagline: '马来西亚 14 大中英巫主流报章实时聚合',
    tabs: {
      feed: '头条',
      sources: '报馆',
      saved: '收藏',
      settings: '设置',
    },
    editions: {
      all: '全部语种',
      zh: '中文',
      en: 'English',
      ms: 'Bahasa Melayu',
    },
    categories: {
      all: '全部',
      local: '国内',
      world: '国际',
      business: '财经',
      tech: '科技',
      sports: '体育',
      entertainment: '娱乐',
      opinion: '言论',
    },
    feed: {
      allSources: '全部来源',
      searchPlaceholder: '搜索新闻标题、关键词…',
      trending: '热搜',
      articlesCount: '{n} 篇报道',
      updatedJustNow: '刚刚更新',
      pullToRefresh: '下拉刷新',
      noResultsTitle: '暂无符合条件的新闻',
      noResultsBody: '请尝试更换关键词、分类或开启更多新闻来源。',
      clearFilters: '重置筛选',
      offlineBanner: '部分来源暂未连线。',
      cachedNotice: '正在显示缓存新闻，正在同步最新资讯…',
      offlineSourcesBanner: '暂未连线 ({n})：{names} · 点击查看',
      loadingNews: '正在聚合马来西亚最新资讯…',
      liveAlert: '直播',
      viewAll: '查看全部',
      prevPage: '上一页',
      nextPage: '下一页',
      pageOf: '第 {page} / {total} 页',
    },
    sources: {
      title: '新闻来源',
      subtitle: '管理与浏览已整合的 14 家马来西亚中、英、巫主流媒体',
      liveApi: '直连 API',
      rssFeed: 'RSS 聚合',
      enabled: '已启用',
      disabled: '已停用',
      articlesLoaded: '{n} 篇',
      fetchError: '未连接',
      offlineCount: '{n} 个未连接',
      onlineCount: '{ok}/{total} 在线',
      tapToBrowse: '点击查看该报新闻',
      descriptions: {
        sinchew: '星洲日报 — 马来西亚发行量领先的全国性华文报章',
        enanyang: '南洋商报 — 聚焦大马政经、商业与产业深度报道',
        guangming: '光明日报 — 覆盖北马与全国的即时民生及社会新闻',
        orientaldaily: '东方日报 — 马来西亚实时新闻、时评与多媒体资讯',
        chinapress: '中国报 — 全天候突发快讯、社会脉动与地方新闻',
        seehua: '诗华日报 — 东马砂拉越与沙巴极具影响力的华文媒体',
        malaymail: 'Malay Mail — 马来西亚独立英文主流新闻媒体',
        nst: 'New Straits Times — 马来西亚历史最悠久的全国性英文报章',
        theedge: 'The Edge Malaysia — 大马权威商业、金融与资本市场周报',
        thesun: 'theSun — 马来西亚广受欢迎的免费都会英文日报',
        thestar: 'The Star — 马来西亚最具影响力的英文新闻网站',
        bharian: 'Berita Harian — 马来西亚领先的马来文全国主流日报',
        hmetro: 'Harian Metro — 聚焦大马民生、社会与时事的马来文报章',
        sinarharian: 'Sinar Harian — 备受马来社群关注的独立马来文新闻媒体',
      },
    },
    saved: {
      title: '我的收藏',
      subtitle: '已保存的新闻文章可随时离线浏览摘要',
      emptyTitle: '还没有收藏任何新闻',
      emptyBody: '在阅读新闻时点击书签图标，即可将报道保存到这里。',
      searchPlaceholder: '搜索已收藏的新闻…',
    },
    reader: {
      back: '返回',
      fontSize: '字号',
      bookmark: '收藏',
      saved: '已收藏',
      share: '分享',
      openOriginal: '浏览器打开',
      readInApp: '应用内阅读',
      articleMode: '排版模式',
      webMode: '原文网页',
      webModeUnavailableOnWeb: '网页版请点击右上角在浏览器中打开原文。',
      selectArticleTitle: '选择一篇新闻开始阅读',
      selectArticleBody: '从左侧列表中点击任意报道，即可在此处展开清爽的阅读视图。',
      views: '阅读',
      listenAudio: '语音播报',
      noSummaryFallback: '点击下方“原文网页”或“浏览器打开”查看完整报道内容。',
    },
    settings: {
      title: '设置',
      language: '界面语言',
      languageDesc: '支持中文、English、Bahasa Melayu 与 தமிழ் 自由切换',
      appearance: '外观主题',
      appearanceSystem: '跟随系统',
      appearanceLight: '浅色纸感',
      appearanceDark: '深色护眼',
      readerTypography: '阅读字体大小',
      fontSample: '马来西亚多元文化与即时新闻聚合，带来专注清爽的阅读体验。',
      fontSizes: {
        sm: '小',
        md: '标准',
        lg: '大',
        xl: '特大',
      },
      dataStorage: '数据与缓存',
      clearCache: '清除本地新闻缓存',
      cacheCleared: '缓存已清除',
      feedHealth: '来源状态',
      sourcesOnline: '{ok}/{total} 个来源在线',
      about: '关于 MyNewz',
      aboutDesc: '本应用整合马来西亚 14 家中文、英文与马来文主流新闻媒体的公开资讯，仅作个人阅读聚合之用，版权归各报馆所有。',
      version: '版本 1.0.0',
    },
    time: {
      justNow: '刚刚',
      minutesAgo: '{n} 分钟前',
      hoursAgo: '{n} 小时前',
      daysAgo: '{n} 天前',
    },
    onboarding: {
      title: '选择你的阅读语言',
      subtitle: '我们将为你预设对应的马来西亚新闻来源，之后也可随时在报馆页调整。',
      continueBtn: '开始阅读',
      sourcesHint: {
        zh: '6 家中文报章',
        en: '5 家英文报章',
        ms: '3 家马来文报章',
        ta: '5 家英文报章',
      },
    },
  },
  en: {
    appName: 'MyNewz',
    appTagline: '14 Malaysian News Outlets in One Calm Reader',
    tabs: {
      feed: 'Headlines',
      sources: 'Sources',
      saved: 'Saved',
      settings: 'Settings',
    },
    editions: {
      all: 'All Languages',
      zh: '中文',
      en: 'English',
      ms: 'Bahasa Melayu',
    },
    categories: {
      all: 'All',
      local: 'Malaysia',
      world: 'World',
      business: 'Business',
      tech: 'Tech',
      sports: 'Sports',
      entertainment: 'Lifestyle',
      opinion: 'Opinion',
    },
    feed: {
      allSources: 'All Sources',
      searchPlaceholder: 'Search headlines, keywords…',
      trending: 'Trending',
      articlesCount: '{n} stories',
      updatedJustNow: 'Updated just now',
      pullToRefresh: 'Pull to refresh',
      noResultsTitle: 'No matching stories',
      noResultsBody: 'Try clearing your search, switching categories, or enabling more sources.',
      clearFilters: 'Reset Filters',
      offlineBanner: 'Some feeds are currently unreachable.',
      cachedNotice: 'Showing cached stories while syncing latest news…',
      offlineSourcesBanner: 'Offline ({n}): {names} · Tap to inspect',
      loadingNews: 'Aggregating latest Malaysian news…',
      liveAlert: 'LIVE',
      viewAll: 'View All',
      prevPage: 'Prev',
      nextPage: 'Next',
      pageOf: 'Page {page} of {total}',
    },
    sources: {
      title: 'News Sources',
      subtitle: 'Manage and explore 14 Malaysian Chinese, English & Malay news outlets',
      liveApi: 'Direct API',
      rssFeed: 'RSS Feed',
      enabled: 'Enabled',
      disabled: 'Disabled',
      articlesLoaded: '{n} stories',
      fetchError: 'Offline',
      offlineCount: '{n} offline',
      onlineCount: '{ok}/{total} online',
      tapToBrowse: 'Tap to filter feed',
      descriptions: {
        sinchew: 'Sin Chew Daily — Leading national Malaysian Chinese-language daily',
        enanyang: 'Nanyang Siang Pau — Business, finance, markets & national affairs',
        guangming: 'Guang Ming Daily — Northern Malaysia & nationwide community news',
        orientaldaily: 'Oriental Daily News — Breaking news, commentary & multimedia',
        chinapress: 'China Press — 24/7 breaking local & regional updates',
        seehua: 'See Hua Daily News — Premier East Malaysia (Sarawak & Sabah) news',
        malaymail: 'Malay Mail — Independent Malaysian English news & current affairs',
        nst: 'New Straits Times — Malaysia’s oldest English-language national daily',
        theedge: 'The Edge Malaysia — Leading business, markets & corporate news',
        thesun: 'theSun — Popular Malaysian urban English daily newspaper',
        thestar: 'The Star — Widely read Malaysian English-language news portal',
        bharian: 'Berita Harian — Leading Bahasa Melayu national daily newspaper',
        hmetro: 'Harian Metro — Popular Bahasa Melayu daily covering local & metro news',
        sinarharian: 'Sinar Harian — Independent Bahasa Melayu daily news & commentary',
      },
    },
    saved: {
      title: 'Saved Stories',
      subtitle: 'Your bookmarked articles are stored locally on this device',
      emptyTitle: 'No saved stories yet',
      emptyBody: 'Tap the bookmark icon on any article to save it here for quick access.',
      searchPlaceholder: 'Search saved stories…',
    },
    reader: {
      back: 'Back',
      fontSize: 'Text Size',
      bookmark: 'Save',
      saved: 'Saved',
      share: 'Share',
      openOriginal: 'Open in Browser',
      readInApp: 'Read in App',
      articleMode: 'Reader View',
      webMode: 'Original Web',
      webModeUnavailableOnWeb: 'Use "Open in Browser" above to view the full external article.',
      selectArticleTitle: 'Select a story to read',
      selectArticleBody: 'Choose any headline from the list on the left to open it in the reader pane.',
      views: 'views',
      listenAudio: 'Audio',
      noSummaryFallback: 'Open "Original Web" or "Open in Browser" to read the full story.',
    },
    settings: {
      title: 'Settings',
      language: 'Interface Language',
      languageDesc: 'Switch between 中文, English, Bahasa Melayu, and தமிழ்',
      appearance: 'Appearance',
      appearanceSystem: 'System',
      appearanceLight: 'Light Paper',
      appearanceDark: 'Dark Ink',
      readerTypography: 'Reader Font Size',
      fontSample: 'Clean, focused editorial typography designed for effortless daily reading.',
      fontSizes: {
        sm: 'S',
        md: 'M',
        lg: 'L',
        xl: 'XL',
      },
      dataStorage: 'Data & Cache',
      clearCache: 'Clear Cached Articles',
      cacheCleared: 'Cache cleared',
      feedHealth: 'Feed Health',
      sourcesOnline: '{ok}/{total} sources online',
      about: 'About MyNewz',
      aboutDesc: 'Consolidates public news feeds from 14 Malaysian Chinese, English, and Bahasa Melayu outlets. All trademarks and articles belong to their respective publishers.',
      version: 'Version 1.0.0',
    },
    time: {
      justNow: 'Just now',
      minutesAgo: '{n}m ago',
      hoursAgo: '{n}h ago',
      daysAgo: '{n}d ago',
    },
    onboarding: {
      title: 'Choose Your Language',
      subtitle: 'We’ll pre-select matching Malaysian news sources for you. You can enable more anytime in Sources.',
      continueBtn: 'Continue',
      sourcesHint: {
        zh: '6 Chinese outlets',
        en: '5 English outlets',
        ms: '3 Malay outlets',
        ta: '5 English outlets',
      },
    },
  },
  ms: {
    appName: 'MyNewz',
    appTagline: '14 Sumber Berita Malaysia dalam Satu Aplikasi',
    tabs: {
      feed: 'Utama',
      sources: 'Sumber',
      saved: 'Disimpan',
      settings: 'Tetapan',
    },
    editions: {
      all: 'Semua Bahasa',
      zh: '中文',
      en: 'English',
      ms: 'Bahasa Melayu',
    },
    categories: {
      all: 'Semua',
      local: 'Tempatan',
      world: 'Dunia',
      business: 'Bisnes',
      tech: 'Teknologi',
      sports: 'Sukan',
      entertainment: 'Hiburan',
      opinion: 'Pendapat',
    },
    feed: {
      allSources: 'Semua Sumber',
      searchPlaceholder: 'Cari tajuk berita, kata kunci…',
      trending: 'Sohor Kini',
      articlesCount: '{n} berita',
      updatedJustNow: 'Baru dikemas kini',
      pullToRefresh: 'Tarik untuk muat semula',
      noResultsTitle: 'Tiada berita sepadan',
      noResultsBody: 'Cuba tukar kata kunci, kategori, atau aktifkan lebih banyak sumber.',
      clearFilters: 'Set Semula',
      offlineBanner: 'Sebahagian sumber tidak dapat dicapai.',
      cachedNotice: 'Memaparkan berita cache sementara menyegerakkan berita terkini…',
      offlineSourcesBanner: 'Tidak bersambung ({n}): {names} · Ketik untuk semak',
      loadingNews: 'Mengumpul berita terkini Malaysia…',
      liveAlert: 'LANGSUNG',
      viewAll: 'Lihat Semua',
      prevPage: 'Sebelumnya',
      nextPage: 'Seterusnya',
      pageOf: 'Halaman {page} / {total}',
    },
    sources: {
      title: 'Sumber Berita',
      subtitle: 'Urus dan terokai 14 portal berita Bahasa Cina, Inggeris & Melayu di Malaysia',
      liveApi: 'API Langsung',
      rssFeed: 'Suapan RSS',
      enabled: 'Aktif',
      disabled: 'Nyahaktif',
      articlesLoaded: '{n} berita',
      fetchError: 'Luar talian',
      offlineCount: '{n} luar talian',
      onlineCount: '{ok}/{total} dalam talian',
      tapToBrowse: 'Ketik untuk tapis berita',
      descriptions: {
        sinchew: 'Sin Chew Daily — Akhbar harian berbahasa Cina terkemuka di Malaysia',
        enanyang: 'Nanyang Siang Pau — Fokus berita perniagaan, ekonomi & hal ehwal semasa',
        guangming: 'Guang Ming Daily — Berita komuniti utara & seluruh negara',
        orientaldaily: 'Oriental Daily News — Berita pantas, ulasan & liputan multimedia',
        chinapress: 'China Press — Berita terkini 24 jam & laporan tempatan',
        seehua: 'See Hua Daily News — Media utama Malaysia Timur (Sarawak & Sabah)',
        malaymail: 'Malay Mail — Portal berita berbahasa Inggeris bebas di Malaysia',
        nst: 'New Straits Times — Akhbar harian berbahasa Inggeris tertua di Malaysia',
        theedge: 'The Edge Malaysia — Berita perniagaan, pasaran modal & korporat',
        thesun: 'theSun — Akhbar harian berbahasa Inggeris yang popular di Malaysia',
        thestar: 'The Star — Portal berita berbahasa Inggeris terkemuka di Malaysia',
        bharian: 'Berita Harian — Akhbar harian berbahasa Melayu utama negara',
        hmetro: 'Harian Metro — Akhbar harian Melayu popular dengan berita tempatan',
        sinarharian: 'Sinar Harian — Media berita Bahasa Melayu bebas & isu semasa',
      },
    },
    saved: {
      title: 'Berita Disimpan',
      subtitle: 'Artikel yang ditanda buku disimpan secara setempat pada peranti ini',
      emptyTitle: 'Belum ada berita disimpan',
      emptyBody: 'Ketik ikon penanda buku pada mana-mana artikel untuk menyimpannya di sini.',
      searchPlaceholder: 'Cari berita disimpan…',
    },
    reader: {
      back: 'Kembali',
      fontSize: 'Saiz Teks',
      bookmark: 'Simpan',
      saved: 'Disimpan',
      share: 'Kongsi',
      openOriginal: 'Buka di Pelayar',
      readInApp: 'Baca dalam Aplikasi',
      articleMode: 'Mod Bacaan',
      webMode: 'Web Asal',
      webModeUnavailableOnWeb: 'Gunakan "Buka di Pelayar" di atas untuk membaca artikel penuh.',
      selectArticleTitle: 'Pilih berita untuk dibaca',
      selectArticleBody: 'Pilih mana-mana tajuk dari senarai di sebelah kiri untuk membukanya di sini.',
      views: 'tontonan',
      listenAudio: 'Audio',
      noSummaryFallback: 'Buka "Web Asal" atau "Buka di Pelayar" untuk membaca laporan penuh.',
    },
    settings: {
      title: 'Tetapan',
      language: 'Bahasa Antara Muka',
      languageDesc: 'Tukar antara 中文, English, Bahasa Melayu, dan தமிழ்',
      appearance: 'Penampilan',
      appearanceSystem: 'Sistem',
      appearanceLight: 'Cerah',
      appearanceDark: 'Gelap',
      readerTypography: 'Saiz Fon Pembaca',
      fontSample: 'Tipografi editorial yang kemas dan tenang untuk bacaan harian anda.',
      fontSizes: {
        sm: 'S',
        md: 'M',
        lg: 'L',
        xl: 'XL',
      },
      dataStorage: 'Data & Cache',
      clearCache: 'Kosongkan Cache Berita',
      cacheCleared: 'Cache telah dikosongkan',
      feedHealth: 'Status Sumber',
      sourcesOnline: '{ok}/{total} sumber dalam talian',
      about: 'Mengenai MyNewz',
      aboutDesc: 'Menggabungkan suapan berita awam daripada 14 akhbar Cina, Inggeris dan Bahasa Melayu di Malaysia. Hak cipta terpelihara oleh penerbit masing-masing.',
      version: 'Versi 1.0.0',
    },
    time: {
      justNow: 'Baru sahaja',
      minutesAgo: '{n}m lalu',
      hoursAgo: '{n}j lalu',
      daysAgo: '{n}h lalu',
    },
    onboarding: {
      title: 'Pilih Bahasa Anda',
      subtitle: 'Kami akan memilih sumber berita Malaysia yang sepadan. Anda boleh menambah lagi di halaman Sumber.',
      continueBtn: 'Teruskan',
      sourcesHint: {
        zh: '6 akhbar Cina',
        en: '5 akhbar Inggeris',
        ms: '3 akhbar Melayu',
        ta: '5 akhbar Inggeris',
      },
    },
  },
  ta: {
    appName: 'MyNewz',
    appTagline: 'மலேசியாவின் 14 செய்தி ஊடகங்கள் ஒரே செயலியில்',
    tabs: {
      feed: 'முகப்பு',
      sources: 'ஊடகங்கள்',
      saved: 'சேமித்தவை',
      settings: 'அமைப்புகள்',
    },
    editions: {
      all: 'அனைத்து மொழிகள்',
      zh: '中文',
      en: 'English',
      ms: 'Bahasa Melayu',
    },
    categories: {
      all: 'அனைத்தும்',
      local: 'உள்நாடு',
      world: 'உலகம்',
      business: 'வணிகம்',
      tech: 'தொழில்நுட்பம்',
      sports: 'விளையாட்டு',
      entertainment: 'பொழுதுபோக்கு',
      opinion: 'கருத்து',
    },
    feed: {
      allSources: 'அனைத்து ஊடகங்கள்',
      searchPlaceholder: 'செய்திகள், முக்கிய சொற்களைத் தேடுங்கள்…',
      trending: 'டிரெண்டிங்',
      articlesCount: '{n} செய்திகள்',
      updatedJustNow: 'இப்போது புதுப்பிக்கப்பட்டது',
      pullToRefresh: 'புதுப்பிக்க கீழே இழுக்கவும்',
      noResultsTitle: 'பொருத்தமான செய்திகள் இல்லை',
      noResultsBody: 'தேடல் சொல் அல்லது வகையை மாற்றவும், அல்லது கூடுதல் ஊடகங்களை இயக்கவும்.',
      clearFilters: 'வடிகட்டியை மீட்டமை',
      offlineBanner: 'சில ஊடகங்கள் இணைக்கப்படவில்லை.',
      cachedNotice: 'புதிய செய்திகளைப் புதுப்பிக்கும்போது சேமிக்கப்பட்ட செய்திகள் காட்டப்படுகின்றன…',
      offlineSourcesBanner: 'இணைக்கப்படவில்லை ({n}): {names} · விவரம் பார்க்க',
      loadingNews: 'மலேசியாவின் புதிய செய்திகள் சேகரிக்கப்படுகின்றன…',
      liveAlert: 'நேரலை',
      viewAll: 'அனைத்தையும் பார்',
      prevPage: 'முந்தையது',
      nextPage: 'அடுத்தது',
      pageOf: 'பக்கம் {page} / {total}',
    },
    sources: {
      title: 'செய்தி ஊடகங்கள்',
      subtitle: 'இணைக்கப்பட்ட 14 மலேசிய சீன, ஆங்கில & மலாய் செய்தி ஊடகங்களை நிர்வகிக்கவும்',
      liveApi: 'நேரடி API',
      rssFeed: 'RSS ஊட்டம்',
      enabled: 'செயலில்',
      disabled: 'நிறுத்தப்பட்டது',
      articlesLoaded: '{n} செய்திகள்',
      fetchError: 'இணைப்பில்லை',
      offlineCount: '{n} இணைப்பில்லை',
      onlineCount: '{ok}/{total} இணைப்பில்',
      tapToBrowse: 'செய்திகளைப் பார்க்க தட்டவும்',
      descriptions: {
        sinchew: 'சின் சியூ டெய்லி — மலேசியாவின் முன்னணி தேசிய சீன நாளிதழ்',
        enanyang: 'நான்யாங் சியாங் பாவ் — வணிகம், பொருளாதாரம் & தேசிய செய்திகள்',
        guangming: 'குவாங் மிங் டெய்லி — வடக்கு மலேசியா & நாடு தழுவிய செய்திகள்',
        orientaldaily: 'ஓரியண்டல் டெய்லி — உடனுக்குடன் செய்திகள் & கருத்துகள்',
        chinapress: 'சீனா பிரஸ் — 24 மணி நேர விரைவுச் செய்திகள் & உள்ளூர் தகவல்கள்',
        seehua: 'சீ ஹுவா டெய்லி — கிழக்கு மலேசியாவின் (சரவாக் & சபா) முக்கிய ஊடகம்',
        malaymail: 'மலே மெயில் — மலேசியாவின் சுயாதீன ஆங்கிலச் செய்தி ஊடகம்',
        nst: 'நியூ ஸ்ட்ரெய்ட்ஸ் டைம்ஸ் — மலேசியாவின் பழமையான ஆங்கில நாளிதழ்',
        theedge: 'தி எட்ஜ் மலேசியா — வணிகம், நிதி & சந்தைச் செய்திகள்',
        thesun: 'தி சன் — மலேசியாவின் பிரபலமான ஆங்கில நாளிதழ்',
        thestar: 'தி ஸ்டார் — மலேசியாவின் முன்னணி ஆங்கிலச் செய்தி இணையதளம்',
        bharian: 'பெரித்தா ஹரியான் — மலேசியாவின் முன்னணி மலாய் நாளிதழ்',
        hmetro: 'ஹரியான் மெட்ரோ — உள்ளூர் & சமூகச் செய்திகளை வழங்கும் மலாய் நாளிதழ்',
        sinarharian: 'சினார் ஹரியான் — சுயாதீன மலாய் செய்திகள் & கருத்துகள்',
      },
    },
    saved: {
      title: 'சேமித்த செய்திகள்',
      subtitle: 'நீங்கள் சேமித்த கட்டுரைகள் இந்தச் சாதனத்தில் பாதுகாக்கப்படுகின்றன',
      emptyTitle: 'சேமித்த செய்திகள் இன்னும் இல்லை',
      emptyBody: 'எந்தச் செய்தியிலும் உள்ள புக்மார்க் குறியீட்டைத் தட்டி இங்கே சேமிக்கலாம்.',
      searchPlaceholder: 'சேமித்த செய்திகளில் தேடுங்கள்…',
    },
    reader: {
      back: 'பின்செல்',
      fontSize: 'எழுத்து அளவு',
      bookmark: 'சேமி',
      saved: 'சேமிக்கப்பட்டது',
      share: 'பகிர்',
      openOriginal: 'உலாவியில் திற',
      readInApp: 'செயலியில் படி',
      articleMode: 'வாசிப்பு முறை',
      webMode: 'அசல் இணையம்',
      webModeUnavailableOnWeb: 'முழு கட்டுரையைப் படிக்க மேலே உள்ள "உலாவியில் திற" என்பதை அழுத்தவும்.',
      selectArticleTitle: 'படிக்க ஒரு செய்தியைத் தேர்ந்தெடுக்கவும்',
      selectArticleBody: 'இடதுபுற பட்டியலில் இருந்து எந்தத் தலைப்பையும் தட்டி இங்கே படிக்கலாம்.',
      views: 'பார்வைகள்',
      listenAudio: 'ஒலி',
      noSummaryFallback: 'முழுச் செய்தியையும் படிக்க "அசல் இணையம்" அல்லது "உலாவியில் திற" என்பதைத் திறக்கவும்.',
    },
    settings: {
      title: 'அமைப்புகள்',
      language: 'மொழி',
      languageDesc: '中文, English, Bahasa Melayu மற்றும் தமிழ் இடையே மாற்றவும்',
      appearance: 'தோற்றம்',
      appearanceSystem: 'கணினி',
      appearanceLight: 'வெளிச்சம்',
      appearanceDark: 'இருள்',
      readerTypography: 'எழுத்து அளவு',
      fontSample: 'தினசரி வாசிப்பிற்கு எளிமையான மற்றும் தெளிவான எழுத்து வடிவமைப்பு.',
      fontSizes: {
        sm: 'சிறியது',
        md: 'நடுத்தரம்',
        lg: 'பெரியது',
        xl: 'மிகப் பெரியது',
      },
      dataStorage: 'தரவு & தற்காலிக சேமிப்பு',
      clearCache: 'செய்தி கேச்சை அழி',
      cacheCleared: 'கேச் அழிக்கப்பட்டது',
      feedHealth: 'ஊடக நிலை',
      sourcesOnline: '{ok}/{total} ஊடகங்கள் இணைப்பில்',
      about: 'MyNewz பற்றி',
      aboutDesc: 'மலேசியாவின் 14 சீன, ஆங்கில மற்றும் மலாய் செய்தி ஊடகங்களின் பொதுச் செய்திகளை ஒருங்கிணைக்கிறது. அனைத்து உரிமைகளும் அந்தந்த வெளியீட்டாளர்களுக்கு உரியவை.',
      version: 'பதிப்பு 1.0.0',
    },
    time: {
      justNow: 'இப்போது',
      minutesAgo: '{n} நிமிடம் முன்',
      hoursAgo: '{n} மணி முன்',
      daysAgo: '{n} நாள் முன்',
    },
    onboarding: {
      title: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
      subtitle: 'உங்களுக்குப் பொருத்தமான மலேசிய செய்தி ஊடகங்களைத் தேர்ந்தெடுப்போம். ஊடகங்கள் பக்கத்தில் எப்போது வேண்டுமானாலும் மாற்றலாம்.',
      continueBtn: 'தொடரவும்',
      sourcesHint: {
        zh: '6 சீன ஊடகங்கள்',
        en: '5 ஆங்கில ஊடகங்கள்',
        ms: '3 மலாய் ஊடகங்கள்',
        ta: '5 ஆங்கில ஊடகங்கள்',
      },
    },
  },
};
