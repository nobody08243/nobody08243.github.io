/* ============================================================
   nobody08243 模组数据 —— 以后加新模组，只改这个文件！
   ------------------------------------------------------------
   方法：复制下面任意一个 { ... } 块，粘贴到数组里，
   改掉字段即可。卡片、搜索、分类筛选、对比表、详情弹窗
   全部会自动生成，不用碰 index.html。

   字段说明：
   id          唯一标识（英文小写，连字符分隔）
   name        模组名
   repo        GitHub 仓库名（用来自动读取最新版本号；
               没有仓库就填 ""，版本号会显示 fallbackVersion）
   category    分类：client=客户端 / server=服务端 / carpet=Carpet
               （新分类也可以直接写，筛选按钮会自动出现）
   cover       封面图 URL（不填则自动用仓库 docs/cover.png；
               仓库里没有封面时退回下面的 icon 动画）
   icon        无封面时的卡片头图动画：keyboard / cube / ghost / box
   accent      主题色（十六进制）
   mc          支持的 Minecraft 版本（展示用）
   side        运行端展示文字 { zh, en }
   deps        依赖展示文字 { zh, en }
   fallbackVersion  读不到 GitHub 时显示的版本号
   tagline     一句话介绍 { zh, en }
   description 详细介绍 { zh, en }
   features    功能列表 { zh: [...], en: [...] }
   tags        搜索关键词（中英文都放，方便搜到）
   featured    true = 排在最前面并带「主推」角标
   ============================================================ */

