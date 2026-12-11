// 全站信息源 - 修改这里即可同步全站

export const siteInfo = {
  name: '周小草',
  nameEn: 'Zhou Xiaocao',
  title: '周小草作品集',
  titleEn: 'Zhou Xiaocao · Portfolio',
  tagline: '从规模化执行到从 0 到 1 操盘',
  taglineEn: 'From scaled execution to zero-to-one operations',
  // 一句话定位（首页 Hero 用）
  positioning: '青年活动操盘手 · 项目管理 / 教育·体验设计 / 内容运营 / 视觉设计',
  positioningEn: 'Youth Event Operations · PM / Education Design / Content / Visual',
  // 数据概览（首页 Hero 下方用）
  stats: [
    { label: '工作年限', value: '2 年' },
    { label: '统筹活动', value: '68 期' },
    { label: '服务人次', value: '1510+' },
    { label: '合作店铺/企业', value: '49 家' }
  ],
  contact: {
    email: 'zhouxiaocao2024@163.com',
    wechat: 'zzc151315'
  }
};

// 6 个能力维度 - 首页雷达图 + 能力矩阵页共用
export const capabilities = [
  {
    slug: 'project-management',
    name: '项目管理',
    nameEn: 'Project Management',
    desc: '活动策划、运营执行、复盘全流程，2 年 70+ 期活动操盘',
    level: 5,
    color: '#C5E063'
  },
  {
    slug: 'education-design',
    name: '教育/体验设计',
    nameEn: 'Education & Experience Design',
    desc: '沉浸式活动框架、NPC 机制、激励闭环设计',
    level: 4,
    color: '#B7C9A4'
  },
  {
    slug: 'data-review',
    name: '数据复盘',
    nameEn: 'Data Review',
    desc: '月度驾驶舱、活动数据追踪、NPS 评估',
    level: 4,
    color: '#A8E6CF'
  },
  {
    slug: 'cross-stakeholder',
    name: '跨方协同',
    nameEn: 'Cross-stakeholder',
    desc: '抖音/高校/企业/学员四方协作落地',
    level: 5,
    color: '#7D8471'
  },
  {
    slug: 'visual-design',
    name: '视觉设计',
    nameEn: 'Visual Design',
    desc: '海报设计、AI 海报 SOP、小红书封面运营',
    level: 4,
    color: '#FF6B6B'
  },
  {
    slug: 'content-ops',
    name: '内容运营',
    nameEn: 'Content Operations',
    desc: '小红书账号增长、推文撰写、公众号运营',
    level: 4,
    color: '#3A3A3A'
  }
];

// 项目角色枚举
export type Role = 'lead' | 'coordinate' | 'execute';

export const roleMap: Record<Role, { label: string; labelEn: string; color: string }> = {
  lead: { label: '统筹', labelEn: 'Lead', color: '#FF6B6B' },
  coordinate: { label: '统筹', labelEn: 'Coordinate', color: '#C5E063' },
  execute: { label: '执行', labelEn: 'Execute', color: '#B7C9A4' }
};
