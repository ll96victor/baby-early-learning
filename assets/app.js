import {
  DEFAULT_STATE,
  categoryById,
  entryHref,
  entryLabel,
  languageLabel,
  pick,
  platformLabel,
  preferenceLabel,
  selectResources,
  sortResources
} from './core.mjs';

const DATA_URL = './data/resources.json';

const UI_TEXT = {
  zh: {
    brand: '宝宝早教小站',
    brandSub: '0～3岁 · 家长私藏',
    navNote: '家长笔记',
    navCatalog: '全部目录',
    navAbout: '关于小站',
    parentNoteTitle: '为什么建这个小站',
    parentNoteBody: '孩子还不到两岁，不喜欢用鼠标，所以用鼠标的游戏暂时排除。孩子喜欢看卡通/动漫人物，但不能看电视，因为电视动画每秒动画帧数太高，对不到两岁的孩子影响很大。之前玩过 BabySmash（随便敲键盘），玩了一段时间后就不太感兴趣了；也玩过 Lucas（Piano Phone 这类），孩子很喜欢点里面的人物或对应图案看它动，玩得挺不错，但玩久了也想换新鲜的。本来想过用 AI 自己做游戏，后来发现网上已经有不少人做得很好，直接把合适、好玩的收进这个自己的小站里就够用了。',
    heroQuestion: '今天陪宝宝怎么玩？',
    sceneLucas: 'Lucas 动画系列',
    sceneKeyboard: '敲键盘玩（免鼠标）',
    sceneNewest: '✨ 最新收录',
    exploreHeading: '按主题找更多',
    exploreSub: '想找特定类型，点下面卡片或直接搜名字',
    topicChineseTitle: '中文启蒙',
    topicChineseDesc: '普通话儿歌、拼音和日常认物',
    topicMusicTitle: '音乐与跳舞',
    topicMusicDesc: '拍节奏、弹钢琴和动物跳舞',
    topicAnimalsTitle: '动物与涂鸦',
    topicAnimalsDesc: '认动物、拼形状和自由画画',
    topicAllTitle: '展开全部目录',
    topicAllCount: '共 {n} 个收录入口',
    searchPlaceholder: '搜索中文儿歌、Lucas、敲键盘…',
    clearSearch: '清除搜索',
    filterButton: '筛选',
    reset: '收起 / 重置',
    platformLabel: '使用平台',
    languageLabel: '资源语言',
    sortLabel: '排序方式',
    allPlatforms: '全部平台',
    allLanguages: '全部语言',
    resultTitle: '全部收藏',
    resultAll: '全部收藏',
    resultSearch: '搜索结果',
    resultCount: '共 {n} 条',
    newestQuick: '✨ 最新收录优先',
    viewAlbum: '画册',
    viewList: '列表',
    newBadge: '新收录',
    parentTestedBadge: '家长玩过',
    sourceAction: '源码页（需下载运行）',
    viewDetail: '查看详情',
    detailTitle: '资源详情',
    close: '关闭',
    platformFact: '平台',
    languageFact: '语言',
    pricingFact: '费用',
    parentGuidance: '家长陪玩建议',
    archiveSummary: '核查档案与来源（给爱折腾的家长看）',
    emptyTitle: '没有找到符合条件的游戏',
    emptySub: '试试换个关键词，或者点重置看看全部。',
    loading: '正在读取资源数据…',
    loadErrorTitle: '暂时打不开资源清单',
    loadErrorBody: '请通过本地服务器或线上网址打开，不要直接双击 HTML 文件。',
    retry: '重试',
    footerMeta: '家庭自用早教小站 · 配图为本站原创绘本插画',
    repoLink: 'GitHub 项目地址',
    aboutTitle: '关于这个小站',
    aboutLead: '这是一个给不到两岁宝宝准备的家庭早教收藏站：不看高帧率电视，先收不用鼠标或家长能陪着点的低刺激资源。',
    aboutPoints: [
      'Lucas 一直排在最前面，因为宝宝最喜欢点里面的人物看它动；',
      '新收了敲键盘就能出声出画面的网页小游戏，也补齐了 Lucas 同系列免费无广告应用；',
      '页内所有配图均为本站原创绘本风插画，点开卡片会直接跳转到对应官方网页或微软商店。'
    ],
    sortOptions: [
      { value: 'featured', label: '推荐顺序（Lucas 优先）' },
      { value: 'newest', label: '最新收录优先' },
      { value: 'chinese', label: '中文资源优先' },
      { value: 'name', label: '按名称排序' }
    ],
    filterLabels: {
      platform: '平台',
      language: '语言',
      search: '搜索'
    }
  },
  en: {
    brand: 'Baby Early Learning',
    brandSub: 'Ages 0–3 · Family Picks',
    navNote: 'Parent Note',
    navCatalog: 'Full List',
    navAbout: 'About',
    parentNoteTitle: 'Why I made this little site',
    parentNoteBody: 'Our child is under two and dislikes using a mouse, so mouse-only games are skipped for now. They love cartoon characters, but we avoid TV because high frame rates are too much at this age. We tried BabySmash for a while before they lost interest, and Lucas (Piano Phone) has been a hit—they love tapping characters to watch them move—though we wanted fresh options too. I thought about building games with AI, then realized plenty of great ones already exist online, so collecting them here is enough.',
    heroQuestion: 'How should we play today?',
    sceneLucas: 'Lucas & Friends',
    sceneKeyboard: 'Key-Press (No Mouse)',
    sceneNewest: '✨ Newest Picks',
    exploreHeading: 'Browse by theme',
    exploreSub: 'Pick a topic card below or search by name',
    topicChineseTitle: 'Mandarin Play',
    topicChineseDesc: 'Songs, pinyin and everyday words',
    topicMusicTitle: 'Music & Dance',
    topicMusicDesc: 'Rhythm tapping, piano and dancing',
    topicAnimalsTitle: 'Animals & Drawing',
    topicAnimalsDesc: 'Animals, shapes and coloring',
    topicAllTitle: 'Show Full Catalog',
    topicAllCount: '{n} saved entries',
    searchPlaceholder: 'Search Mandarin songs, Lucas, keyboard…',
    clearSearch: 'Clear search',
    filterButton: 'Filters',
    reset: 'Collapse / Reset',
    platformLabel: 'Platform',
    languageLabel: 'Language',
    sortLabel: 'Sort',
    allPlatforms: 'Any platform',
    allLanguages: 'Any language',
    resultTitle: 'All Favorites',
    resultAll: 'All Favorites',
    resultSearch: 'Search results',
    resultCount: '{n} entries',
    newestQuick: '✨ Newest first',
    viewAlbum: 'Cards',
    viewList: 'List',
    newBadge: 'New',
    parentTestedBadge: 'Parent-tested',
    sourceAction: 'Source (download to run)',
    viewDetail: 'Details',
    detailTitle: 'Details',
    close: 'Close',
    platformFact: 'Platform',
    languageFact: 'Language',
    pricingFact: 'Cost',
    parentGuidance: 'Parent tip',
    archiveSummary: 'Verification archive & sources',
    emptyTitle: 'No matching games found',
    emptySub: 'Try another keyword or reset to browse all picks.',
    loading: 'Loading saved resources…',
    loadErrorTitle: 'Could not load the list',
    loadErrorBody: 'Open this site via a local server or the live URL instead of opening the HTML file directly.',
    retry: 'Try again',
    footerMeta: 'Personal family directory · Original storybook illustrations',
    repoLink: 'GitHub Repository',
    aboutTitle: 'About this site',
    aboutLead: 'A personal family collection for toddlers under two: no high-FPS TV, focusing on mouse-free key-press play and gentle parent-assisted picks.',
    aboutPoints: [
      'Lucas stays first because our child loves tapping the characters to watch them move;',
      'Added mouse-free any-key web toys and free, ad-free Lucas & Friends apps;',
      'All illustrations are original storybook artwork; links open the official web page or store.'
    ],
    sortOptions: [
      { value: 'featured', label: 'Recommended (Lucas first)' },
      { value: 'newest', label: 'Newest added first' },
      { value: 'chinese', label: 'Mandarin first' },
      { value: 'name', label: 'By name' }
    ],
    filterLabels: {
      platform: 'Platform',
      language: 'Language',
      search: 'Search'
    }
  }
};

