import {
  DEFAULT_STATE,
  activeFilterLabels,
  categoryById,
  categoryCount,
  dataCounts,
  entryDescription,
  entryHref,
  entryLabel,
  formatCount,
  languageLabel,
  pick,
  platformLabel,
  preferenceLabel,
  pricingLabel,
  selectResources,
  tierLabel,
  verificationDescription,
  verificationLabel
} from './core.mjs';

const UI = {
  zh: {
    brand: '宝宝早教资源库',
    brandSub: '0～3岁 · 家长精选',
    navGuide: '收录说明',
    navAbout: '关于本站',
    ageBadge: '0～3 岁家庭适用 · 家长陪同',
    platformLabel: '使用平台',
    languageLabel: '资源语言',
    verificationLabel: '验证状态',
    statusHelp: '怎么选的',
    headline: '为宝宝精选互动早教资源',
    introBody: '给不到两岁宝宝用的电脑早教小站：Lucas 排第一，不看高帧率电视，先收不用鼠标或家长能陪着点的低刺激资源。',
    parentNoteTitle: '为什么建这个小站（家长笔记）',
    parentNoteBody: '孩子还不到两岁，不喜欢用鼠标，所以用鼠标的游戏暂时排除。孩子喜欢看卡通/动漫人物，但不能看电视，因为电视动画每秒动画帧数太高，对不到两岁的孩子影响很大。之前玩过 BabySmash（随便敲键盘），玩了一段时间后就不太感兴趣了；也玩过 Lucas（Piano Phone 这类），孩子很喜欢点里面的人物或对应图案看它动，玩得挺不错，但玩久了也想换新鲜的。本来想过用 AI 自己做游戏，后来发现网上已经有不少人做得很好，直接把合适、好玩的收进这个自己的小站里就够用了。',
    newestQuick: '✨ 最新收录优先',
    newBadge: '新收录',
    parentTestedBadge: '家长玩过',
    archiveSummary: '核查档案与来源（给爱折腾的家长看）',
    resourceCount: '条家庭收藏',
    filterButton: '筛选与排序',
    reset: '清除筛选',
    resultTitle: '精选互动资源',
    sortLabel: '排序方式',
    viewAlbum: '画册',
    viewList: '列表',
    loading: '正在读取资源数据…',
    loadErrorTitle: '暂时无法读取资源数据',
    loadErrorBody: '请确认你是通过本地服务器或线上网址打开本站，而不是直接双击 HTML 文件。',
    retry: '重试',
    emptyTitle: '没有符合条件的资源',
    emptySub: '试试清除筛选条件，或者搜索其他名称。',
    detailTitle: '资源详情',
    viewDetail: '查看详情',
    close: '关闭',
    howToOpen: '如何打开',
    verificationRecord: '验证记录',
    ageEvidence: '开发者标称年龄与家长建议',
    providerClaim: '开发者标称',
    parentGuidance: '家长建议',
    learningFocus: '学习重点',
    source: '官方来源',
    platformFact: '平台',
    languageFact: '内容语言',
    categoryFact: '玩法分类',
    pricingFact: '价格',
    entryFact: '入口类型',
    checkedFact: '核查日期',
    issuesTitle: '已记录的边界或异常',
    noIssues: '暂无独立异常记录，仍需以验证说明为准。',
    boundaryPrefix: '家长留意：',
    moreIssues: '（另有 {n} 条边界见详情）',
    allPlatforms: '所有平台',
    allLanguages: '所有语言',
    allVerifications: '所有验证状态',
    sortFeatured: '精选优先',
    sortChinese: '中文优先',
    sortName: '名称排序',
    matches: '共 {n} 条',
    footerPrefix: '资源核查日期',
    footerIllustration: '插画为原创几何绘本示意图',
    footerHosting: '本站不托管第三方游戏',
    repoLink: 'GitHub 仓库与收录标准',
    curationTitle: '收录说明',
    curationIntro: '本站把“官方说法、自动化测试、家长亲测”当成不同等级的证据，并把“验证状态”与“家庭偏好”分开记录。',
    tiersTitle: '三个展示分层',
    verificationTitle: '验证状态',
    entryTypesTitle: '入口类型',
    ageScopeTitle: '年龄范围',
    illustrationTitle: '插画与版权',
    aboutTitle: '关于本站',
    aboutIntro: '这是一个面向 0～3 岁家庭的静态资源导航站：没有账号、数据库、后台、评论或跟踪脚本。',
    aboutPoints: [
      '采用精装绘本触感卡片排版：顶部书签式分类条，精选条目以主故事大卡呈现，其余条目双列画册或紧凑列表切换。',
      '手机端支持横向分类书签与折叠筛选面板，保持零横向溢出。',
      '网站与 GitHub README 的资源清单来自同一份 data/resources.json。',
      '外部链接在新标签页打开，本站不托管、不嵌入第三方游戏。'
    ],
    dataTitle: '数据与版本',
    techTitle: '技术说明',
    techBody: '纯静态 HTML/CSS/JavaScript，可直接部署到 GitHub Pages；资源数据由 data/resources.json 驱动，数据校验与 README 同步由 Node 脚本完成。',
    linkNote: '此链接会在新标签页打开第三方官方网站。本站不托管游戏、不自动播放声音，也不收集儿童语音或个人信息。',
    navResources: '站点特点'
  },
  en: {
    brand: 'Baby Early Learning Library',
    brandSub: 'Ages 0–3 · Parent curated',
    navGuide: 'Curation policy',
    navAbout: 'About this site',
    ageBadge: 'Ages 0–3 · Parent-guided play',
    platformLabel: 'Platform',
    languageLabel: 'Content language',
    verificationLabel: 'Verification',
    statusHelp: 'How to read the labels',
    headline: 'Gentle discoveries for little learners',
    introBody: 'A resource directory for families with children aged 0–3. Lucas comes first, Mandarin resources follow, and audio, loading and verification notes stay honest.',
    resourceCount: 'real entries · three tiers',
    filterButton: 'Filters & sort',
    reset: 'Clear filters',
    resultTitle: 'Curated interactive activities',
    sortLabel: 'Sort by',
    viewAlbum: 'Album',
    viewList: 'List',
    loading: 'Loading resource data…',
    loadErrorTitle: 'Resource data could not be loaded',
    loadErrorBody: 'Open the site through a local server or the live URL rather than double-clicking the HTML file.',
    retry: 'Try again',
    emptyTitle: 'No matching resources',
    emptySub: 'Clear the filters or try another search term.',
    detailTitle: 'Resource details',
    viewDetail: 'Details',
    close: 'Close',
    howToOpen: 'How to open it',
    verificationRecord: 'Verification record',
    ageEvidence: 'Provider age label and parent guidance',
    providerClaim: 'Provider label',
    parentGuidance: 'Parent guidance',
    learningFocus: 'Learning focus',
    source: 'Official sources',
    platformFact: 'Platform',
    languageFact: 'Content language',
    categoryFact: 'Activity',
    pricingFact: 'Pricing',
    entryFact: 'Entry type',
    checkedFact: 'Checked on',
    issuesTitle: 'Recorded limits or issues',
    noIssues: 'No separate issue is recorded; the verification note still applies.',
    boundaryPrefix: 'Parent note: ',
    moreIssues: ' (+{n} more in details)',
    allPlatforms: 'Any platform',
    allLanguages: 'Any language',
    allVerifications: 'Any verification state',
    sortFeatured: 'Featured first',
    sortChinese: 'Mandarin first',
    sortName: 'Name A–Z',
    matches: '{n} entries',
    footerPrefix: 'Resources checked on',
    footerIllustration: 'Original geometric picture-book illustrations',
    footerHosting: 'This site does not host third-party games',
    repoLink: 'GitHub repository and curation policy',
    curationTitle: 'Curation policy',
    curationIntro: 'Provider claims, automated tests and parent experience are different levels of evidence. Verification state and family preference are recorded separately.',
    tiersTitle: 'Three display tiers',
    verificationTitle: 'Verification states',
    entryTypesTitle: 'Entry types',
    ageScopeTitle: 'Age range',
    illustrationTitle: 'Illustrations and copyright',
    aboutTitle: 'About this site',
    aboutIntro: 'A static resource directory for families with children aged 0–3: no accounts, database, backend, comments or tracking scripts.',
    aboutPoints: [
      'Uses a picture-book tactile card layout: top bookmark category bar, a hero story card for featured picks, and 2-column album or compact list view.',
      'On mobile, filters collapse cleanly with zero horizontal overflow.',
      'The website and GitHub README use the same data/resources.json.',
      'External links open in a new tab; this site does not host or embed third-party games.'
    ],
    dataTitle: 'Data and version',
    techTitle: 'Technical note',
    techBody: 'Plain static HTML/CSS/JavaScript, deployable to GitHub Pages. Resource data is driven by data/resources.json; validation and README syncing run through Node scripts.',
    linkNote: 'This opens the third-party official website in a new tab. This site does not host games, auto-play audio or collect children’s voices or personal information.',
    navResources: 'Highlights'
  }
};

