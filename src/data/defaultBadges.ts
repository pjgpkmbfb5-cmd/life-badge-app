import { Badge } from './badges';

export const DEFAULT_BADGES: Badge[] = [
  // 学习成长
  { id: 'learn-01', name: '第一本书', description: '完成阅读人生中第一本完整书籍', category: 'learning', tier: 'bronze', icon: '📖', criteria: '读完一本完整的书' },
  { id: 'learn-02', name: '知识猎人', description: '累计阅读100本书籍', category: 'learning', tier: 'gold', icon: '📚', criteria: '累计阅读100本' },
  { id: 'learn-03', name: '语言达人', description: '掌握一门外语并能流利交流', category: 'learning', tier: 'silver', icon: '🗣️', criteria: '通过语言等级考试B2以上' },
  { id: 'learn-04', name: '毕业时刻', description: '完成大学学业顺利毕业', category: 'learning', tier: 'gold', icon: '🎓', criteria: '获得学位证书' },
  { id: 'learn-05', name: '终身学习者', description: '持续学习超过1000天', category: 'learning', tier: 'diamond', icon: '💡', criteria: '连续学习1000天' },
  { id: 'learn-06', name: '算法大师', description: '掌握数据结构和算法，通过大厂面试', category: 'learning', tier: 'gold', icon: '🧮', criteria: '完成200道算法题' },
  { id: 'learn-07', name: '证书收割机', description: '获得5个以上专业认证', category: 'learning', tier: 'silver', icon: '📜', criteria: '获得5个专业证书' },

  // 事业成就
  { id: 'career-01', name: '第一份工作', description: '开启职业生涯的第一步', category: 'career', tier: 'bronze', icon: '🎯', criteria: '获得第一个offer' },
  { id: 'career-02', name: '升职加薪', description: '获得职业生涯首次晋升', category: 'career', tier: 'silver', icon: '📈', criteria: '首次升职' },
  { id: 'career-03', name: '团队领袖', description: '带领5人以上团队完成项目', category: 'career', tier: 'gold', icon: '👑', criteria: '管理5人以上团队' },
  { id: 'career-04', name: '行业专家', description: '在领域内发表专业文章或演讲', category: 'career', tier: 'diamond', icon: '🎤', criteria: '行业大会演讲' },
  { id: 'career-05', name: '年入百万', description: '年收入突破100万', category: 'career', tier: 'diamond', icon: '💎', criteria: '年收入≥100万' },
  { id: 'career-06', name: '创业先锋', description: '独立创立公司或品牌', category: 'career', tier: 'gold', icon: '🚀', criteria: '创立公司' },
  { id: 'career-07', name: '作品被看见', description: '你的项目获得1000+用户', category: 'career', tier: 'silver', icon: '🌟', criteria: '项目用户1000+' },

  // 健康生活
  { id: 'health-01', name: '晨跑新星', description: '坚持晨跑21天养成习惯', category: 'health', tier: 'bronze', icon: '🏃', criteria: '连续晨跑21天' },
  { id: 'health-02', name: '健身达人', description: '坚持健身一年，每周至少3次', category: 'health', tier: 'silver', icon: '💪', criteria: '健身52周不间断' },
  { id: 'health-03', name: '马拉松', description: '完成一次全程马拉松', category: 'health', tier: 'gold', icon: '🏅', criteria: '完成42.195km' },
  { id: 'health-04', name: '早睡王者', description: '连续30天晚上11点前入睡', category: 'health', tier: 'silver', icon: '😴', criteria: '30天早睡' },
  { id: 'health-05', name: '减重成功', description: '健康减重10kg并保持6个月', category: 'health', tier: 'gold', icon: '⚖️', criteria: '减重10kg' },
  { id: 'health-06', name: '素食体验', description: '坚持素食饮食30天', category: 'health', tier: 'bronze', icon: '🥗', criteria: '30天素食' },
  { id: 'health-07', name: '瑜伽修行者', description: '完成100次瑜伽练习', category: 'health', tier: 'silver', icon: '🧘', criteria: '100次瑜伽' },

  // 旅行探索
  { id: 'travel-01', name: '第一次旅行', description: '独立规划并完成一次旅行', category: 'travel', tier: 'bronze', icon: '🧳', criteria: '首次独立旅行' },
  { id: 'travel-02', name: '环球旅行家', description: '踏足10个以上国家', category: 'travel', tier: 'diamond', icon: '🌍', criteria: '去过10+国家' },
  { id: 'travel-03', name: '山河壮游', description: '游览中国所有省份', category: 'travel', tier: 'gold', icon: '🏔️', criteria: '走遍34省' },
  { id: 'travel-04', name: '极限挑战', description: '完成蹦极/跳伞/潜水等极限运动', category: 'travel', tier: 'gold', icon: '🪂', criteria: '完成一项极限运动' },
  { id: 'travel-05', name: '背包客', description: '完成一次说走就走的背包旅行', category: 'travel', tier: 'silver', icon: '🎒', criteria: '背包旅行' },
  { id: 'travel-06', name: '日出猎人', description: '在山顶/海边看过10次日出', category: 'travel', tier: 'silver', icon: '🌅', criteria: '10次日出' },

  // 人际关系
  { id: 'rel-01', name: '挚友', description: '拥有5年以上深厚友谊', category: 'relationship', tier: 'bronze', icon: '🤝', criteria: '5年+友谊' },
  { id: 'rel-02', name: '爱的承诺', description: '步入婚姻殿堂', category: 'relationship', tier: 'diamond', icon: '💍', criteria: '结婚' },
  { id: 'rel-03', name: '新生命', description: '成为父亲/母亲', category: 'relationship', tier: 'diamond', icon: '👶', criteria: '成为父母' },
  { id: 'rel-04', name: '社恐突破', description: '在100人面前做公开演讲', category: 'relationship', tier: 'silver', icon: '🎙️', criteria: '百人演讲' },
  { id: 'rel-05', name: '社交达人', description: '结交100位新朋友', category: 'relationship', tier: 'gold', icon: '🎉', criteria: '100位新朋友' },
  { id: 'rel-06', name: '感恩之心', description: '给父母写一封感恩信', category: 'relationship', tier: 'bronze', icon: '💌', criteria: '写信感恩' },

  // 财富管理
  { id: 'fin-01', name: '第一桶金', description: '存到人生第一个10万元', category: 'finance', tier: 'bronze', icon: '🏦', criteria: '存款10万' },
  { id: 'fin-02', name: '投资入门', description: '完成第一笔股票/基金投资', category: 'finance', tier: 'silver', icon: '📊', criteria: '首次投资' },
  { id: 'fin-03', name: '财务自由', description: '被动收入覆盖基本生活开销', category: 'finance', tier: 'diamond', icon: '🦅', criteria: '被动收入>支出' },
  { id: 'fin-04', name: '有房一族', description: '购买第一套房产', category: 'finance', tier: 'gold', icon: '🏠', criteria: '购买房产' },
  { id: 'fin-05', name: '慈善之心', description: '累计捐款超过1万元', category: 'finance', tier: 'silver', icon: '🎗️', criteria: '捐款≥1万' },
  { id: 'fin-06', name: '理财规划师', description: '建立完整的家庭财务规划', category: 'finance', tier: 'gold', icon: '📋', criteria: '完整财务规划' },

  // 兴趣爱好
  { id: 'hobby-01', name: '乐器初鸣', description: '学会完整演奏一首乐曲', category: 'hobby', tier: 'bronze', icon: '🎸', criteria: '学会演奏曲目' },
  { id: 'hobby-02', name: '厨艺大师', description: '独立完成一桌丰盛年夜饭', category: 'hobby', tier: 'silver', icon: '👨‍🍳', criteria: '独立年夜饭' },
  { id: 'hobby-03', name: '绘画天才', description: '完成100幅原创画作', category: 'hobby', tier: 'gold', icon: '🎨', criteria: '100幅画作' },
  { id: 'hobby-04', name: '植物培育者', description: '成功养活一盆植物超过一年', category: 'hobby', tier: 'bronze', icon: '🌱', criteria: '植物存活1年' },
  { id: 'hobby-05', name: '摄影达人', description: '作品获得500个赞或入选展览', category: 'hobby', tier: 'silver', icon: '📷', criteria: '500赞/展览' },
  { id: 'hobby-06', name: '作家梦', description: '完成10万字以上的创作', category: 'hobby', tier: 'gold', icon: '✍️', criteria: '写作10万字' },

  // 自我突破
  { id: 'break-01', name: '恐惧征服者', description: '克服一项长期恐惧的事物', category: 'breakthrough', tier: 'gold', icon: '🦁', criteria: '克服恐惧' },
  { id: 'break-02', name: '独处力量', description: '完成一次独自旅行', category: 'breakthrough', tier: 'silver', icon: '🧘‍♂️', criteria: '独自旅行' },
  { id: 'break-03', name: '断舍离', description: '完成一次彻底的人生断舍离', category: 'breakthrough', tier: 'bronze', icon: '🧹', criteria: '完成断舍离' },
  { id: 'break-04', name: '30天挑战', description: '完成任意30天连续性挑战', category: 'breakthrough', tier: 'silver', icon: '🔥', criteria: '30天挑战' },
  { id: 'break-05', name: '生命救星', description: '献血或登记器官捐献', category: 'breakthrough', tier: 'diamond', icon: '🩸', criteria: '献血/器官捐献' },
  { id: 'break-06', name: '微笑传递', description: '做100件善意的小事', category: 'breakthrough', tier: 'gold', icon: '😊', criteria: '100件善事' },
];
