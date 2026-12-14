# 宝宝早教小站

> **直接打开在线网站使用**：https://ll96victor.github.io/baby-early-learning/

给不到两岁宝宝准备的家庭早教收藏站，中英文双语。

## 为什么建这个小站（家长笔记）

孩子还不到两岁，不喜欢用鼠标，所以用鼠标的游戏暂时排除。孩子喜欢看卡通/动漫人物，但不能看电视，因为电视动画每秒动画帧数太高，对不到两岁的孩子影响很大。之前玩过 BabySmash（随便敲键盘），玩了一段时间后就不太感兴趣了；也玩过 Lucas（Piano Phone 这类），孩子很喜欢点里面的人物或对应图案看它动，玩得挺不错，但玩久了也想换新鲜的。本来想过用 AI 自己做游戏，后来发现网上已经有不少人做得很好，直接把合适、好玩的收进这个自己的小站里就够用了。

- 在线网站：https://ll96victor.github.io/baby-early-learning/
- GitHub 仓库：https://github.com/ll96victor/baby-early-learning

## 功能特性

- 首屏聚焦「今天陪宝宝怎么玩？」三大场景切换（Lucas 动画系列 / 敲键盘玩（免鼠标）/ ✨ 最新收录），Lucas Baby Games 固定排在首位。
- 下半部分提供中文启蒙、音乐与跳舞、动物与涂鸦等主题卡片、搜索与按平台/语言/最新收录排序；GitHub 开源源码条目在网页端按钮低压弱化。
- 站内配图为本站原创绘本风 SVG 插画，中文 / English 双语切换完整。

## 快速开始

### 前置条件

- 一个现代浏览器（Chrome、Edge、Firefox、Safari 等）。
- 本地预览需要 Python 3 或 Node 18+，任选其一。

### 安装

直接访问线上网站，或把仓库克隆到本地：

```bash
git clone https://github.com/ll96victor/baby-early-learning.git
cd baby-early-learning
python -m http.server 8000
```

然后在浏览器打开：

```text
http://localhost:8000/
```

### 第一次运行

1. 打开首页，等待资源列表加载。
2. 确认第一条是 Lucas Baby Games，按钮显示“查看商店”。
3. 成功标志：页面显示全部资源（与 `data/resources.json` 一致），侧边栏有 9 个分类，搜索“随便敲键盘”能看到键盘类资源。

## 使用说明

### 搜索与筛选

- 你做什么：在顶部搜索框输入中文或英文名称、玩法或分类。
- 它做什么：按名称、说明、分类、学习重点和入口类型匹配，并叠加分类、平台、内容语言、验证状态筛选。
- 你看到什么：结果数量更新；有筛选时出现当前条件标签和“清除筛选”按钮。

### 列表与宫格

- 你做什么：点击结果区右上角的列表或宫格按钮。
- 它做什么：切换同一批资源的排列方式。
- 你看到什么：列表适合逐条读说明，宫格适合快速浏览插画和名称。

### 中文 / English 切换

- 你做什么：点击右上角“简中 / EN”。
- 它做什么：切换界面文案和资源的中英文说明。
- 你看到什么：界面语言变化，但每条资源的内容语言标签保持不变，避免把英文游戏误当成英语启蒙。

### 查看详情

- 你做什么：点击卡片中的“查看详情”。
- 它做什么：打开详情弹窗，说明入口类型、验证记录、异常或边界、标称年龄、家长建议和价格核查程度。
- 你看到什么：详情中的状态与卡片一致；“开始体验”只用于有直接网页入口的资源。

### 手机端

- 你做什么：点击搜索框旁的“筛选与排序”。
- 它做什么：展开筛选与排序面板。
- 你看到什么：可按平台、内容语言、验证状态和排序方式过滤，页面保持零横向溢出。

## 工作原理

1. 你打开网站，浏览器读取同一目录下的 `data/resources.json`。
2. 页面按分类、平台、内容语言、验证状态和搜索词筛选，再按精选、中文优先或名称排序。
3. 你点击入口按钮时，浏览器在新标签页打开第三方官方页面；本站不代理、不嵌入、不自动播放。
4. 你看到的是资源卡、详情弹窗和线上 README 中同一份数据生成的名单。