const MODS = [
  {
    id: "keybind-overview",
    name: "Keybind Overview",
    repo: "keybind-overview",
    category: "client",
    icon: "keyboard",
    accent: "#57d977",
    mc: "1.21.11",
    side: { zh: "客户端", en: "Client-side" },
    deps: { zh: "Mod Menu · Java 21+", en: "Mod Menu · Java 21+" },
    fallbackVersion: "v1.6.6",
    featured: true,
    tagline: {
      zh: "大整合包的按键管家：冲突分级，而不是一律标红",
      en: "A keybinding manager for big modpacks: graded conflicts, not everything red"
    },
    description: {
      zh: "把所有模组的按键按模组分组列出来，冲突分成 HARD / POTENTIAL / SOFT 三级；键盘和鼠标图上一眼看清谁占了哪个键，还能找空键、存配置档案。共存目录让确认能共存的功能对不再误报冲突，还能分享给别人。",
      en: "Every mod's bindings grouped by mod, conflicts graded HARD / POTENTIAL / SOFT, keyboard & mouse diagrams showing who owns which key, free-key suggestions and reusable profiles. Shareable coexistence catalogs stop confirmed-compatible pairs from false-alarming."
    },
    features: {
      zh: ["冲突三级分级：HARD / POTENTIAL / SOFT", "键盘图（104 / TKL / 60%）+ 三键、五键鼠标图", "共存目录：功能级规则，可导出分享", "兼容 MaLiLib、Amecs 组合键、Command Keys", "界面跟随游戏语言（简中 / 繁中 / English）", "配置档案与按键快照导入导出"],
      en: ["Three conflict grades: HARD / POTENTIAL / SOFT", "Keyboard diagrams (104 / TKL / 60%) + 3/5-button mouse", "Coexistence catalogs: function-level, shareable", "MaLiLib, Amecs combos and Command Keys support", "UI follows game language (zh_cn / zh_tw / en_us)", "Profiles and binding snapshot import/export"]
    },
    tags: ["按键", "冲突", "keybind", "keyboard", "快捷键", "整合包", "modpack", "rebind"]
  },
  {
    id: "custom-block-highlight",
    name: "Custom Block Highlight",
    repo: "custom-block-highlight",
    category: "client",
    icon: "cube",
    accent: "#38b6c9",
    mc: "1.20 – 26.4.1",
    side: { zh: "客户端", en: "Client-side" },
    deps: { zh: "Fabric API + MaLiLib", en: "Fabric API + MaLiLib" },
    fallbackVersion: "v2.5.9",
    featured: false,
    tagline: {
      zh: "透视标记目标方块，为世界吞噬者围堰维护而做",
      en: "See-through highlighting for chosen blocks, built for world-eater perimeter work"
    },
    description: {
      zh: "在 Litematica 选区内（或玩家周围）透视高亮你选定的方块，右下角 HUD 显示名称和坐标。找、数、查目标方块不用再挖开看。只画框和 HUD，不自动挖掘或放置。",
      en: "Highlights chosen blocks through walls inside a Litematica selection (or around the player), with a HUD showing names and coordinates. Find, count and check target blocks without digging. Visual only — no auto-mining or placing."
    },
    features: {
      zh: ["三种扫描：Litematica 选区 / 玩家周围 / 区域分析联动", "透视描边，兼容 Iris / Sodium 光影", "大选区模式：分块队列扫描，不卡客户端", "15 个多版本构建，覆盖 1.20 – 26.4.1", "默认 F9 开关、F10 打开配置"],
      en: ["Three scan modes: Litematica selection / around player / Area Analysis link", "Through-wall outlines, Iris / Sodium friendly", "Large-selection mode: chunk queue, no client stutter", "15 multi-version builds covering 1.20 – 26.4.1", "F9 toggle, F10 config by default"]
    },
    tags: ["方块", "高亮", "透视", "highlight", "litematica", "投影", "世界吞噬者", "xray", "扫描"]
  },
  {
    id: "super-lazy-dog",
    name: "Super Lazy Dog",
    repo: "super-lazy-dog",
    category: "carpet",
    icon: "ghost",
    accent: "#e8a33d",
    mc: "1.20 – 26.4.1",
    side: { zh: "服务端逻辑", en: "Server-side logic" },
    deps: { zh: "Fabric Carpet", en: "Fabric Carpet" },
    fallbackVersion: "v1.1.2",
    featured: false,
    tagline: {
      zh: "10 条独立 Carpet 规则，专治麻烦方块，全部默认关闭",
      en: "10 independent Carpet rules for annoying blocks, all off by default"
    },
    description: {
      zh: "含水方块能被炸、黑曜石和远古残骸抗爆变 1、流动岩浆侧面遇水不生成圆石、6 种方块可变幽灵方块。每条规则独立开关，关掉就是 100% 原版。服务端装了就行，客户端不用装。",
      en: "Blast waterlogged blocks, obsidian & ancient debris blast resistance = 1, sideways lava + water makes no cobblestone, and 6 blocks can become ghost blocks. Every rule independent; off means 100% vanilla. Server-only install."
    },
    features: {
      zh: ["10 条规则独立开关（/carpet super-lazy-dog）", "幽灵方块：活塞可穿过，约 1 秒后原样恢复", "黑曜石 / 远古残骸抗爆 1200 → 1", "服务端逻辑，客户端零安装", "多版本构建，覆盖 1.20 – 26.4.1"],
      en: ["10 independent rules (/carpet super-lazy-dog)", "Ghost blocks: pistons pass through, restored in ~1s", "Obsidian / ancient debris blast resistance 1200 → 1", "Server-side logic, nothing needed on clients", "Multi-version builds covering 1.20 – 26.4.1"]
    },
    tags: ["carpet", "规则", "黑曜石", "幽灵方块", "ghost", "tnt", "爆炸", "生电", "懒狗"]
  }

  /* ===== 加新模组：复制下面这块，去掉注释，改字段 =====
  ,{
    id: "my-new-mod",
    name: "My New Mod",
    repo: "my-new-mod",
    category: "client",
    icon: "box",
    accent: "#b388ff",
    mc: "1.21.11",
    side: { zh: "客户端", en: "Client-side" },
    deps: { zh: "Fabric API", en: "Fabric API" },
    fallbackVersion: "v1.0.0",
    featured: false,
    tagline: { zh: "一句话介绍", en: "One-line intro" },
    description: { zh: "详细介绍……", en: "Longer description..." },
    features: { zh: ["功能一", "功能二"], en: ["Feature one", "Feature two"] },
    tags: ["关键词", "keyword"]
  }
  ====================================================== */
];

/* 站点级配置：改名字/链接只改这里 */
const SITE = {
  owner: "nobody08243",
  github: "https://github.com/nobody08243"
};