const ICONS = {
  heartSolid: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20.3S4.2 14.9 4.2 9.2A4.3 4.3 0 0 1 8.5 4.8c1.5 0 2.8.8 3.5 2 .7-1.2 2-2 3.5-2a4.3 4.3 0 0 1 4.3 4.4c0 5.7-7.8 11.1-7.8 11.1Z"/></svg>'
};

const ILLUSTRATIONS = {
  lucas: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FDF0D3"/>
    <circle cx="94" cy="24" r="14" fill="#F6C873"/>
    <rect x="18" y="54" width="84" height="26" rx="5" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.6"/>
    <rect x="30" y="54" width="10" height="15" rx="2" fill="#36261B"/>
    <rect x="52" y="54" width="10" height="15" rx="2" fill="#36261B"/>
    <rect x="74" y="54" width="10" height="15" rx="2" fill="#36261B"/>
    <circle cx="44" cy="36" r="15" fill="#E06D44" stroke="#6A5545" stroke-width="1.6"/>
    <polygon points="58,35 67,38 58,42" fill="#F6C873" stroke="#6A5545" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="48" cy="33" r="2.3" fill="#36261B"/>
    <path d="M22 24c4-5 10-5 14 0" stroke="#4E7E63" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,
  foxy: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FCEAE2"/>
    <circle cx="24" cy="74" r="16" fill="#E8F2EB"/>
    <polygon points="34,26 48,40 32,48" fill="#E06D44" stroke="#36261B" stroke-width="2.2" stroke-linejoin="round"/>
    <polygon points="86,26 72,40 88,48" fill="#E06D44" stroke="#36261B" stroke-width="2.2" stroke-linejoin="round"/>
    <polygon points="32,42 88,42 60,74" fill="#E06D44" stroke="#6A5545" stroke-width="1.6" stroke-linejoin="round"/>
    <polygon points="39,48 60,74 52,48" fill="#FFFDF8"/>
    <polygon points="81,48 60,74 68,48" fill="#FFFDF8"/>
    <circle cx="49" cy="49" r="2.4" fill="#36261B"/>
    <circle cx="71" cy="49" r="2.4" fill="#36261B"/>
    <circle cx="60" cy="72" r="3.4" fill="#36261B"/>
  </svg>`,
  digital: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#E8F2EB"/>
    <path d="M22 82V22M98 82V26" stroke="#4E7E63" stroke-width="3" stroke-linecap="round"/>
    <circle cx="44" cy="30" r="8" fill="#36261B"/>
    <circle cx="76" cy="30" r="8" fill="#36261B"/>
    <circle cx="60" cy="50" r="22" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.6"/>
    <ellipse cx="51" cy="47" rx="5.5" ry="6.5" transform="rotate(-14 51 47)" fill="#36261B"/>
    <ellipse cx="69" cy="47" rx="5.5" ry="6.5" transform="rotate(14 69 47)" fill="#36261B"/>
    <circle cx="51" cy="46" r="1.8" fill="#FFFDF8"/>
    <circle cx="69" cy="46" r="1.8" fill="#FFFDF8"/>
    <ellipse cx="60" cy="56" rx="4" ry="2.6" fill="#36261B"/>
  </svg>`,
  daniel: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FDF0D3"/>
    <circle cx="41" cy="31" r="8" fill="#E06D44" stroke="#36261B" stroke-width="2.2"/>
    <circle cx="79" cy="31" r="8" fill="#E06D44" stroke="#36261B" stroke-width="2.2"/>
    <circle cx="60" cy="51" r="22" fill="#F29B4B" stroke="#6A5545" stroke-width="1.6"/>
    <path d="M60 31v8M43 44l6 2M77 44l-6 2" stroke="#6A5545" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="51" cy="49" r="2.4" fill="#36261B"/>
    <circle cx="69" cy="49" r="2.4" fill="#36261B"/>
    <ellipse cx="60" cy="58" rx="8" ry="6" fill="#FFFDF8"/>
    <polygon points="57,55 63,55 60,59" fill="#36261B"/>
    <circle cx="96" cy="24" r="4" fill="#4E7E63"/>
    <path d="M100 24V13l8-2v4" stroke="#6A5545" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  rhythm: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#EAEFF6"/>
    <rect x="24" y="42" width="72" height="30" rx="8" fill="#E06D44" stroke="#6A5545" stroke-width="1.6"/>
    <ellipse cx="60" cy="42" rx="36" ry="9" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.6"/>
    <path d="M32 50l14 14 14-14 14 14 14-14" stroke="#FDF0D3" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="42" cy="22" r="5" fill="#4E7E63"/>
    <circle cx="60" cy="18" r="6" fill="#F29B4B"/>
    <circle cx="78" cy="22" r="5" fill="#4F6482"/>
  </svg>`,
  momo: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FBE9E8"/>
    <circle cx="41" cy="31" r="8" fill="#A97454" stroke="#36261B" stroke-width="2.2"/>
    <circle cx="79" cy="31" r="8" fill="#A97454" stroke="#36261B" stroke-width="2.2"/>
    <circle cx="60" cy="51" r="22" fill="#C48F6B" stroke="#6A5545" stroke-width="1.6"/>
    <circle cx="51" cy="48" r="2.4" fill="#36261B"/>
    <circle cx="69" cy="48" r="2.4" fill="#36261B"/>
    <ellipse cx="60" cy="58" rx="9" ry="7" fill="#FFFDF8"/>
    <circle cx="60" cy="56" r="2.8" fill="#36261B"/>
    <path d="M22 26c5-4 11-4 15 0M84 72c5-4 11-4 15 0" stroke="#E06D44" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,
  alma: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#E8F2EB"/>
    <path d="M36 74c0-18 14-28 30-28h6V26c0-6 5-10 11-10s10 4 10 10c0 5-4 9-9 9h-4v23c0 9-7 16-16 16H36Z" fill="#4E7E63" stroke="#6A5545" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="84" cy="24" r="2.2" fill="#36261B"/>
    <circle cx="48" cy="58" r="4" fill="#FDF0D3"/>
    <circle cx="60" cy="55" r="3" fill="#FDF0D3"/>
    <polygon points="28,22 31,29 38,30 33,35 34,42 28,38 22,42 23,35 18,30 25,29" fill="#F29B4B"/>
  </svg>`,
  pink: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FBE9E8"/>
    <polygon points="30,30 56,48 30,66" fill="#E06D44" stroke="#6A5545" stroke-width="1.6" stroke-linejoin="round"/>
    <polygon points="90,30 64,48 90,66" fill="#E06D44" stroke="#6A5545" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="60" cy="48" r="9" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.6"/>
    <circle cx="30" cy="20" r="3.5" fill="#F29B4B"/>
    <circle cx="92" cy="22" r="4" fill="#4E7E63"/>
    <circle cx="60" cy="78" r="3.5" fill="#4F6482"/>
  </svg>`,
  garden: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FDF0D3"/>
    <path d="M60 50v30" stroke="#4E7E63" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="48" cy="68" rx="10" ry="5" transform="rotate(-22 48 68)" fill="#4E7E63" stroke="#6A5545" stroke-width="1.5"/>
    <circle cx="60" cy="24" r="9" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.5"/>
    <circle cx="76" cy="36" r="9" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.5"/>
    <circle cx="70" cy="52" r="9" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.5"/>
    <circle cx="50" cy="52" r="9" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.5"/>
    <circle cx="44" cy="36" r="9" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.5"/>
    <circle cx="60" cy="39" r="9" fill="#E06D44" stroke="#36261B" stroke-width="2.2"/>
  </svg>`,
  tiny: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#E8F2EB"/>
    <rect x="36" y="34" width="38" height="38" rx="14" fill="#4E7E63" stroke="#6A5545" stroke-width="1.6"/>
    <polygon points="36,42 26,38 36,52" fill="#F29B4B" stroke="#6A5545" stroke-width="1.5" stroke-linejoin="round"/>
    <polygon points="36,56 26,54 36,66" fill="#F29B4B" stroke="#6A5545" stroke-width="1.5" stroke-linejoin="round"/>
    <circle cx="59" cy="46" r="2.6" fill="#FFFDF8"/>
    <path d="M53 56c4 3 10 3 14 0" stroke="#FFFDF8" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="90" cy="30" r="4.5" fill="#E06D44"/>
    <path d="M94.5 30V18l9-2v4" stroke="#6A5545" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  smash: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#EAEFF6"/>
    <rect x="20" y="38" width="24" height="24" rx="5" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.6"/>
    <rect x="48" y="32" width="24" height="24" rx="5" fill="#E06D44" stroke="#6A5545" stroke-width="1.6"/>
    <rect x="76" y="40" width="24" height="24" rx="5" fill="#F29B4B" stroke="#6A5545" stroke-width="1.6"/>
    <circle cx="32" cy="22" r="4" fill="#4E7E63"/>
    <polygon points="88,18 93,26 83,26" fill="#4F6482"/>
    <path d="M26 76h68" stroke="#6A5545" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,
  keyboardsmash: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#E8F2EB"/>
    <rect x="18" y="34" width="84" height="40" rx="8" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.6"/>
    <rect x="26" y="42" width="14" height="10" rx="2.5" fill="#E06D44"/>
    <rect x="44" y="42" width="14" height="10" rx="2.5" fill="#4F6482"/>
    <rect x="62" y="42" width="14" height="10" rx="2.5" fill="#F29B4B"/>
    <rect x="80" y="42" width="14" height="10" rx="2.5" fill="#4E7E63"/>
    <rect x="34" y="57" width="52" height="9" rx="3" fill="#36261B"/>
    <circle cx="60" cy="20" r="5" fill="#E06D44"/>
  </svg>`,
  keysplash: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FDF0D3"/>
    <path d="M24 68a36 36 0 0 1 72 0" stroke="#E06D44" stroke-width="6" stroke-linecap="round"/>
    <path d="M34 68a26 26 0 0 1 52 0" stroke="#F29B4B" stroke-width="6" stroke-linecap="round"/>
    <path d="M44 68a16 16 0 0 1 32 0" stroke="#4E7E63" stroke-width="6" stroke-linecap="round"/>
    <circle cx="24" cy="26" r="4" fill="#4F6482"/>
    <circle cx="96" cy="28" r="5" fill="#E06D44"/>
  </svg>`,
  colors: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FCEAE2"/>
    <circle cx="42" cy="48" r="18" fill="#E06D44" stroke="#6A5545" stroke-width="1.6"/>
    <rect x="54" y="34" width="28" height="28" rx="6" fill="#4E7E63" stroke="#6A5545" stroke-width="1.6"/>
    <polygon points="74,22 96,60 52,60" fill="#F29B4B" stroke="#6A5545" stroke-width="1.6" stroke-linejoin="round"/>
  </svg>`,
  'tiny-hands-peekaboo': `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#E6F2E9"/>
    <circle cx="60" cy="48" r="24" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.6"/>
    <circle cx="42" cy="30" r="8" fill="#36261B"/>
    <circle cx="78" cy="30" r="8" fill="#36261B"/>
    <ellipse cx="50" cy="46" rx="5" ry="6" fill="#36261B"/>
    <ellipse cx="70" cy="46" rx="5" ry="6" fill="#36261B"/>
    <circle cx="50" cy="45" r="2" fill="#FFFDF8"/>
    <circle cx="70" cy="45" r="2" fill="#FFFDF8"/>
    <ellipse cx="60" cy="54" rx="4" ry="3" fill="#36261B"/>
    <path d="M22 76h76" stroke="#4E7E63" stroke-width="4" stroke-linecap="round"/>
  </svg>`,
  'bongo-cat': `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FDF0D3"/>
    <path d="M36 52c0-14 10-24 24-24s24 10 24 24v6H36v-6Z" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.6"/>
    <polygon points="38,34 44,20 52,30" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.6" stroke-linejoin="round"/>
    <polygon points="82,34 76,20 68,30" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="52" cy="43" r="2.6" fill="#36261B"/>
    <circle cx="68" cy="43" r="2.6" fill="#36261B"/>
    <rect x="28" y="58" width="26" height="20" rx="5" fill="#E06D44" stroke="#6A5545" stroke-width="1.6"/>
    <rect x="66" y="58" width="26" height="20" rx="5" fill="#4E7E63" stroke="#6A5545" stroke-width="1.6"/>
  </svg>`,
  'owlie-boo': `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#E9EEF6"/>
    <rect x="38" y="24" width="44" height="50" rx="22" fill="#8C6D56" stroke="#6A5545" stroke-width="1.6"/>
    <circle cx="51" cy="43" r="8" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.5"/>
    <circle cx="69" cy="43" r="8" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.5"/>
    <circle cx="51" cy="43" r="3" fill="#36261B"/>
    <circle cx="69" cy="43" r="3" fill="#36261B"/>
    <polygon points="60,48 56,55 64,55" fill="#F29B4B" stroke="#6A5545" stroke-width="1.5" stroke-linejoin="round"/>
    <ellipse cx="60" cy="64" rx="11" ry="8" fill="#FAF1E0"/>
  </svg>`,
  'animal-parade': `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#E4F2F8"/>
    <rect y="64" width="120" height="32" fill="#DCECD9"/>
    <circle cx="42" cy="52" r="15" fill="#F29B4B" stroke="#6A5545" stroke-width="1.6"/>
    <circle cx="29" cy="48" r="5" fill="#F29B4B" stroke="#6A5545" stroke-width="1.5"/>
    <circle cx="55" cy="48" r="5" fill="#F29B4B" stroke="#6A5545" stroke-width="1.5"/>
    <circle cx="38" cy="50" r="2.2" fill="#36261B"/>
    <circle cx="46" cy="50" r="2.2" fill="#36261B"/>
    <circle cx="80" cy="54" r="13" fill="#4F6482" stroke="#6A5545" stroke-width="1.6"/>
    <ellipse cx="80" cy="57" rx="7" ry="8" fill="#FFFDF8"/>
    <circle cx="77" cy="52" r="2" fill="#36261B"/>
    <circle cx="83" cy="52" r="2" fill="#36261B"/>
  </svg>`,
  'lucas-toddler-games': `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#E6F4EA"/>
    <rect x="22" y="24" width="32" height="32" rx="8" fill="#E06D44" stroke="#6A5545" stroke-width="1.6"/>
    <circle cx="38" cy="40" r="8" fill="#FFFDF8"/>
    <circle cx="80" cy="40" r="16" fill="#F29B4B" stroke="#6A5545" stroke-width="1.6"/>
    <polygon points="80,31 88,47 72,47" fill="#FFFDF8"/>
    <rect x="34" y="64" width="52" height="12" rx="6" fill="#4E7E63" stroke="#6A5545" stroke-width="1.5"/>
  </svg>`,
  'lucas-drawing': `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FCEAE2"/>
    <rect x="24" y="22" width="72" height="52" rx="8" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.6"/>
    <path d="M36 58c8-16 18-16 24 0s16 16 24 0" stroke="#E06D44" stroke-width="4" stroke-linecap="round"/>
    <circle cx="44" cy="36" r="5" fill="#4E7E63"/>
    <circle cx="62" cy="34" r="5" fill="#F29B4B"/>
  </svg>`,
  'lucas-puzzle': `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#E6EEF8"/>
    <rect x="24" y="24" width="34" height="48" rx="8" fill="#4F6482" stroke="#6A5545" stroke-width="1.6"/>
    <circle cx="58" cy="48" r="8" fill="#4F6482"/>
    <rect x="62" y="24" width="34" height="48" rx="8" fill="#F29B4B" stroke="#6A5545" stroke-width="1.6"/>
    <circle cx="62" cy="48" r="7" fill="#E6EEF8"/>
  </svg>`,
  'lucas-music': `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FDF0D3"/>
    <rect x="20" y="34" width="44" height="36" rx="6" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.6"/>
    <path d="M34 34v36M49 34v36" stroke="#6A5545" stroke-width="1.5"/>
    <rect x="30" y="34" width="7" height="20" rx="2" fill="#36261B"/>
    <rect x="45" y="34" width="7" height="20" rx="2" fill="#36261B"/>
    <ellipse cx="86" cy="54" rx="16" ry="12" fill="#E06D44" stroke="#6A5545" stroke-width="1.6"/>
    <ellipse cx="86" cy="48" rx="16" ry="6" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.5"/>
  </svg>`,
  tottype: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FAF1E0"/>
    <rect x="20" y="24" width="80" height="48" rx="10" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.6"/>
    <rect x="30" y="34" width="24" height="24" rx="6" fill="#E06D44" stroke="#6A5545" stroke-width="1.5"/>
    <path d="M42 40v12M36 46h12" stroke="#FFFDF8" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="76" cy="46" r="13" fill="#F29B4B" stroke="#6A5545" stroke-width="1.5"/>
    <polygon points="66,37 69,28 75,35" fill="#F29B4B" stroke="#6A5545" stroke-width="1.5" stroke-linejoin="round"/>
    <polygon points="86,37 83,28 77,35" fill="#F29B4B" stroke="#6A5545" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`
};