const ICONS = {
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 20s-7-4.2-7-9.2A4 4 0 0 1 12 7a4 4 0 0 1 7 3.8C19 15.8 12 20 12 20Z"/></svg>',
  speech: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 5h16v11H9l-5 4V5Z"/><path d="M8 9h8M8 12h5"/></svg>',
  letters: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 19 10 5h4l5 14M7.5 14h9"/></svg>',
  music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18V6l10-2v11"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/></svg>',
  keyboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M6 10h.01M9 10h.01M12 10h.01M15 10h.01M18 10h.01M7 14h10"/></svg>',
  paw: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="7" cy="9" r="2"/><circle cx="12" cy="7" r="2"/><circle cx="17" cy="9" r="2"/><path d="M7.5 17c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5c0 1.5-1.2 2.5-2.7 2.5-1 0-1.8-.5-2.3-.5s-1.3.5-2.3.5C7.7 19.5 7.5 18.5 7.5 17Z"/></svg>',
  palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 20a8 8 0 1 1 8-8c0 2.5-1.5 3-3 3h-2a2 2 0 0 0-1.5 3.3c.5.6.2 1.7-1.5 1.7Z"/><circle cx="8" cy="9" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="16" cy="9" r="1"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/></svg>',
  heartSolid: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.5-7.5-9.8A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 3.5c0 5.3-7.5 9.8-7.5 9.8Z"/></svg>'
};