### 技术细节

- `data/resources.json` 是唯一资源事实源，包含全部资源、分类、入口类型、验证等级、家庭偏好、价格状态和来源。
- `assets/core.mjs` 是不依赖 DOM 的纯逻辑，浏览器、Node 测试和 README 生成脚本共用。
- `tools/validate.mjs` 校验数据契约；`tools/sync-readme.mjs` 生成 README 的资源清单并检查同步。
- 站点部署在 GitHub Pages，默认分支 `main`，发布目录为仓库根目录。

## 已知限制

- 第三方网页的声音、广告、地区限制和浏览器兼容性不受本站控制；标注“待验证”或“有异常记录”的条目必须按详情说明判断。
- “开发者标称年龄”不等于适龄保证；本站总范围写 0～3 岁，但不细分 0～1、1～2、2～3 岁，也不替家长判断某个孩子是否适合。
- 微软商店条目需要安装客户端，GitHub 源码项目通常需要本地运行；这些入口不是网页版游戏。
- 当前没有账号、收藏、评论、统计或后台，也没有自动抓取和资源健康检查。
- 站内插画是原创通用分类示意图，不是游戏官方截图；不提供、不搬运第三方封面素材。

## 项目结构

```text
baby-early-learning/
├── index.html                 # 页面骨架
├── assets/
│   ├── styles.css             # 设计 token 与响应式样式
│   ├── app.js                 # 读取数据、渲染、筛选与弹窗
│   └── core.mjs               # 浏览器与 Node 共用的纯逻辑
├── data/
│   └── resources.json         # 资源与分类的唯一事实源
├── tools/
│   ├── validate.mjs           # 数据契约校验
│   ├── sync-readme.mjs        # 生成 / 检查 README 资源清单
│   └── e2e_check.py           # Playwright 桌面与手机验收
├── tests/                     # Node 自动化测试
├── answers/                   # 每轮实施记录
├── README.md                  # 本文件
├── specs.md                   # 稳定需求与数据契约
├── project-achievements.md    # 项目成果记录
├── 宝宝早教资源库-CODEx入口说明.md
└── 宝宝早教资源库-维护与交接文档.md
```

## 配置与自定义

| 要改什么 | 改哪里 | 说明 |
|---|---|---|
| 增删资源、修改说明或状态 | `data/resources.json` 的 `resources` | 修改后必须运行数据校验、测试和 README 同步 |
| 分类名称、图标或说明 | `data/resources.json` 的 `categories` | `liked` 是派生分类，不能写进资源的 `categories` |
| 验证状态、入口类型、价格措辞 | `data/resources.json` 的 `taxonomy` | 页面、详情和 README 共用同一套文案 |
| 站点地址或仓库地址 | `data/resources.json` 的 `meta.repoUrl` / `meta.pagesUrl` | 同时更新 README 顶部的两个链接 |
| 配色、圆角、阴影、字号 | `assets/styles.css` 的 `:root` token | 组件只引用 token，不直接写具体色值 |

修改后的固定检查顺序：

```bash
node tools/validate.mjs
node --test
node tools/sync-readme.mjs --check
```

## 常见问题与排障

### 本地双击 `index.html` 看不到资源

- 原因：浏览器禁止 `file://` 页面直接读取本地 JSON。
- 解决：在项目目录运行 `python -m http.server 8000`，再打开 `http://localhost:8000/`。

### 线上更新后仍是旧内容

- 原因：GitHub Pages 构建有延迟，浏览器也可能缓存静态文件。
- 解决：等待一两分钟后强制刷新；仍未更新时查看仓库 Actions / Pages 的构建状态。

### 第三方页面没有声音或打不开

- 原因：第三方站点的自动播放限制、地区限制、广告拦截或浏览器兼容性。
- 解决：先换 Chrome 再试；仍不可用时以详情里的“验证记录”为准，不要据此认为本站故障。

## 资源清单

<!-- RESOURCE_TABLE_START -->
共 **23** 条收藏，最近更新 **2026-12-14**。