const FALLBACK_ILLUSTRATION = `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
  <rect width="120" height="96" fill="#FAF1E0"/>
  <rect x="26" y="22" width="68" height="52" rx="8" fill="#FFFDF8" stroke="#6A5545" stroke-width="1.6"/>
  <circle cx="48" cy="46" r="10" fill="#E06D44"/>
  <rect x="64" y="38" width="18" height="18" rx="4" fill="#4E7E63"/>
</svg>`;


const els = {
  parentNote: document.getElementById('parentNote'),
  toggleParentNote: document.getElementById('toggleParentNote'),
  jumpAllCatalog: document.getElementById('jumpAllCatalog'),
  sceneCards: document.getElementById('sceneCards'),
  topicGrid: document.getElementById('topicGrid'),
  topicAllCount: document.getElementById('topicAllCount'),
  platform: document.getElementById('platform'),
  language: document.getElementById('language'),
  sort: document.getElementById('sort'),
  search: document.getElementById('search'),
  clearSearch: document.getElementById('clearSearch'),
  resetTop: document.getElementById('resetTop'),
  toggleFilters: document.getElementById('toggleFilters'),
  filterPanel: document.getElementById('filterPanel'),
  catalogWrap: document.getElementById('catalogWrap'),
  cards: document.getElementById('cards'),
  activeFilters: document.getElementById('activeFilters'),
  resultTitle: document.getElementById('resultTitle'),
  resultCount: document.getElementById('resultCount'),
  categoryHint: document.getElementById('categoryHint'),
  gridView: document.getElementById('gridView'),
  listView: document.getElementById('listView'),
  newestQuickBtn: document.getElementById('newestQuickBtn'),
  zhSwitch: document.getElementById('zhSwitch'),
  enSwitch: document.getElementById('enSwitch'),
  detailDialog: document.getElementById('detailDialog'),
  modalBody: document.getElementById('modalBody'),
  closeDialog: document.getElementById('closeDialog'),
  repoLink: document.getElementById('repoLink')
};