/* Original geometric / papercut picture-book SVG illustrations (zero system Emoji, zero external images) */
const ILLUSTRATIONS = {
  lucas: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FDF0D3"/>
    <circle cx="94" cy="24" r="14" fill="#F6C873"/>
    <rect x="18" y="54" width="84" height="26" rx="5" fill="#FFFDF8" stroke="#36261B" stroke-width="2.4"/>
    <rect x="30" y="54" width="10" height="15" rx="2" fill="#36261B"/>
    <rect x="52" y="54" width="10" height="15" rx="2" fill="#36261B"/>
    <rect x="74" y="54" width="10" height="15" rx="2" fill="#36261B"/>
    <circle cx="44" cy="36" r="15" fill="#E06D44" stroke="#36261B" stroke-width="2.4"/>
    <polygon points="58,35 67,38 58,42" fill="#F6C873" stroke="#36261B" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="48" cy="33" r="2.3" fill="#36261B"/>
    <path d="M22 24c4-5 10-5 14 0" stroke="#4E7E63" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,
  foxy: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FCEAE2"/>
    <circle cx="24" cy="74" r="16" fill="#E8F2EB"/>
    <polygon points="34,26 48,40 32,48" fill="#E06D44" stroke="#36261B" stroke-width="2.2" stroke-linejoin="round"/>
    <polygon points="86,26 72,40 88,48" fill="#E06D44" stroke="#36261B" stroke-width="2.2" stroke-linejoin="round"/>
    <polygon points="32,42 88,42 60,74" fill="#E06D44" stroke="#36261B" stroke-width="2.4" stroke-linejoin="round"/>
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
    <circle cx="60" cy="50" r="22" fill="#FFFDF8" stroke="#36261B" stroke-width="2.4"/>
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
    <circle cx="60" cy="51" r="22" fill="#F29B4B" stroke="#36261B" stroke-width="2.4"/>
    <path d="M60 31v8M43 44l6 2M77 44l-6 2" stroke="#36261B" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="51" cy="49" r="2.4" fill="#36261B"/>
    <circle cx="69" cy="49" r="2.4" fill="#36261B"/>
    <ellipse cx="60" cy="58" rx="8" ry="6" fill="#FFFDF8"/>
    <polygon points="57,55 63,55 60,59" fill="#36261B"/>
    <circle cx="96" cy="24" r="4" fill="#4E7E63"/>
    <path d="M100 24V13l8-2v4" stroke="#36261B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  rhythm: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#EAEFF6"/>
    <rect x="24" y="42" width="72" height="30" rx="8" fill="#E06D44" stroke="#36261B" stroke-width="2.4"/>
    <ellipse cx="60" cy="42" rx="36" ry="9" fill="#FFFDF8" stroke="#36261B" stroke-width="2.4"/>
    <path d="M32 50l14 14 14-14 14 14 14-14" stroke="#FDF0D3" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="42" cy="22" r="5" fill="#4E7E63"/>
    <circle cx="60" cy="18" r="6" fill="#F29B4B"/>
    <circle cx="78" cy="22" r="5" fill="#4F6482"/>
  </svg>`,
  momo: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FBE9E8"/>
    <circle cx="41" cy="31" r="8" fill="#A97454" stroke="#36261B" stroke-width="2.2"/>
    <circle cx="79" cy="31" r="8" fill="#A97454" stroke="#36261B" stroke-width="2.2"/>
    <circle cx="60" cy="51" r="22" fill="#C48F6B" stroke="#36261B" stroke-width="2.4"/>
    <circle cx="51" cy="48" r="2.4" fill="#36261B"/>
    <circle cx="69" cy="48" r="2.4" fill="#36261B"/>
    <ellipse cx="60" cy="58" rx="9" ry="7" fill="#FFFDF8"/>
    <circle cx="60" cy="56" r="2.8" fill="#36261B"/>
    <path d="M22 26c5-4 11-4 15 0M84 72c5-4 11-4 15 0" stroke="#E06D44" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,
  alma: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#E8F2EB"/>
    <path d="M36 74c0-18 14-28 30-28h6V26c0-6 5-10 11-10s10 4 10 10c0 5-4 9-9 9h-4v23c0 9-7 16-16 16H36Z" fill="#4E7E63" stroke="#36261B" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="84" cy="24" r="2.2" fill="#36261B"/>
    <circle cx="48" cy="58" r="4" fill="#FDF0D3"/>
    <circle cx="60" cy="55" r="3" fill="#FDF0D3"/>
    <polygon points="28,22 31,29 38,30 33,35 34,42 28,38 22,42 23,35 18,30 25,29" fill="#F29B4B"/>
  </svg>`,
  pink: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FBE9E8"/>
    <polygon points="30,30 56,48 30,66" fill="#E06D44" stroke="#36261B" stroke-width="2.4" stroke-linejoin="round"/>
    <polygon points="90,30 64,48 90,66" fill="#E06D44" stroke="#36261B" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="60" cy="48" r="9" fill="#FFFDF8" stroke="#36261B" stroke-width="2.4"/>
    <circle cx="30" cy="20" r="3.5" fill="#F29B4B"/>
    <circle cx="92" cy="22" r="4" fill="#4E7E63"/>
    <circle cx="60" cy="78" r="3.5" fill="#4F6482"/>
  </svg>`,
  garden: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FDF0D3"/>
    <path d="M60 50v30" stroke="#4E7E63" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="48" cy="68" rx="10" ry="5" transform="rotate(-22 48 68)" fill="#4E7E63" stroke="#36261B" stroke-width="2"/>
    <circle cx="60" cy="24" r="9" fill="#FFFDF8" stroke="#36261B" stroke-width="2"/>
    <circle cx="76" cy="36" r="9" fill="#FFFDF8" stroke="#36261B" stroke-width="2"/>
    <circle cx="70" cy="52" r="9" fill="#FFFDF8" stroke="#36261B" stroke-width="2"/>
    <circle cx="50" cy="52" r="9" fill="#FFFDF8" stroke="#36261B" stroke-width="2"/>
    <circle cx="44" cy="36" r="9" fill="#FFFDF8" stroke="#36261B" stroke-width="2"/>
    <circle cx="60" cy="39" r="9" fill="#E06D44" stroke="#36261B" stroke-width="2.2"/>
  </svg>`,
  tiny: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#E8F2EB"/>
    <rect x="36" y="34" width="38" height="38" rx="14" fill="#4E7E63" stroke="#36261B" stroke-width="2.4"/>
    <polygon points="36,42 26,38 36,52" fill="#F29B4B" stroke="#36261B" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="36,56 26,54 36,66" fill="#F29B4B" stroke="#36261B" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="59" cy="46" r="2.6" fill="#FFFDF8"/>
    <path d="M53 56c4 3 10 3 14 0" stroke="#FFFDF8" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="90" cy="30" r="4.5" fill="#E06D44"/>
    <path d="M94.5 30V18l9-2v4" stroke="#36261B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  smash: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#EAEFF6"/>
    <rect x="20" y="38" width="24" height="24" rx="5" fill="#FFFDF8" stroke="#36261B" stroke-width="2.4"/>
    <rect x="48" y="32" width="24" height="24" rx="5" fill="#E06D44" stroke="#36261B" stroke-width="2.4"/>
    <rect x="76" y="40" width="24" height="24" rx="5" fill="#F29B4B" stroke="#36261B" stroke-width="2.4"/>
    <circle cx="32" cy="22" r="4" fill="#4E7E63"/>
    <polygon points="88,18 93,26 83,26" fill="#4F6482"/>
    <path d="M26 76h68" stroke="#36261B" stroke-width="2.4" stroke-linecap="round"/>
  </svg>`,
  keyboardsmash: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#E8F2EB"/>
    <rect x="18" y="34" width="84" height="40" rx="8" fill="#FFFDF8" stroke="#36261B" stroke-width="2.4"/>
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
    <circle cx="42" cy="48" r="18" fill="#E06D44" stroke="#36261B" stroke-width="2.4"/>
    <rect x="54" y="34" width="28" height="28" rx="6" fill="#4E7E63" stroke="#36261B" stroke-width="2.4"/>
    <polygon points="74,22 96,60 52,60" fill="#F29B4B" stroke="#36261B" stroke-width="2.4" stroke-linejoin="round"/>
  </svg>`,
  'tiny-hands-peekaboo': `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#E6F2E9"/>
    <circle cx="60" cy="48" r="24" fill="#FFFDF8" stroke="#36261B" stroke-width="2.4"/>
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
    <path d="M36 52c0-14 10-24 24-24s24 10 24 24v6H36v-6Z" fill="#FFFDF8" stroke="#36261B" stroke-width="2.4"/>
    <polygon points="38,34 44,20 52,30" fill="#FFFDF8" stroke="#36261B" stroke-width="2.4" stroke-linejoin="round"/>
    <polygon points="82,34 76,20 68,30" fill="#FFFDF8" stroke="#36261B" stroke-width="2.4" stroke-linejoin="round"/>
    <circle cx="52" cy="43" r="2.6" fill="#36261B"/>
    <circle cx="68" cy="43" r="2.6" fill="#36261B"/>
    <rect x="28" y="58" width="26" height="20" rx="5" fill="#E06D44" stroke="#36261B" stroke-width="2.4"/>
    <rect x="66" y="58" width="26" height="20" rx="5" fill="#4E7E63" stroke="#36261B" stroke-width="2.4"/>
  </svg>`,
  'owlie-boo': `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#E9EEF6"/>
    <rect x="38" y="24" width="44" height="50" rx="22" fill="#8C6D56" stroke="#36261B" stroke-width="2.4"/>
    <circle cx="51" cy="43" r="8" fill="#FFFDF8" stroke="#36261B" stroke-width="2"/>
    <circle cx="69" cy="43" r="8" fill="#FFFDF8" stroke="#36261B" stroke-width="2"/>
    <circle cx="51" cy="43" r="3" fill="#36261B"/>
    <circle cx="69" cy="43" r="3" fill="#36261B"/>
    <polygon points="60,48 56,55 64,55" fill="#F29B4B" stroke="#36261B" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="60" cy="64" rx="11" ry="8" fill="#FAF1E0"/>
  </svg>`,
  'animal-parade': `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#E4F2F8"/>
    <rect y="64" width="120" height="32" fill="#DCECD9"/>
    <circle cx="42" cy="52" r="15" fill="#F29B4B" stroke="#36261B" stroke-width="2.4"/>
    <circle cx="29" cy="48" r="5" fill="#F29B4B" stroke="#36261B" stroke-width="2"/>
    <circle cx="55" cy="48" r="5" fill="#F29B4B" stroke="#36261B" stroke-width="2"/>
    <circle cx="38" cy="50" r="2.2" fill="#36261B"/>
    <circle cx="46" cy="50" r="2.2" fill="#36261B"/>
    <circle cx="80" cy="54" r="13" fill="#4F6482" stroke="#36261B" stroke-width="2.4"/>
    <ellipse cx="80" cy="57" rx="7" ry="8" fill="#FFFDF8"/>
    <circle cx="77" cy="52" r="2" fill="#36261B"/>
    <circle cx="83" cy="52" r="2" fill="#36261B"/>
  </svg>`,
  'lucas-toddler-games': `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#E6F4EA"/>
    <rect x="22" y="24" width="32" height="32" rx="8" fill="#E06D44" stroke="#36261B" stroke-width="2.4"/>
    <circle cx="38" cy="40" r="8" fill="#FFFDF8"/>
    <circle cx="80" cy="40" r="16" fill="#F29B4B" stroke="#36261B" stroke-width="2.4"/>
    <polygon points="80,31 88,47 72,47" fill="#FFFDF8"/>
    <rect x="34" y="64" width="52" height="12" rx="6" fill="#4E7E63" stroke="#36261B" stroke-width="2"/>
  </svg>`,
  'lucas-drawing': `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FCEAE2"/>
    <rect x="24" y="22" width="72" height="52" rx="8" fill="#FFFDF8" stroke="#36261B" stroke-width="2.4"/>
    <path d="M36 58c8-16 18-16 24 0s16 16 24 0" stroke="#E06D44" stroke-width="4" stroke-linecap="round"/>
    <circle cx="44" cy="36" r="5" fill="#4E7E63"/>
    <circle cx="62" cy="34" r="5" fill="#F29B4B"/>
  </svg>`,
  'lucas-puzzle': `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#E6EEF8"/>
    <rect x="24" y="24" width="34" height="48" rx="8" fill="#4F6482" stroke="#36261B" stroke-width="2.4"/>
    <circle cx="58" cy="48" r="8" fill="#4F6482"/>
    <rect x="62" y="24" width="34" height="48" rx="8" fill="#F29B4B" stroke="#36261B" stroke-width="2.4"/>
    <circle cx="62" cy="48" r="7" fill="#E6EEF8"/>
  </svg>`,
  'lucas-music': `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FDF0D3"/>
    <rect x="20" y="34" width="44" height="36" rx="6" fill="#FFFDF8" stroke="#36261B" stroke-width="2.4"/>
    <path d="M34 34v36M49 34v36" stroke="#36261B" stroke-width="2"/>
    <rect x="30" y="34" width="7" height="20" rx="2" fill="#36261B"/>
    <rect x="45" y="34" width="7" height="20" rx="2" fill="#36261B"/>
    <ellipse cx="86" cy="54" rx="16" ry="12" fill="#E06D44" stroke="#36261B" stroke-width="2.4"/>
    <ellipse cx="86" cy="48" rx="16" ry="6" fill="#FFFDF8" stroke="#36261B" stroke-width="2"/>
  </svg>`,
  tottype: `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
    <rect width="120" height="96" fill="#FAF1E0"/>
    <rect x="20" y="24" width="80" height="48" rx="10" fill="#FFFDF8" stroke="#36261B" stroke-width="2.4"/>
    <rect x="30" y="34" width="24" height="24" rx="6" fill="#E06D44" stroke="#36261B" stroke-width="2"/>
    <path d="M42 40v12M36 46h12" stroke="#FFFDF8" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="76" cy="46" r="13" fill="#F29B4B" stroke="#36261B" stroke-width="2"/>
    <polygon points="66,37 69,28 75,35" fill="#F29B4B" stroke="#36261B" stroke-width="2" stroke-linejoin="round"/>
    <polygon points="86,37 83,28 77,35" fill="#F29B4B" stroke="#36261B" stroke-width="2" stroke-linejoin="round"/>
  </svg>`
};

