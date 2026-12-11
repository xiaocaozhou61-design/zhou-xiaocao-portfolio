import type { Role } from './site';

export interface ProjectData {
  slug: string;
  name: string;
  nameEn: string;
  year: string;
  role: Role;
  // 是否在首页精选
  featured: boolean;
  // 一句话简介
  tagline: string;
  taglineEn: string;
  // 关键数据（卡片上展示 3 个）
  metrics: { label: string; value: string }[];
  // 封面图路径（暂用占位）
  cover: string;
  // 能力标签（对应 capabilities 的 slug）
  capabilities: string[];
  // 详情页内容
  background?: string;
  goal?: string;
  responsibilities?: string[];
  keyActions?: string[];
  results?: string[];
  reflection?: string[];
  // 资产沉淀（SOP / 文档等）
  assets?: { name: string; type: string; url?: string }[];
}

export const projects: ProjectData[] = [
  {
    slug: 'douyin-ai-hackathon',
    name: '抖音 AI 创变者计划 2026·黑客松联赛银川站',
    nameEn: 'Douyin AI Creator 2026 · Hackathon Yinchuan',
    year: '2026',
    role: 'coordinate',
    featured: true,
    tagline: '统筹西北首场 AI 黑客松，2 周从 0 搭建团队，打通抖音官方合作通道',
    taglineEn: 'Led the first AI hackathon in NW China, 2-week zero-to-team, opened Douyin partnership',
    metrics: [
      { label: '参与学员', value: '61 人' },
      { label: 'NPS', value: '50 分' },
      { label: '筹备周期', value: '2 周' }
    ],
    cover: '/projects/douyin-hackathon.png',
    capabilities: ['project-management', 'cross-stakeholder', 'data-review'],
    background:
      '机构首次与抖音官方合作；西北地区首场 AI 主题黑客松。核心战略目标是争取抖音长期资金支持，保障机构可持续运营；同时落地本地青年科技赛事标杆。',
    goal:
      '量化：到场 80 人，零安全事故；过程：三方协作流程顺畅；长期：通过高质量交付拿到抖音官方后续合作。',
    responsibilities: [
      '项目总负责人，从 0 搭建 4 人志愿者执行团队',
      '三方对接：抖音官方、本地高校、机构内部',
      '全流程筹备与现场执行落地'
    ],
    keyActions: [
      '2 周内从零搭建 4 人志愿者团队，输出赛事全流程 SOP',
      '三方协同：对接抖音落实赛事标准、联动高校解决场地与定向招募',
      '降低参与门槛：制作入门知识手册、开设线上答疑通道',
      '现场风险管控：处置网络、餐饮、人员流失、返程保障 5 类突发'
    ],
    results: [
      '服务 61 位学员 + 47 位观众，零安全事故',
      '活动 NPS 50 分，2 天顺利交付',
      '打通抖音官方合作通道，撬动后续资金支持',
      '形成区域标杆，沉淀完整赛事 SOP 与风险应对方案'
    ],
    reflection: [
      '战略目标 100% 达成（拿到抖音合作）vs 运营目标 76%（人数未达标）',
      '归因三层：区域认知壁垒 / 技术门槛 / 无住宿交通支持',
      '优化方向：拉长宣发周期、线上直播课替代手册自学、设置零基础赛道、提前搭建候补人员池'
    ],
    assets: [
      { name: '黑客松赛事执行 SOP', type: 'sop' },
      { name: '风险应对方案', type: 'plan' },
      { name: '入门知识手册', type: 'doc' }
    ]
  },
  {
    slug: 'creative-summer-camp',
    name: '大学生创造力夏令营',
    nameEn: 'University Student Creativity Summer Camp',
    year: '2026',
    role: 'coordinate',
    featured: true,
    tagline: '4 天 3 夜沉浸式夏令营，从框架设计到机制创新',
    taglineEn: '4-day immersive camp, from framework design to mechanism innovation',
    metrics: [
      { label: '学员', value: '92 人' },
      { label: '覆盖高校', value: '48 所' },
      { label: '满意度', value: '8.56 分' }
    ],
    cover: '/projects/creative-camp.png',
    capabilities: ['education-design', 'project-management', 'cross-stakeholder'],
    background:
      '机构年度核心青年成长品牌活动。以"相遇小镇"为沉浸式主题，打造集成长交流、能力提升、社交连接于一体的 4 天 3 夜夏令营。',
    goal: '集成长交流、能力提升、社交连接于一体的青年成长品牌活动。',
    responsibilities: [
      '统筹负责人，承接前任负责人交接',
      '筹备期 1 个月内完成模式创新设计',
      '内容体验落地与现场交付'
    ],
    keyActions: [
      '管理机制创新：核心团队负责制 + 全职督导模式，志愿者当负责人、全职兜底',
      '沉浸式框架：相遇小镇世界观 + NPC 居民身份 + 平行工作坊',
      '设计相遇币激励闭环，将参与互动、任务完成、社交连接串联'
    ],
    results: [
      '92 位正式学员，覆盖全国 48 所高校',
      '8 类生源圈层：青引计划、志夏、探索者、攒劲主理人、C 公益、月捐人等',
      '满意度 8.56 分',
      '释放志愿者主动性 + 保障关键节点交付质量'
    ],
    reflection: [
      '四类问题：招募渠道单一 / 筹备周期短+带教不足 / 创新密度过高执行难落地 / 分工未责任到人',
      '优化：联合宣发机制、2 月筹备期+带教机制、单次创新≤2 个、一岗一责+主持彩排'
    ],
    assets: [
      { name: '相遇小镇世界观设定', type: 'doc' },
      { name: '核心团队负责制 SOP', type: 'sop' },
      { name: '平行工作坊设计方案', type: 'plan' }
    ]
  },
  {
    slug: 'zanjin-zhuliren',
    name: '攒劲青年大学生主理人',
    nameEn: 'Zanjin Youth · University Student Organizers',
    year: '2025',
    role: 'coordinate',
    featured: false,
    tagline: '主导主理人协同模式，让学生从参与者成长为自主发起活动的共创者',
    taglineEn: 'Led the student organizer model, growing participants into co-creators who launch activities independently',
    metrics: [
      { label: '活动总量', value: '63 场' },
      { label: '报名人数', value: '1,586 人次' },
      { label: '现存主理人', value: '36 人' }
    ],
    cover: '/projects/zanjin-zhuliren.png',
    capabilities: ['project-management', 'education-design', 'cross-stakeholder'],
    background:
      '攒劲青年大学生主理人是攒劲青年项目下的核心共创角色，回应部分大学生"有想法但缺少资源、引导和真实线下互动场景"的问题：由项目组提供资源、方法与边界支持，让主理人自主完成从创意、策划、宣传到执行和复盘的全过程。',
    goal: '让大学生从活动参与者成长为能自主发起活动的共创者，建立可持续的青年自组织模式。',
    responsibilities: [
      '作为项目负责人之一，主导并拍板主理人选拔、活动管理、协作边界、激励认定与项目迭代机制',
      '确定主理人协同模式方向：给予学生自主性与创意空间，同时建立关键节点把控与风险边界',
      '主导主理人活动管理驾驶舱及全流程设计，将活动拆为创意、策划、宣传、执行、复盘五阶段'
    ],
    keyActions: [
      '活动驾驶舱：用飞书多维表格自动化管理活动，主理人按活动说明书完成任务，项目组在关键节点把控合规、风险与数据',
      '选拔机制：采用营地集中培训选拔与日常简历面试，归纳出四项主理人核心画像',
      '协作模式 1.0：与主理人共创发布，明确协作机制、合格/优秀主理人认定与激励范围',
      '资源链接：导入校内社团、咖啡馆、文化传媒、公益伙伴等 17 类资源，扩大活动类型与受众'
    ],
    results: [
      '全年开展 63 场活动：主理人活动 51 场、团建交流 11 场、主理人营地 1 场',
      '招募漏斗：137 人报名 → 54 人通过 → 39 人正式 → 年末现存 36 人',
      '36 名主理人中 10 名合格、5 名优秀；主理人活动累计服务 1,319 人次',
      '总报名 1,586 人次，深度服务 315 人次，共创受益 1,192 人次；调动 17 类资源、45 次资源支持'
    ],
    reflection: [
      '持续激发比一次选拔更难：近半主理人办 1–2 场后不再行动，源于学业挤压、经验不足、个人需求与项目愿景未对齐',
      '传播能力是短板：主理人缺乏自主招募与传播训练，项目平台流量有限，受众拓展成为共同难题',
      '下一步：引入成熟活动包并培训复制，强化共识与传播训练，建立"主理人带主理人"的 2.0 传承机制'
    ],
    assets: [
      { name: '主理人活动管理驾驶舱', type: 'sop' },
      { name: '主理人协作模式 1.0', type: 'doc' },
      { name: '主理人选拔机制', type: 'plan' }
    ]
  },
  {
    slug: 'career-experience-day',
    name: '一日职业体验',
    nameEn: 'One-Day Career Experience',
    year: '2025',
    role: 'lead',
    featured: true,
    tagline: '34 期 / 24 家店铺，把一日职业体验做成可复制的标准化产品',
    taglineEn: '34 sessions / 24 shops, scaled one-day career experience as standardized product',
    metrics: [
      { label: '举办期数', value: '34 期' },
      { label: '合作店铺', value: '24 家' },
      { label: '学生评分', value: '9.1 分' }
    ],
    cover: '/projects/career-day.png',
    capabilities: ['project-management', 'visual-design', 'content-ops'],
    background:
      '让大学生通过一日体验不同职业岗位。25 年从 24 年的 13 个岗位扩展到 23 个，合作店铺从 12 家增长到 24 家。',
    goal: '让大学生通过一日沉浸式体验，建立对职业的真实认知，触发职业规划思考。',
    responsibilities: [
      '统筹全流程：活动策划、岗位拓展、店铺合作、运营执行、复盘',
      '海报模板迭代与传播机制优化',
      '内容运营：小红书博主合作、视频拍摄'
    ],
    keyActions: [
      '岗位体系搭建：体验岗位从 13 个扩展到 23 个',
      '合作店铺管理：长期合作 11 家 + 短期 12 家 + 储备 1 家',
      '海报模板迭代 8 版，第 47 期起用 AI 生成封面',
      '传播机制升级：朋友圈转发 → 推文集 5 赞参与',
      '多渠道宣发：拍摄 3 个体验视频、小红书博主合作、银川晚报记者'
    ],
    results: [
      '举办 34 期，报名 337 人，实际参与 204 人',
      '学生评分 9.1 / 主理人评分 8.7',
      '小红书平均浏览从 100+ 提升到 300+',
      '输出 3 份 SOP：店铺合作流程、AI 海报 SOP、企业合作方案'
    ],
    reflection: [
      '沉淀出"岗位热度三模型"：新鲜度较高型 / 体验感好型 / 成熟带教型',
      '三类岗位需要差异化运营，不能一套打法走天下'
    ],
    assets: [
      { name: '店铺合作流程指南', type: 'sop' },
      { name: 'AI 制作海报封面 SOP', type: 'sop' },
      { name: '企业合作方案', type: 'plan' }
    ]
  },
  {
    slug: 'yinchuan-youth-tour',
    name: '银川青春行',
    nameEn: 'Yinchuan Youth Industry Tour',
    year: '2025',
    role: 'lead',
    featured: false,
    tagline: '11 期 / 25 家企业 / 12 条主题路线，B 端资源整合',
    taglineEn: '11 sessions / 25 companies / 12 themed routes, B-end resource integration',
    metrics: [
      { label: '举办期数', value: '11 期' },
      { label: '参访企业', value: '25 家' },
      { label: '满意度', value: '9.42 分' }
    ],
    cover: '/projects/youth-tour.png',
    capabilities: ['cross-stakeholder', 'project-management'],
    background:
      '企业参访系列活动，让大学生走进本地代表性企业，建立产业认知。',
    goal: '通过企业参访，让大学生建立对本地产业的真实认知，触发职业方向思考。',
    responsibilities: [
      '统筹全流程：路线设计、企业对接、高校招募、现场执行',
      '与课程研发部门共建活动流程'
    ],
    keyActions: [
      '设计 12 条主题路线：葡萄酒、特文旅、枸杞、乡村振兴、数字经济与 AI、物流、乳业、环保与水务、硅基新材料、文化教育、新材料装备、商业综合体',
      '校企两端对接：本地高校 474 / 外地高校 95',
      '年级分布合理，2024/2025 级为主'
    ],
    results: [
      '举办 11 期，报名 569 人，参与 451 人',
      '覆盖 25 家宁夏本地代表性企业',
      '满意度 9.42 分'
    ],
    reflection: [
      '主题路线设计要避免同质化',
      '企业参访要解决"看什么、谁讲、怎么深入"三个问题'
    ]
  },
  {
    slug: 'life-story-salon',
    name: '人生故事会',
    nameEn: 'Life Story Salon',
    year: '2025',
    role: 'lead',
    featured: false,
    tagline: '16 期 / 20 位嘉宾 / 4 版流程迭代，沙龙产品化能力',
    taglineEn: '16 sessions / 20 guests / 4 process iterations, salon productization',
    metrics: [
      { label: '举办期数', value: '16 期' },
      { label: '分享嘉宾', value: '20 位' },
      { label: '满意度', value: '8.9 分' }
    ],
    cover: '/projects/story-salon.jpg',
    capabilities: ['education-design', 'content-ops'],
    background:
      '嘉宾分享型沙龙活动，让青年与有故事的人对话，建立职业与人生的真实参考。',
    goal: '通过嘉宾分享+互动，让大学生在故事中获得职业与人生启发。',
    responsibilities: [
      '统筹全流程：嘉宾筛选、活动策划、现场执行、流程迭代',
      '输出"人生故事会现场执行脚本"'
    ],
    keyActions: [
      '流程四版迭代：嘉宾分享+提问 → 破冰游戏+分享 → 破冰奖励+自主/匿名提问 → 破冰+分享+小组共创+收尾',
      '嘉宾筛选标准：20-30 岁、无需 PPT、普适性强的话题',
      '主题分类：职业与行业经历类 / 创业经历类 / 个人成长规划类'
    ],
    results: [
      '举办 16 期，报名 524 人，参与 511 人',
      '邀请 20 位嘉宾，覆盖 HR、物流、设计、供应链、法律、非遗、创业等领域',
      '满意度 8.9 分',
      '输出"人生故事会现场执行脚本"'
    ],
    reflection: [
      '嘉宾分享逻辑 4 特点：时间线+成长线、痛点共鸣、真诚不刻意、专业性与通俗性兼顾'
    ]
  },
  {
    slug: 'shanghai-study-tour',
    name: '上海研学',
    nameEn: 'Shanghai Study Tour',
    year: '2025',
    role: 'execute',
    featured: false,
    tagline: '多模块执行：推文 / 学员管理 / 研学手册 / 现场 / 回顾',
    taglineEn: 'Multi-module execution: promo / participant mgmt / handbook / on-site / recap',
    metrics: [
      { label: '模块', value: '5 项' },
      { label: '工具', value: '飞书+AI' },
      { label: '方法论', value: '可复用' }
    ],
    cover: '/projects/shanghai-tour.jpg',
    capabilities: ['content-ops', 'visual-design', 'project-management'],
    background: '上海研学项目，作为执行负责其中多个模块的落地。',
    goal: '完成研学项目的全流程执行交付。',
    responsibilities: [
      '活动招募推文撰写',
      '学员管理（飞书自动化流程）',
      '研学手册制作（AI 设计）',
      '现场执行',
      '活动回顾与照片整理'
    ],
    keyActions: [
      '飞书自动化流程用于学员管理，提升效率',
      'AI 根据核心设计和配色进行其他物料设计',
      '现场执行全流程落地'
    ],
    results: [
      '完成研学项目完整交付',
      '沉淀飞书自动化方案与 AI 设计方法论',
      '方法论可复用到其他活动'
    ],
    reflection: [
      '飞书自动化与 AI 设计是提升执行效率的关键杠杆',
      '可复用到其他活动场景'
    ]
  },
  {
    slug: 'zhixia-career-program',
    name: '志夏青年·大学生职通计划',
    nameEn: 'Just Shine · University Student Career Program',
    year: '2025',
    role: 'execute',
    featured: false,
    tagline: '联动本地企业的大学生职场成长计划，负责现场执行与模块支持',
    taglineEn: 'University student career growth program with local enterprises, on-site execution support',
    metrics: [
      { label: '类型', value: '职场成长' },
      { label: '联动', value: '本地企业' },
      { label: '角色', value: '执行' }
    ],
    cover: '/projects/zhixia-career.png',
    capabilities: ['cross-stakeholder', 'project-management', 'education-design'],
    background:
      '志夏青年（JUST SHINE）发起的大学生职通计划，联动建发、吉麦服务等本地企业，带大学生走进真实职场场景，衔接校园与职业。',
    goal: '帮助大学生建立职场认知、对接本地企业资源，完成从校园到职场的过渡支持。',
    responsibilities: [
      '活动现场执行与环节支持',
      '企业、学员多方现场协同',
      '物料准备与活动记录'
    ],
    keyActions: [
      '按标准化流程完成现场各环节执行',
      '保障企业嘉宾与学员的现场体验与互动节奏',
      '活动影像与过程资料沉淀'
    ],
    results: ['活动顺利交付，学员与企业双向对接', '积累 B 端企业联动的现场协同经验']
  }
];

// 按角色分组（项目总览页用）
export const projectsByRole = {
  lead: projects.filter((p) => p.role === 'lead'),
  coordinate: projects.filter((p) => p.role === 'coordinate'),
  execute: projects.filter((p) => p.role === 'execute')
};

// 首页精选（取前 3 个 featured）
export const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

// 按 slug 查找
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