| 资源名称 | 在线网站 / 商店入口 | 开源 GitHub 仓库 | 语言 | 平台 | 简介 |
|---|---|---|---|---|---|
| Lucas Baby Games · 宝宝互动合集 | [查看商店](https://apps.microsoft.com/detail/9p1hfcfzmqz0) | — | 英文 | Windows 应用 | 钢琴、手机、小动物等低龄互动合集；宝宝很喜欢点里面的人物或图案看它动，玩得挺不错，但玩久了也想换新鲜的。 |
| Colors & Shapes · 颜色形状（Lucas 同系列） | [查看商店](https://apps.microsoft.com/detail/9nl6tnmj5sjs) | — | 英文 | Windows 应用 | Lucas & Friends 同系列，用温和动画带宝宝认颜色和形状；家长试玩过觉得不错，免费无广告。 |
| Drawing Games · 宝宝画画涂色（Lucas 同系列） | [查看商店](https://apps.microsoft.com/detail/9n0vsw3r1c51) | — | 无语言要求 | Windows 应用 | Lucas 同系列画画涂色，含自动上色和荧光画笔；免费无广告，主要靠鼠标点击选色和拖动涂画。 |
| Kids Music · 钢琴木琴小鼓（Lucas 同系列） | [查看官方页面](https://www.rvappstudios.com/kids-music-piano-xylo-drums-121.html) | — | 无语言要求 | 手机 / 平板 | Lucas 同系列乐器启蒙，点一点钢琴、木琴或小鼓就会出声；免费无广告，目前仅官网提供手机/平板版。 |
| Kids Toddler & Preschool Games · 幼儿启蒙（Lucas 同系列） | [查看商店](https://apps.microsoft.com/detail/9mtmjpxrz6gj) | — | 英文 | Windows 应用 | Lucas 同系列 15 合 1 低龄启蒙，包含颜色、形状、配对和涂色；免费无广告，主要靠鼠标点击或拖拽。 |
| Puzzle Kids · 动物形状拼图（Lucas 同系列） | [查看商店](https://apps.microsoft.com/detail/9pgdqz54sr89) | — | 无语言要求 | Windows 应用 | Lucas 同系列形状匹配与动物拼图，可调简单难度；免费无广告，需要鼠标拖拽拼块。 |
| Digital Dialects 中文动物卡片 | [开始体验](https://www.digitaldialects.com/Chinese/Animals.htm) | — | 中文 | 网页 | 点击动物卡片查看中文词语和发音；保存的是动物页直接入口。 |
| Foxy · 中文启蒙小天地 | [开始体验](https://wonghongwei.com/foxys-learning-patch/) | — | 中英 | 网页 | 动物、水果和日常物品的简单互动；官网提供简体中文，语音取决于系统 TTS。 |
| Animal Parade · 动物游行 | [开始体验](https://toddlerkeyboardgames.com/activity/animal-parade) | — | 英文 | 网页 | 按键盘任意键，蓝天绿草上会柔和冒出小猴子、企鹅等动物和爱心，数量多了旧的会慢慢淡出，游戏内无广告。 |
| Pinkalicious 舞蹈互动 | [开始体验](https://pbskids.org/games/play/pinkalicious-dance-game/78525) | — | 英文 | 网页 | 跟随角色动作和音乐做简单律动，英文内容。 |
| Pinkamusical 音乐花园 | [开始体验](https://pbskids.org/games/play/pinkamusical-garden/128160) | — | 英文 | 网页 | 点击花园中的元素，探索动画、声音和节奏。 |
| Tiny Hands Play · Peekaboo | [开始体验](https://tinyhandsplay.com/play/peekaboo) | — | 英文 | 网页 | 按键盘任意键，柔和绿底上会弹出小动物并可开关语音；画面安静，退出有二次确认防误触。 |
| TotType · 幼儿键盘游乐场 | [开始体验](https://tottype.com/) | — | 英文 | 网页 | 打开就能直接按任意键，出现手绘小猫和大字母并慢慢淡出；在 Chrome/Edge 点开始可全屏防误触，长按 Esc 退出。 |
| Alma 恐龙舞蹈 | [开始体验](https://pbskids.org/games/play/alma-dino-dance/1679815) | — | 英文 | 网页 | 和恐龙一起做舞蹈互动；完整舞蹈流程尚未验证。 |
| KeySplash / TinyFingers · 随便敲键盘 | — | [GitHub 仓库](https://github.com/smartexpert/tinyfingers) | 无语言要求 | 网页 / Windows 应用 | 键盘触发图案和小动画；README 声明单文件 HTML、可离线打开。 |
| Kids Keyboard Smash · 随便敲键盘 | — | [GitHub 仓库](https://github.com/mazelb/kids-keyboard-smash) | 无语言要求 | Windows 应用 | 开源单文件网页，按键盘就能出图形和声音；需要自己去 GitHub 下载 HTML 文件在浏览器打开。 |
| Chrome Music Lab 节奏 | [开始体验](https://musiclab.chromeexperiments.com/Rhythm/) | — | 无语言要求 | 网页 | 点节拍、听节奏变化；是音乐创作互动，不是角色跳舞。 |
| Daniel Tiger 跳舞派对 | [开始体验](https://pbskids.org/games/play/dance-party/86157) | — | 英文 | 网页 | 点击后看卡通角色跳舞，适合家长陪孩子一起模仿动作。 |
| Momo 中文童谣 | [开始体验](https://www.momochinese.com/) | — | 中文 | 网页 | 中文童谣和亲子跟唱内容；部分内容面向更大儿童。 |
| Bongo Cat · 敲鼓小猫 | [开始体验](https://bongo.cat/) | — | 英文 | 网页 | 打开就是小猫和邦戈鼓，按指定字母或数字键会让小猫拍鼓或弹琴；但乱敲未映射的键不会有反应。 |
| Tiny Dino 恐龙儿歌 | [开始体验](https://kids-storybook.com/games/tiny-dino) | — | 英文 | 网页 | 卡通恐龙配合英文歌曲做动作，屏幕显示歌词，适合亲子模仿。 |
| Owlie Boo · 按键动物 | [查看官方页面](https://owlieboo.com/) | — | 英文 | 网页 | 老牌幼儿按键站，需从首页点进 Stage 1 动物模式；但页面含 Google 广告位与 App 下载横幅，且游戏嵌在跨域框内。 |
| BabySmash · 随便敲键盘 | [查看官方页面](https://www.babysmash.com/) | — | 无语言要求 | Windows 应用 | 经典 Windows 乱敲键盘出图形和声音的小工具；我们玩过一段时间，后来宝宝不太感兴趣了。 |
<!-- RESOURCE_TABLE_END -->

## 收录标准与验证状态

- **三个分层**：精选（有本家庭明确的正面体验）、待验证（入口存在但关键体验未验证）、观察（有年龄、音频或兴趣方面的边界，不进入主推）。
- **验证状态与家庭偏好分开**：验证状态记录“家长实测 / 自动化测试 / 开发者声明 / 待验证 / 有异常记录”；家庭偏好记录“家庭喜欢 / 兴趣一般 / 未特别反馈”。自动化能启动不等于孩子喜欢。
- **入口类型**：开始体验（直接网页）、查看商店（需要安装）、查看项目（源码，通常需本地运行）、查看官方页面（可能含下载或试玩，需自行确认）。
- **语言两轴**：“中文启蒙 / 英文启蒙”表示存在词汇、发音或歌词等学习内容；“内容语言”只表示页面实际使用什么语言。英文游戏不会自动进入英文启蒙。
- **不收录**：需要账号或儿童个人信息的资源、无法确认来源的下载、需要绕过地区限制的内容、没有授权素材的封面抓取。
- **插画**：站内为原创通用分类示意图，不是官方封面，也不代表实际游戏画面。

## 版权与致谢

第三方资源的名称、内容与商标归各自权利人所有。本站只提供说明和官方入口链接，不托管、不复制、不内嵌第三方游戏。站内插画为本项目原创占位图，未使用第三方游戏截图或授权素材。

## 开发与验证

```bash
node tools/validate.mjs          # 数据契约
node --test                      # 排序、筛选、数据与 README 同步
python tools/e2e_check.py --base-url http://127.0.0.1:8000
```

真实浏览器验收覆盖桌面与手机视口、全部资源、Lucas 首位、入口按钮语义、分类、搜索、筛选、双语、列表 / 宫格、详情弹窗、横向溢出和控制台错误。

详细变更记录、发布方式与回滚说明见《宝宝早教资源库-维护与交接文档.md》。