const FALLBACK_ILLUSTRATION = `<svg viewBox="0 0 120 96" fill="none" aria-hidden="true">
  <rect width="120" height="96" fill="#FAF1E0"/>
  <rect x="26" y="22" width="68" height="52" rx="8" fill="#FFFDF8" stroke="#36261B" stroke-width="2.4"/>
  <circle cx="48" cy="46" r="10" fill="#E06D44"/>
  <rect x="64" y="38" width="18" height="18" rx="4" fill="#4E7E63"/>
</svg>`;

const els = {
  categories: document.getElementById('categories'),
  platform: document.getElementById('platform'),
  language: document.getElementById('language'),
  verification: document.getElementById('verification'),
  sort: document.getElementById('sort'),
  search: document.getElementById('search'),
  clearSearch: document.getElementById('clearSearch'),
  resetTop: document.getElementById('resetTop'),
  toggleFilters: document.getElementById('toggleFilters'),
  filterPanel: document.getElementById('filterPanel'),
  cards: document.getElementById('cards'),
  resultCount: document.getElementById('resultCount'),
  categoryHint: document.getElementById('categoryHint'),
  activeFilters: document.getElementById('activeFilters'),
  listView: document.getElementById('listView'),
  gridView: document.getElementById('gridView'),
  allCount: document.getElementById('allCount'),
  footerMeta: document.getElementById('footerMeta'),
  repoLink: document.getElementById('repoLink'),
  detailDialog: document.getElementById('detailDialog'),
  modalBody: document.getElementById('modalBody'),
  closeDialog: document.getElementById('closeDialog'),
  zhSwitch: document.getElementById('zhSwitch'),
  enSwitch: document.getElementById('enSwitch')
};