let data = null;
const state = {
  ...DEFAULT_STATE,
  scene: 'lucas',
  catalogOpen: false
};

function t(key) {
  return UI_TEXT[state.locale][key] ?? key;
}

function pickText(value) {
  return pick(value, state.locale);
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeAttr(value) {
  return escapeHtml(value);
}

function thumb(resource, extra = '') {
  const svg = ILLUSTRATIONS[resource.id] || FALLBACK_ILLUSTRATION;
  return `<div class="thumb ${extra}" style="background:${escapeAttr(resource.media?.theme || '#FAF1E0')}">${svg}</div>`;
}

function actionLabel(resource) {
  if (resource.entryType === 'source') return t('sourceAction');
  return entryLabel(data, resource, state.locale);
}

function actionClass(resource) {
  return resource.entryType === 'source' ? 'primary is-source-btn' : 'primary';
}

function hydrateStaticText() {
  document.documentElement.lang = state.locale === 'zh' ? 'zh-CN' : 'en';
  document.title = `${t('brand')} · ${t('brandSub')}`;
  const description = document.querySelector('meta[name="description"]');
  if (description) {
    description.content = state.locale === 'zh'
      ? '给不到两岁宝宝用的电脑早教小站：Lucas 优先、免鼠标敲键盘互动、不看高帧率电视。'
      : 'A personal family collection for toddlers under two: Lucas first, mouse-free key-press play, no high-FPS TV.';
  }
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const val = UI_TEXT[state.locale][element.dataset.i18n];
    if (typeof val === 'string') element.textContent = val;
  });
  els.search.placeholder = t('searchPlaceholder');
  els.clearSearch.setAttribute('aria-label', t('clearSearch'));
  els.closeDialog.setAttribute('aria-label', t('close'));
  if (data) {
    els.topicAllCount.textContent = t('topicAllCount').replace('{n}', String(data.resources.length));
    els.repoLink.href = data.meta.repoUrl;
  }
  els.zhSwitch.classList.toggle('active', state.locale === 'zh');
  els.enSwitch.classList.toggle('active', state.locale === 'en');
  els.zhSwitch.setAttribute('aria-pressed', String(state.locale === 'zh'));
  els.enSwitch.setAttribute('aria-pressed', String(state.locale === 'en'));
}

