import { CategoryData } from './types';

export const CATEGORIES: CategoryData[] = [
  {
    type: 'UI',
    title: 'UI与IP设计',
    description: '融合品牌灵魂与用户体验，打造具有生命力的视觉产品体系。',
    projects: [
      {
        id: 'ui-1',
        title: 'Campus Treasure 校园闲置交易工具',
        subtitle: '活力剪贴报风格 UI 系统设计',
        description: '一套充满活力的"剪贴报"风格UI设计。通过明亮的蓝黄配色、撕纸边缘设计及泡泡感交互组件，打造属于学生的潮流二手交易社区。包含首页流、商品详情、快捷发布及个人中心等核心链路。',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-his-laptop-34440-large.mp4',
        imageUrl: 'https://picsum.photos/seed/campustreasure-mockup/1600/900',
        tags: ['UI设计', '校园社交', '四屏展示'],
        pmInsights: '基于校园信任背书，通过"非标准化"的视觉语言打破闲置交易的冰冷感，提升C2C转化粘性。',
        fullPmReport: {
          background: '在校园封闭环境中，学生闲置物品流转频率高但缺乏专业、有趣的交易媒介。现有的综合性电商平台对校园颗粒度的覆盖不足，用户往往通过杂乱的群聊进行交易，缺乏链路沉淀。',
          purpose: '本设计旨在通过高识别度的视觉符号建立"校园生活方式"品牌感。核心目的不仅是交易，更是通过共同的物品故事建立社区联结，降低大学生进入二手市场的心理门槛。',
          potential: '作为高频垂直入口，Campus Treasure未来可延伸至校园互助、技能交换等场景。其社交化的交易属性具有极强的用户拉新潜力，可低成本获取高质量年轻用户资产。'
        },
        workflow: [
          { step: '01', tool: '手绘草图', description: '快速脑暴核心交互布局，确立"剪贴报"视觉分割逻辑。' },
          { step: '02', tool: 'Stitch AI', description: '利用AI生成初始组件库与色彩方案，根据交互逻辑修正图标与控件响应。' },
          { step: '03', tool: 'Figma', description: '将AI产出物导入Figma进行系统化封装，生成可交付的交互文档。' }
        ],
        galleryConfig: { count: 4, aspectRatio: 'video' }
      },
      {
        id: 'ui-2',
        title: '“糕诉你”中式糕点文化 App',
        subtitle: '多巴胺色系国风 UI 设计',
        description: '以收集、传播、交流、创新中式糕点为宗旨的垂直社区。采用古风黄绿调结合鲜艳的多巴胺色系，通过抽象简洁的糕点形象图标，在传承中寻觅亲切感与归属感，让中华传统文化在数字时代焕发新生。',
        imageUrl: 'https://picsum.photos/seed/chinesepastry/800/600',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-chef-preparing-a-dish-in-the-kitchen-34353-large.mp4',
        tags: ['UI设计', '国风美学', '文化社区'],
        pmInsights: '将中式糕点从"传统食物"升级为"社交货币"，利用色彩心理学降低垂直文化的认知门槛，提升年轻群体的参与度。',
        fullPmReport: {
          background: '中式糕点拥有深厚的文化积淀，但在数字化传播中往往面临形象老化、信息分散的问题。年轻一代对国风文化有强烈认同，但缺乏一个审美在线、交互友好的内容中枢。',
          purpose: '本设计旨在打破“老字号”的刻板印象，通过鲜艳的配色与现代化的扁平插画，为用户提供一个集百科查阅、心得交流与创新灵感于一体的完整糕点文化体系。',
          potential: '“糕诉你”可作为连接传统手艺人与消费者的桥梁。未来可孵化出自营文创、联名礼盒及非遗游学等商业板块，具有极强的垂直内容变现力与文化IP化潜力。'
        },
        workflow: [
          { step: '01', tool: '手绘草图', description: '深入调研糕点形制，将造型元素转化为生动的视觉草图，确立交互骨架。' },
          { step: '02', tool: 'Figma 设计', description: '基于调研确立的黄绿主色调，在 Figma 中进行多巴胺色系的视觉延展与全局组件化开发。' }
        ],
        galleryConfig: { count: 4, aspectRatio: 'video' }
      },
      {
        id: 'ui-3',
        title: '彭水非遗IP品牌设计“苗韵彭情”',
        subtitle: '传统与现代的地域文化对话',
        description: '以“苗韵彭情”为主题，汲取苗族服饰精髓与彭水蓝天碧水为核心的品牌视觉系统。包含标志、海报、IP及文创，生动展示彭水地域魅力与民族活力。',
        imageUrl: 'https://picsum.photos/seed/pengshui/800/600',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-beautiful-landscape-with-mountains-and-a-lake-34310-large.mp4',
        tags: ['IP设计', '非遗文化', '文创'],
        pmInsights: '通过具象化的IP形象“阿彭”，将抽象的民族精神转化为可感知的视觉资产，建立强烈的地域化品牌护城河。',
        fullPmReport: {
          background: '彭水拥有极富魅力的苗族文化与非遗资源，但在品牌化整合过程中，缺乏一个能跨平台传播的视觉灵魂。',
          purpose: '打造品牌核心IP“阿彭”，以蓝、红、黑、白四色象征自然与人文。通过清新的插画勾勒标志性建筑，营造诗意的山水共生体验。',
          potential: '该IP可作为彭水全域旅游的数字背书。未来可结合VR/AR技术实现景区智慧导引，并衍生出高端非遗礼盒。'
        },
        workflow: [
          { step: '01', tool: 'Photoshop', description: '深入彭水调研生活原貌，绘制IP初稿与色彩意向图。' },
          { step: '02', tool: 'Illustrator', description: '进行矢量化排版设计，确立品牌视觉规范与纹样系统。' },
          { step: '03', tool: 'Nano Banana', description: '利用AI生成 3D 虚拟形象，实现从平面到立体资产的跨越。' }
        ],
        galleryConfig: { count: 2, aspectRatio: 'video' }
      },
      {
        id: 'ui-4',
        title: '镇巴民歌IP品牌设计',
        subtitle: '跨越千年的汉中叙事画卷',
        description: '巧妙融合古汉台、天汉公园等景观，以镇巴民歌表演形象为核心IP，展现汉中人民载歌载舞的盛世景象。包含冰箱贴、盲盒娃娃等高度地域特色的文创衍生。',
        imageUrl: 'https://picsum.photos/seed/zhenbafolk/800/600',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-person-playing-a-traditional-instrument-34316-large.mp4',
        tags: ['IP设计', '区域品牌', '文创'],
        pmInsights: '以“表演者”为核心IP能极大拉近文化与受众的距离感，结合盲盒等潮流载体，实现传统非遗的“破圈”传播。',
        fullPmReport: {
          background: '镇巴民歌作为国家级非遗，面临传承传播路径单一、形态固化的挑战。汉中深厚的汉文化底蕴需要更具亲和力的现代表达。',
          purpose: '将地域标志景观与民歌乐器融合。通过服饰盲盒与礼盒装文创，将“非遗”转化为可收藏、可传递的校园与社会潮物。',
          potential: '以民歌IP为点，带动汉中文化游的全面爆发。盲盒开发模式具备极强的复购率与收藏属性，利于品牌长效增长。'
        },
        workflow: [
          { step: '01', tool: 'Photoshop', description: '捕捉民歌表演动态瞬间，绘制角色与场景的氛围草图。' },
          { step: '02', tool: 'Illustrator', description: '完成海报、标志及文创产品的精细化矢量排版。' },
          { step: '03', tool: 'Nano Banana', description: '生成 3D 盲盒娃娃与立体模型，完成文创产品的三维视角呈现。' }
        ],
        galleryConfig: { count: 1, aspectRatio: 'portrait' }
      }
    ]
  },
  {
    type: 'Game',
    title: '游戏角色视觉设计',
    description: '构建沉浸式的虚拟世界观，通过AI辅助完成从角色概念到最终动态爆发场景的高效产出。',
    projects: [
      {
        id: 'game-1',
        title: '潮流哨兵 (Tidal Sentinel) 莱雅·马里斯',
        subtitle: 'AI辅助次世代游戏角色全案',
        description: '莱雅是一位受水元素保护的战场哨兵。设计核心围绕“流动网络”机制，通过操纵水镰刀、凝胶信使袋与能量瓶控制战场。UI与特效追求极致的流动感与爆发感。',
        imageUrl: 'https://picsum.photos/seed/tidalsentinel/800/600',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-mysterious-gamer-man-playing-with-neon-lighting-35028-large.mp4',
        tags: ['AI游戏设计', '角色原画', '技能特效'],
        pmInsights: '突破传统辅助位“单调”的设计逻辑，通过“流动节点”建立高策略上限。AI介入大幅缩短了从概念脑暴到高细节粒子特效的表现周期。',
        fullPmReport: {
          background: '在MOBA与竞技类游戏中，玩家对于“控制感”与“视觉反馈”的品质要求日益提升。战场哨兵角色需要兼具强识别度与功能逻辑。',
          purpose: '莱雅的设计旨在通过“水”元素的液态多变性，建立一套“看菜下饭”的精力/节点管理系统，将战略部署（信封袋）与即时爆发（水镰刀）完美融合。',
          potential: '该角色具备极强的IP扩展性与商业化皮肤空间。其独有的“流动网络”视觉语言可沉淀为游戏底层特效规范，具有极高的工程应用价值。'
        },
        workflow: [
          { step: '01', tool: 'Photoshop', description: '确立莱雅的服饰细节与核心道具，绘制出在潮汐中心爆发的动态构案方案。' },
          { step: '02', tool: 'AI 原画协作', description: '进行体积感上色与水特效渲染，利用混合模式模拟水体的透明度与流动感。' },
          { step: '03', tool: 'Nano Banana', description: '生成高精细度的 3D 角色模型，配合后期辉光及对比度调整，打造史诗级的爆发场面。' }
        ],
        galleryConfig: { count: 4, aspectRatio: 'video' }
      }
    ]
  },
  {
    type: 'Poster',
    title: '海报与展陈设计',
    description: '在有限的平面与物理空间内，释放无限的品牌张力与叙事张力。',
    projects: [
      {
        id: 'p-1',
        title: '第四届湖南·中国画双年展展陈设计',
        subtitle: '项目视觉主创 | 2025年10月',
        description: '由湖南省与中国美协、中国文联等共同协办的大型展览。全案负责视觉体系设计，涵盖主视觉海报、导视系统及画册装帧。主导前期调研与方案设计，并统筹内外沟通协调与现场施工。',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-perspective-view-of-modern-art-gallery-with-white-walls-and-pictures-34351-large.mp4',
        imageUrl: 'https://picsum.photos/seed/p1/800/600',
        tags: ['平面设计', '空间导视', '项目统筹'],
        pmInsights: '作为超大型官方展览，视觉设计不仅是美学表达，更是政治与文化包容性的平衡。通过全链路沟通与施工管控，确保了高标准的落地完成度。',
        fullPmReport: {
          background: '由湖南省、中国美协、中国文联共同协办的国字号展览，要求视觉系统具备极高权威性与时代活力。',
          purpose: '主导前期调研，梳理中国画传承脉络，通过现代构成重塑传统意象，建立跨媒介的高度统一。',
          potential: '项目经验证明了团队在大型官方文化活动中的全流程交付能力，沉淀的视觉资源与协调流程具有极高的行业复用性。'
        },
        workflow: [
          { step: '01', tool: '前期调研与协调', description: '深入中国画双年展背景，进行视觉意向调研并主导多方内外部沟通。' },
          { step: '02', tool: '方案设计与排版', description: '基于调研确立主视觉，完成海报、导视及画册的精细化矢量排版。' },
          { step: '03', tool: '现场施工与管控', description: '深度介入现场施工环节，协调资源配置，确保视觉方案在物理空间的完美还原。' }
        ],
        galleryConfig: { count: 4, aspectRatio: 'video' }
      },
      {
        id: 'p-2',
        title: '校园毕业系列 H5 视觉设计',
        subtitle: 'AI 辅助创意与动态交互全案',
        description: '针对高校毕业季定制的数字化视觉系列。利用 AI 技术快速生成极具氛围感的毕业季主视觉海报，并结合 Lovart 动效工具实现灵动的交互反馈，打造跨媒介的校园文化传播体验。',
        imageUrl: 'https://picsum.photos/seed/graduationh5/800/600',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hand-holding-a-smartphone-with-a-dynamic-video-on-screen-40915-large.mp4',
        tags: ['AI工具', 'H5设计', '动效设计'],
        pmInsights: '利用 AI 赋能创意生产，将海报产出效率提升 60%，配合 Lovart 实现的细腻动效，大幅增强了毕业生的参与感与二次裂变转化率。',
        fullPmReport: {
          background: '毕业季是校园流量的高峰期，需要高质量且具备情感共鸣的视觉物料来承载校友的回忆与母校品牌传播。',
          purpose: '通过 AI 模拟多种插画风格（复古、未来、写实等），快速匹配不同院系的调性；通过 Lovart 打造如丝般顺滑的转场与微动态，提升数字化互动的颗粒度。',
          potential: '该 AI+Lovart 的高效工作流可快速迁移至各类节庆营销活动中，成为低成本、高产出、强交互的标准化视觉交付方案。'
        },
        workflow: [
          { step: '01', tool: 'AI 海报生成', description: '输入毕业季情感关键词，利用 AI 训练特定模型，批量生成具有强烈视觉冲击力的主视觉海报素材。' },
          { step: '02', tool: 'Lovart 动效开发', description: '将 AI 产出的切片素材导入 Lovart，设计具有呼吸感的动态转场与交互按钮反馈。' },
          { step: '03', tool: '全链路封装', description: '完成从视觉静图到动态 H5 的整合，确保在移动端社交平台的流畅传播与视觉高度统一。' }
        ],
        galleryConfig: { count: 4, aspectRatio: 'video' }
      }
    ]
  }
];