const state = { ...DEFAULT_STATE, layout: 'grid' };
let data = null;
let optionsLocale = null;

function t(key) {
  return UI[state.locale][key] || key;
}

function pickText(value) {
  return pick(value, state.locale);
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}

function escapeAttr(value) {
  return escapeHtml(value);
}

function statusClass(status) {
  return {
    family_tested: 'status-ok',
    agent_tested: 'status-info',
    developer_claimed: 'status-neutral',
    pending: 'status-pending',
    issue_reported: 'status-warning'
  }[status] || 'status-pending';
}

function thumb(resource, extra = '') {
  const svg = ILLUSTRATIONS[resource.id] || FALLBACK_ILLUSTRATION;
  return `<div class="thumb ${extra}">${svg}</div>`;
}

function categoryNames(resource) {
  return resource.categories.map((id) => pickText(categoryById(data.categories, id).name));
}

function hydrateStaticText() {
  document.documentElement.lang = state.locale === 'zh' ? 'zh-CN' : 'en';
  document.title = `${pickText(data.meta.siteName)} · ${pickText(data.meta.tagline)}`;
  const description = document.querySelector('meta[name="description"]');
  if (description) {
    const count = data?.resources?.length ?? 19;
    description.content = state.locale === 'zh'
      ? `面向 0～3 岁家庭的早教互动资源导航：${count} 条真实入口、双语说明、验证状态与家庭反馈。`
      : `An early-learning resource directory for families with children aged 0–3: ${count} real entries, bilingual notes, verification states and family feedback.`;
  }
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  els.search.placeholder = state.locale === 'zh'
    ? '搜索中文儿歌、Lucas、随便敲键盘…'
    : 'Search titles, songs, animals, keyboard…';
  els.zhSwitch.classList.toggle('active', state.locale === 'zh');
  els.enSwitch.classList.toggle('active', state.locale === 'en');
  els.zhSwitch.setAttribute('aria-pressed', String(state.locale === 'zh'));
  els.enSwitch.setAttribute('aria-pressed', String(state.locale === 'en'));

  const counts = dataCounts(data);
  els.allCount.textContent = counts.total;
  els.footerMeta.textContent = `${t('footerPrefix')} ${data.meta.auditedAt} · ${t('footerIllustration')} · ${t('footerHosting')}`;
  els.repoLink.textContent = t('repoLink');
  els.repoLink.href = data.meta.repoUrl;
}