function selectOptions(entries) {
  return entries.map((entry) => `<option value="${escapeAttr(entry.value)}">${escapeHtml(entry.label)}</option>`).join('');
}

function updateSelects() {
  els.platform.innerHTML = selectOptions([
    { value: 'all', label: t('allPlatforms') },
    ...Object.entries(data.taxonomy.platforms).map(([value, item]) => ({ value, label: pickText(item.label) }))
  ]);
  els.language.innerHTML = selectOptions([
    { value: 'all', label: t('allLanguages') },
    ...Object.entries(data.taxonomy.languages).map(([value, item]) => ({ value, label: pickText(item.label) }))
  ]);
  els.sort.innerHTML = selectOptions(UI_TEXT[state.locale].sortOptions);
  els.platform.value = state.platform;
  els.language.value = state.language;
  els.sort.value = state.sort;
  if (els.newestQuickBtn) {
    els.newestQuickBtn.classList.toggle('active', state.sort === 'newest');
    els.newestQuickBtn.setAttribute('aria-pressed', String(state.sort === 'newest'));
  }
}

function getSceneResources(scene) {
  const all = data.resources;
  if (scene === 'lucas') {
    const lucasList = all.filter((r) => r.id === 'lucas' || r.id === 'colors' || r.id.startsWith('lucas-'));
    return sortResources(lucasList, 'featured', state.locale).slice(0, 4);
  }
  if (scene === 'keyboard') {
    const kb = all.filter((r) => r.categories.includes('keyboard') && r.entryType !== 'source');
    return sortResources(kb, 'featured', state.locale).slice(0, 4);
  }
  return sortResources(all, 'newest', state.locale).slice(0, 4);
}