function mountCategories() {
  els.categories.innerHTML = data.categories.map((category) => `
    <button class="cat-btn" type="button" data-cat="${escapeAttr(category.id)}" aria-pressed="false">
      <span class="cat-ico" aria-hidden="true">${ICONS[category.icon] || ICONS.grid}</span>
      <span class="cat-name">${escapeHtml(pickText(category.name))}</span>
      <span class="cat-num">${categoryCount(data.resources, category.id)}</span>
    </button>
  `).join('');
}

function updateCategories() {
  document.querySelectorAll('[data-cat]').forEach((button) => {
    const category = categoryById(data.categories, button.dataset.cat);
    const active = state.category === category.id;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
    const name = button.querySelector('.cat-name');
    if (name) name.textContent = pickText(category.name);
    const count = button.querySelector('.cat-num');
    if (count) count.textContent = categoryCount(data.resources, category.id);
  });
}

function selectOptions(entries) {
  return entries.map(([value, label]) => `<option value="${escapeAttr(value)}">${escapeHtml(label)}</option>`).join('');
}

function updateSelects() {
  if (optionsLocale !== state.locale) {
    els.platform.innerHTML = selectOptions([
      ['all', t('allPlatforms')],
      ...Object.entries(data.taxonomy.platforms).map(([id, item]) => [id, pickText(item.label)])
    ]);
    els.language.innerHTML = selectOptions([
      ['all', t('allLanguages')],
      ...['zh', 'en', 'zh-en', 'none'].map((id) => [id, pickText(data.taxonomy.languages[id].label)])
    ]);
    els.verification.innerHTML = selectOptions([
      ['all', t('allVerifications')],
      ...Object.entries(data.taxonomy.verification).map(([id, item]) => [id, pickText(item.label)])
    ]);
    els.sort.innerHTML = selectOptions([
      ['featured', t('sortFeatured')],
      ['chinese', t('sortChinese')],
      ['name', t('sortName')]
    ]);
    optionsLocale = state.locale;
  }
  els.platform.value = state.platform;
  els.language.value = state.language;
  els.verification.value = state.verification;
  els.sort.value = state.sort;
  const newestQuickBtn = document.getElementById('newestQuickBtn');
  if (newestQuickBtn) {
    newestQuickBtn.classList.toggle('active', state.sort === 'newest');
    newestQuickBtn.setAttribute('aria-pressed', String(state.sort === 'newest'));
  }
}

function renderCard(resource) {
  const href = entryHref(resource);
  const platforms = resource.platforms.map((id) => platformLabel(data, id, state.locale)).join(' / ');
  const isHero = resource.tier === 'featured' && state.layout === 'grid';
  const isNew = resource.addedAt === '2026-12-13';
  const newBadge = isNew ? `<span class="badge is-new">${escapeHtml(t('newBadge'))}</span>` : '';
  const family = resource.familyPreference === 'liked'
    ? `<span class="family-badge">${ICONS.heartSolid}${escapeHtml(preferenceLabel(data, resource.familyPreference, state.locale))}</span>`
    : (resource.verification.status === 'family_tested'
      ? `<span class="badge">${escapeHtml(t('parentTestedBadge'))}</span>`
      : '');
  const issues = resource.verification.issues || [];
  const issueNote = issues.length
    ? `<p class="card-note">${escapeHtml(pickText(issues[0]))}</p>`
    : '';

  return `<article class="resource-card${isHero ? ' is-featured-hero' : ''}" data-id="${escapeAttr(resource.id)}">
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
        <a class="primary" href="${escapeAttr(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(entryLabel(data, resource, state.locale))} ↗</a>
        <button type="button" class="secondary-link" data-detail="${escapeAttr(resource.id)}">${escapeHtml(t('viewDetail'))}</button>
      </div>` : ''}
    </div>
    ${state.layout !== 'grid' ? `<div class="card-actions">
      <a class="primary" href="${escapeAttr(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(entryLabel(data, resource, state.locale))} ↗</a>
      <button type="button" class="secondary-link" data-detail="${escapeAttr(resource.id)}">${escapeHtml(t('viewDetail'))}</button>
    </div>` : ''}
  </article>`;
}

function updateCategoryHint() {
  if (state.category === 'all') {
    els.categoryHint.hidden = true;
    els.categoryHint.textContent = '';
    return;
  }
  const category = categoryById(data.categories, state.category);
  els.categoryHint.hidden = false;
  els.categoryHint.textContent = pickText(category.description);
}

function updateActiveFilters() {
  const labels = activeFilterLabels(data, state, state.locale);
  const hasFilters = labels.length > 0;
  els.activeFilters.classList.toggle('visible', hasFilters);
  els.activeFilters.innerHTML = hasFilters
    ? labels.map((label) => `<span>${escapeHtml(label)}</span>`).join('')
      + `<button class="reset-link" type="button" data-reset-filters>${escapeHtml(t('reset'))} ×</button>`
    : '';
}

function updateViewSwitch() {
  const isList = state.layout === 'list';
  els.listView.classList.toggle('active', isList);
  els.gridView.classList.toggle('active', !isList);
  els.listView.setAttribute('aria-pressed', String(isList));
  els.gridView.setAttribute('aria-pressed', String(!isList));
}

function emptyState() {
  return `<div class="state-box">
    <svg class="state-svg" viewBox="0 0 84 72" fill="none" aria-hidden="true">
      <rect x="10" y="14" width="64" height="44" rx="8" fill="#FAF1E0" stroke="#36261B" stroke-width="2.2"/>
      <path d="M42 16v40" stroke="#36261B" stroke-width="2"/>
      <circle cx="52" cy="36" r="11" fill="#FFFDF8" stroke="#E06D44" stroke-width="2.5"/>
      <path d="m60 44 9 9" stroke="#E06D44" stroke-width="3" stroke-linecap="round"/>
    </svg>
    <strong>${escapeHtml(t('emptyTitle'))}</strong>
    <p>${escapeHtml(t('emptySub'))}</p>
    <button class="ghost-btn" type="button" data-reset-filters>${escapeHtml(t('reset'))}</button>
  </div>`;
}

function render() {
  if (!data) return;
  hydrateStaticText();
  updateCategories();
  updateSelects();
  const list = selectResources(data, state, state.locale);
  els.cards.className = `resource-list${state.layout === 'grid' ? ' grid' : ''}`;
  els.cards.innerHTML = list.length ? list.map(renderCard).join('') : emptyState();
  els.resultCount.textContent = formatCount(t('matches'), list.length);
  els.clearSearch.classList.toggle('visible', Boolean(state.search));
  updateCategoryHint();
  updateActiveFilters();
  updateViewSwitch();
}

function resetFilters() {
  state.category = 'all';
  state.platform = 'all';
  state.language = 'all';
  state.verification = 'all';
  state.search = '';
  state.sort = 'featured';
  els.search.value = '';
  render();
}

function loadError(error) {
  console.error(error);
  els.cards.className = 'resource-list';
  els.cards.innerHTML = `<div class="state-box">
    <svg class="state-svg" viewBox="0 0 84 72" fill="none" aria-hidden="true">
      <rect x="14" y="12" width="56" height="48" rx="8" fill="#FBE9E8" stroke="#A4444C" stroke-width="2.2"/>
      <path d="M42 26v14M42 46v2" stroke="#A4444C" stroke-width="3" stroke-linecap="round"/>
    </svg>
    <strong>${escapeHtml(t('loadErrorTitle'))}</strong>
    <p>${escapeHtml(t('loadErrorBody'))}</p>
    <button class="primary" type="button" data-retry>${escapeHtml(t('retry'))}</button>
  </div>`;
}

function openDetails(id) {
  const resource = data.resources.find((item) => item.id === id);
  if (!resource) return;
  const isNew = resource.addedAt === '2026-12-13';
  const newBadge = isNew ? `<span class="badge is-new">${escapeHtml(t('newBadge'))}</span>` : '';
  const family = resource.familyPreference === 'liked'
    ? `<span class="family-badge">${ICONS.heartSolid}${escapeHtml(preferenceLabel(data, resource.familyPreference, state.locale))}</span>`
    : '';
  const issues = resource.verification.issues.length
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
      <a class="primary" href="${escapeAttr(entryHref(resource))}" target="_blank" rel="noopener noreferrer">${escapeHtml(entryLabel(data, resource, state.locale))} ↗</a>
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

function openInfoModal(type) {
  if (type === 'curation') {
    const tiers = Object.entries(data.taxonomy.tiers).map(([, item]) => `<li><b>${escapeHtml(pickText(item.label))}</b> — ${escapeHtml(pickText(item.description))}</li>`).join('');
    const verifications = Object.entries(data.taxonomy.verification).map(([, item]) => `<li><b>${escapeHtml(pickText(item.label))}</b> — ${escapeHtml(pickText(item.description))}</li>`).join('');
    const entries = Object.entries(data.taxonomy.entryTypes).map(([, item]) => `<li><b>${escapeHtml(pickText(item.label))}</b> — ${escapeHtml(pickText(item.description))}</li>`).join('');
    els.modalBody.innerHTML = `
      <h2 id="detailHeading">${escapeHtml(t('curationTitle'))}</h2>
      <p class="detail-sub">${escapeHtml(t('curationIntro'))}</p>
      <section class="detail-section"><h3>${escapeHtml(t('ageScopeTitle'))}</h3><p>${escapeHtml(pickText(data.meta.ageScope))}</p></section>
      <section class="detail-section"><h3>${escapeHtml(t('tiersTitle'))}</h3><ul class="curation-list">${tiers}</ul></section>
      <section class="detail-section"><h3>${escapeHtml(t('verificationTitle'))}</h3><ul class="curation-list">${verifications}</ul></section>
      <section class="detail-section"><h3>${escapeHtml(t('entryTypesTitle'))}</h3><ul class="curation-list">${entries}</ul></section>
      <section class="detail-section"><h3>${escapeHtml(t('illustrationTitle'))}</h3><p>${escapeHtml(pickText(data.meta.illustrationNotice))}</p></section>
      <div class="detail-cta"><button type="button" class="primary" data-close-inside>${escapeHtml(t('close'))}</button></div>
    `;
  } else {
    els.modalBody.innerHTML = `
      <h2 id="detailHeading">${escapeHtml(t('aboutTitle'))}</h2>
      <p class="detail-sub">${escapeHtml(t('aboutIntro'))}</p>
      <section class="detail-section"><h3>${escapeHtml(t('navResources'))}</h3><ul class="curation-list">${UI[state.locale].aboutPoints.map((point) => `<li>${escapeHtml(point)}</li>`).join('')}</ul></section>
      <section class="detail-section"><h3>${escapeHtml(t('dataTitle'))}</h3><p>${escapeHtml(t('techBody'))}</p><p class="meta-line">schema v${escapeHtml(data.meta.schemaVersion)} · v${escapeHtml(data.meta.version)} · ${escapeHtml(data.meta.auditedAt)}</p></section>
      <section class="detail-section"><h3>${escapeHtml(t('source'))}</h3><p><a class="url" href="${escapeAttr(data.meta.repoUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(data.meta.repoUrl)} ↗</a></p><p><a class="url" href="${escapeAttr(data.meta.pagesUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(data.meta.pagesUrl)} ↗</a></p></section>
      <div class="detail-cta"><button type="button" class="primary" data-close-inside>${escapeHtml(t('close'))}</button></div>
    `;
  }
  els.detailDialog.showModal();
}

function bindEvents() {
  const newestQuickBtn = document.getElementById('newestQuickBtn');
  if (newestQuickBtn) {
    newestQuickBtn.addEventListener('click', () => {
      state.sort = state.sort === 'newest' ? 'featured' : 'newest';
      els.sort.value = state.sort;
      newestQuickBtn.classList.toggle('active', state.sort === 'newest');
      newestQuickBtn.setAttribute('aria-pressed', String(state.sort === 'newest'));
      render();
    });
  }
  els.search.addEventListener('input', (event) => {
    state.search = event.target.value;
    render();
  });
  els.clearSearch.addEventListener('click', () => {
    state.search = '';
    els.search.value = '';
    render();
    els.search.focus();
  });
  els.resetTop.addEventListener('click', resetFilters);
  els.toggleFilters.addEventListener('click', () => {
    const isOpen = els.filterPanel.classList.toggle('open');
    els.toggleFilters.setAttribute('aria-expanded', String(isOpen));
  });
  for (const key of ['platform', 'language', 'verification', 'sort']) {
    els[key].addEventListener('change', (event) => {
      state[key] = event.target.value;
      render();
    });
  }
  els.listView.addEventListener('click', () => {
    state.layout = 'list';
    render();
  });
  els.gridView.addEventListener('click', () => {
    state.layout = 'grid';
    render();
  });
  els.zhSwitch.addEventListener('click', () => {
    state.locale = 'zh';
    render();
  });
  els.enSwitch.addEventListener('click', () => {
    state.locale = 'en';
    render();
  });
  els.closeDialog.addEventListener('click', () => els.detailDialog.close());
  els.detailDialog.addEventListener('click', (event) => {
    if (event.target === els.detailDialog) els.detailDialog.close();
  });
  document.addEventListener('click', (event) => {
    const target = event.target;
    const category = target.closest('[data-cat]');
    if (category) {
      state.category = category.dataset.cat;
      render();
      return;
    }
    if (target.closest('[data-reset-filters]')) {
      resetFilters();
      return;
    }
    if (target.closest('[data-retry]')) {
      window.location.reload();
      return;
    }
    const detail = target.closest('[data-detail]');
    if (detail) {
      openDetails(detail.dataset.detail);
      return;
    }
    const modal = target.closest('[data-modal]');
    if (modal) {
      openInfoModal(modal.dataset.modal);
      return;
    }
    if (target.closest('[data-close-inside]')) {
      els.detailDialog.close();
    }
  });
}

async function loadData() {
  const response = await fetch('./data/resources.json', { cache: 'no-store' });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function init() {
  bindEvents();
  try {
    data = await loadData();
  } catch (error) {
    loadError(error);
    return;
  }
  mountCategories();
  render();
}

init();