function renderScene() {
  if (!data) return;
  document.querySelectorAll('[data-scene]').forEach((btn) => {
    const active = btn.dataset.scene === state.scene;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  const items = getSceneResources(state.scene);
  els.sceneCards.innerHTML = items.map((resource) => {
    const href = entryHref(resource);
    const platforms = resource.platforms.map((id) => platformLabel(data, id, state.locale)).join(' / ');
    const isNew = resource.addedAt === '2026-12-13';
    const newBadge = isNew ? `<span class="badge is-new">${escapeHtml(t('newBadge'))}</span>` : '';
    const likedBadge = resource.familyPreference === 'liked'
      ? `<span class="family-badge">${ICONS.heartSolid}${escapeHtml(preferenceLabel(data, 'liked', state.locale))}</span>`
      : '';
    const tip = (resource.verification.issues || [])[0];
    return `<article class="scene-card" data-id="${escapeAttr(resource.id)}">
      ${thumb(resource)}
      <div class="scene-card-body">
        <div class="scene-card-meta">
          ${newBadge}${likedBadge}
          <span class="pill lang">${escapeHtml(languageLabel(data, resource.contentLanguages, state.locale))}</span>
          <span class="pill">${escapeHtml(platforms)}</span>
        </div>
        <h3 class="scene-card-title">${escapeHtml(pickText(resource.name))}</h3>
        <p class="scene-card-desc">${escapeHtml(pickText(resource.summary))}</p>
        ${tip ? `<p class="scene-card-tip">${escapeHtml(pickText(tip))}</p>` : ''}
        <div class="scene-card-actions">
          <a class="${actionClass(resource)}" href="${escapeAttr(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(actionLabel(resource))} ↗</a>
          <button type="button" class="secondary-link" data-detail="${escapeAttr(resource.id)}">${escapeHtml(t('viewDetail'))}</button>
        </div>
      </div>
    </article>`;
  }).join('');
}

function renderCard(resource) {
  const href = entryHref(resource);
  const platforms = resource.platforms.map((id) => platformLabel(data, id, state.locale)).join(' / ');
  const isNew = resource.addedAt === '2026-12-13';
  const newBadge = isNew ? `<span class="badge is-new">${escapeHtml(t('newBadge'))}</span>` : '';
  const family = resource.familyPreference === 'liked'
    ? `<span class="family-badge">${ICONS.heartSolid}${escapeHtml(preferenceLabel(data, resource.familyPreference, state.locale))}</span>`
    : (resource.verification.status === 'family_tested'
      ? `<span class="badge">${escapeHtml(t('parentTestedBadge'))}</span>`
      : '');
  const issues = resource.verification.issues || [];
  const issueNote = issues.length ? `<p class="card-note">${escapeHtml(pickText(issues[0]))}</p>` : '';

  return `<article class="resource-card" data-id="${escapeAttr(resource.id)}">
    ${thumb(resource)}
    <div class="card-main">
      ${(newBadge || family) ? `<div class="card-top">${newBadge}${family}</div>` : ''}
      <h3 class="card-title">${escapeHtml(pickText(resource.name))}</h3>
      <p class="card-description">${escapeHtml(pickText(resource.summary))}</p>
      <div class="pills">
        <span class="pill lang">${escapeHtml(languageLabel(data, resource.contentLanguages, state.locale))}</span>
        <span class="pill">${escapeHtml(platforms)}</span>
      </div>
      ${issueNote}
      ${state.layout === 'grid' ? `<div class="card-actions">
        <a class="${actionClass(resource)}" href="${escapeAttr(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(actionLabel(resource))} ↗</a>
        <button type="button" class="secondary-link" data-detail="${escapeAttr(resource.id)}">${escapeHtml(t('viewDetail'))}</button>
      </div>` : ''}
    </div>
    ${state.layout !== 'grid' ? `<div class="card-actions">
      <a class="${actionClass(resource)}" href="${escapeAttr(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(actionLabel(resource))} ↗</a>
      <button type="button" class="secondary-link" data-detail="${escapeAttr(resource.id)}">${escapeHtml(t('viewDetail'))}</button>
    </div>` : ''}
  </article>`;
}

function updateTopicCards() {
  document.querySelectorAll('[data-topic]').forEach((btn) => {
    const active = state.catalogOpen && state.category === btn.dataset.topic;
    btn.classList.toggle('active', active);
  });
}

function updateActiveFilters() {
  const chips = [];
  if (state.platform !== 'all') chips.push(`${UI_TEXT[state.locale].filterLabels.platform}: ${platformLabel(data, state.platform, state.locale)}`);
  if (state.language !== 'all') chips.push(`${UI_TEXT[state.locale].filterLabels.language}: ${pickText(data.taxonomy.languages[state.language].label)}`);
  if (state.search.trim()) chips.push(`${UI_TEXT[state.locale].filterLabels.search}: “${state.search.trim()}”`);
  els.activeFilters.innerHTML = chips.map((chip) => `<span class="filter-chip">${escapeHtml(chip)}</span>`).join('');
}

function updateViewSwitch() {
  els.gridView.classList.toggle('active', state.layout === 'grid');
  els.listView.classList.toggle('active', state.layout === 'list');
  els.gridView.setAttribute('aria-pressed', String(state.layout === 'grid'));
  els.listView.setAttribute('aria-pressed', String(state.layout === 'list'));
  els.cards.classList.toggle('grid', state.layout === 'grid');
  els.cards.classList.toggle('list', state.layout === 'list');
}

function renderCatalog() {
  if (!data) return;
  els.catalogWrap.hidden = !state.catalogOpen;
  updateTopicCards();
  if (!state.catalogOpen) return;

  const list = selectResources(data, state, state.locale);
  const category = categoryById(data.categories, state.category);
  els.resultTitle.textContent = state.search.trim()
    ? t('resultSearch')
    : (state.category === 'all' ? t('resultAll') : pickText(category.name));
  els.resultCount.textContent = t('resultCount').replace('{n}', String(list.length));
  const hint = state.category === 'all' ? '' : pickText(category.description);
  els.categoryHint.hidden = !hint;
  els.categoryHint.textContent = hint;

  updateActiveFilters();
  updateViewSwitch();
  if (els.newestQuickBtn) {
    els.newestQuickBtn.classList.toggle('active', state.sort === 'newest');
    els.newestQuickBtn.setAttribute('aria-pressed', String(state.sort === 'newest'));
  }

  els.cards.innerHTML = list.length
    ? list.map(renderCard).join('')
    : `<div class="state-box"><strong>${escapeHtml(t('emptyTitle'))}</strong><p>${escapeHtml(t('emptySub'))}</p></div>`;
}

function render() {
  if (!data) return;
  renderScene();
  renderCatalog();
}

function openCatalog(category = state.category) {
  state.category = category;
  state.catalogOpen = true;
  renderCatalog();
}

function resetFilters() {
  state.category = 'all';
  state.platform = 'all';
  state.language = 'all';
  state.verification = 'all';
  state.search = '';
  state.sort = 'featured';
  state.catalogOpen = false;
  els.search.value = '';
  els.clearSearch.hidden = true;
  updateSelects();
  render();
}

function openDetails(id) {
  const resource = data.resources.find((item) => item.id === id);
  if (!resource) return;
  const isNew = resource.addedAt === '2026-12-13';
  const newBadge = isNew ? `<span class="badge is-new">${escapeHtml(t('newBadge'))}</span>` : '';
  const family = resource.familyPreference === 'liked'
    ? `<span class="family-badge">${ICONS.heartSolid}${escapeHtml(preferenceLabel(data, resource.familyPreference, state.locale))}</span>`
    : '';
  const issues = (resource.verification.issues || []).length
    ? `<ul class="issue-list">${resource.verification.issues.map((issue) => `<li>${escapeHtml(pickText(issue))}</li>`).join('')}</ul>`
    : '';
  const sources = resource.sourceEvidence.map((source) => `<a class="url" href="${escapeAttr(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.label)} ↗</a>`).join(' ');
  els.modalBody.innerHTML = `
    <div class="detail-top">
      ${thumb(resource, 'detail-thumb')}
      <div>
        ${(newBadge || family) ? `<div class="badge-row">${newBadge}${family}</div>` : ''}
        <h2 id="detailHeading">${escapeHtml(pickText(resource.name))}</h2>
        <p class="detail-sub">${escapeHtml(pickText(resource.summary))}</p>
      </div>
    </div>
    <div class="facts">
      <div class="fact"><b>${escapeHtml(t('platformFact'))}</b>${escapeHtml(resource.platforms.map((item) => platformLabel(data, item, state.locale)).join(' / '))}</div>
      <div class="fact"><b>${escapeHtml(t('languageFact'))}</b>${escapeHtml(languageLabel(data, resource.contentLanguages, state.locale))}</div>
      <div class="fact"><b>${escapeHtml(t('pricingFact'))}</b>${escapeHtml(pickText(resource.pricing.note))}</div>
    </div>
    <section class="detail-section">
      <h3>${escapeHtml(t('parentGuidance'))}</h3>
      <p>${escapeHtml(pickText(resource.ageEvidence.parentGuidance))}</p>
      ${issues}
    </section>
    <div class="detail-cta">
      <a class="${actionClass(resource)}" href="${escapeAttr(entryHref(resource))}" target="_blank" rel="noopener noreferrer">${escapeHtml(actionLabel(resource))} ↗</a>
      <button type="button" class="ghost-btn" data-close-inside>${escapeHtml(t('close'))}</button>
    </div>
    <details class="archive-details">
      <summary>${escapeHtml(t('archiveSummary'))}</summary>
      <div class="archive-body">
        <p>${escapeHtml(pickText(resource.verification.observations))}</p>
        <p class="meta-line">${escapeHtml(pickText(resource.verification.device))} · ${escapeHtml(resource.verification.checkedAt)}</p>
        <p>${sources}</p>
      </div>
    </details>
  `;
  els.detailDialog.showModal();
}

function openAboutModal() {
  const points = UI_TEXT[state.locale].aboutPoints.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
  els.modalBody.innerHTML = `
    <h2 id="detailHeading">${escapeHtml(t('aboutTitle'))}</h2>
    <p class="detail-sub">${escapeHtml(t('aboutLead'))}</p>
    <ul class="guide-list">${points}</ul>
    <div class="detail-cta">
      <button type="button" class="ghost-btn" data-close-inside>${escapeHtml(t('close'))}</button>
    </div>
  `;
  els.detailDialog.showModal();
}

function bindEvents() {
  els.toggleParentNote.addEventListener('click', () => {
    const open = els.parentNote.hidden;
    els.parentNote.hidden = !open;
    els.toggleParentNote.setAttribute('aria-expanded', String(open));
  });
  els.jumpAllCatalog.addEventListener('click', () => {
    openCatalog('all');
    els.catalogWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  document.querySelectorAll('[data-scene]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.scene = btn.dataset.scene;
      renderScene();
    });
  });
  els.topicGrid.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-topic]');
    if (!btn) return;
    openCatalog(btn.dataset.topic);
    els.catalogWrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  els.newestQuickBtn.addEventListener('click', () => {
    state.sort = state.sort === 'newest' ? 'featured' : 'newest';
    els.sort.value = state.sort;
    renderCatalog();
  });
  els.platform.addEventListener('change', () => {
    state.platform = els.platform.value;
    openCatalog(state.category);
  });
  els.language.addEventListener('change', () => {
    state.language = els.language.value;
    openCatalog(state.category);
  });
  els.sort.addEventListener('change', () => {
    state.sort = els.sort.value;
    openCatalog(state.category);
  });
  els.search.addEventListener('input', () => {
    state.search = els.search.value;
    els.clearSearch.hidden = !state.search;
    if (state.search.trim()) {
      state.catalogOpen = true;
    }
    renderCatalog();
  });
  els.clearSearch.addEventListener('click', () => {
    state.search = '';
    els.search.value = '';
    els.clearSearch.hidden = true;
    renderCatalog();
  });
  els.resetTop.addEventListener('click', resetFilters);
  els.toggleFilters.addEventListener('click', () => {
    const nextOpen = els.filterPanel.hidden;
    els.filterPanel.hidden = !nextOpen;
    els.toggleFilters.setAttribute('aria-expanded', String(nextOpen));
  });
  els.gridView.addEventListener('click', () => { state.layout = 'grid'; renderCatalog(); });
  els.listView.addEventListener('click', () => { state.layout = 'list'; renderCatalog(); });
  els.zhSwitch.addEventListener('click', () => {
    state.locale = 'zh';
    hydrateStaticText();
    updateSelects();
    render();
  });
  els.enSwitch.addEventListener('click', () => {
    state.locale = 'en';
    hydrateStaticText();
    updateSelects();
    render();
  });
  document.addEventListener('click', (event) => {
    const detailBtn = event.target.closest('[data-detail]');
    if (detailBtn) { openDetails(detailBtn.dataset.detail); return; }
    const modalBtn = event.target.closest('[data-modal="about"]');
    if (modalBtn) { openAboutModal(); return; }
    if (event.target.closest('[data-close-inside]')) els.detailDialog.close();
  });
  els.closeDialog.addEventListener('click', () => els.detailDialog.close());
  els.detailDialog.addEventListener('click', (event) => {
    if (event.target === els.detailDialog) els.detailDialog.close();
  });
}

async function init() {
  hydrateStaticText();
  els.clearSearch.hidden = true;
  bindEvents();
  try {
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    data = await response.json();
    hydrateStaticText();
    updateSelects();
    render();
  } catch {
    els.sceneCards.innerHTML = `<div class="state-box"><strong>${escapeHtml(t('loadErrorTitle'))}</strong><p>${escapeHtml(t('loadErrorBody'))}</p></div>`;
  }
}

init();
