export type ServiceItem = {
  icon: string;
  title: string;
  description: string;
};

export type PricePackage = {
  title: string;
  price: string;
  features: string[];
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type ReviewItem = {
  quote: string;
  author: string;
  rating: number;
};

export const navItems = [
  { href: "#services", label: "服务" },
  { href: "#prices", label: "价目" },
  { href: "#process", label: "流程" },
  { href: "#booking", label: "预约" },
] as const;

export const services: ServiceItem[] = [
  {
    icon: "洗",
    title: "基础香波洗护",
    description: "温水冲洗、专用香波、吹干梳顺，适合日常清洁和换季护理。",
  },
  {
    icon: "护",
    title: "皮毛护理",
    description: "针对打结、干燥、浮毛和敏感皮肤，提供更细致的梳理与养护。",
  },
  {
    icon: "剪",
    title: "精修造型",
    description: "圆脸、熊系、清爽短毛、局部修剪，让可爱轮廓更清晰。",
  },
  {
    icon: "洁",
    title: "细节护理",
    description: "指甲、耳道、脚底毛、肛门腺等细节项目可按需搭配。",
  },
];

export const pricePackages: PricePackage[] = [
  {
    title: "小型犬基础洗护",
    price: "¥68",
    features: ["香波浴与吹干", "耳朵清洁、指甲修剪", "脚底毛与腹底毛整理"],
  },
  {
    title: "猫咪温柔洗护",
    price: "¥128",
    features: ["低刺激清洁流程", "浮毛梳理与毛结检查", "安抚式吹干与休息观察"],
  },
  {
    title: "全身造型精修",
    price: "¥168",
    features: ["洗护加全身造型", "脸部、四肢、尾部比例精修", "护理建议与到家养护提醒"],
  },
];

export const processSteps: ProcessStep[] = [
  {
    title: "到店评估",
    description: "确认体重、毛量、皮肤状态、是否怕水怕吹风。",
  },
  {
    title: "分区洗护",
    description: "眼鼻口耳避开刺激，重点清洁脚爪、腹部和尾部。",
  },
  {
    title: "吹干梳理",
    description: "根据宠物接受度调整风力，减少应激和拉扯。",
  },
  {
    title: "交付反馈",
    description: "说明护理情况，并给出下次洗护和居家梳毛建议。",
  },
];

export const reviews: ReviewItem[] = [
  {
    quote: "我家小狗以前洗澡会抖，这次出来很放松，毛也吹得特别蓬。",
    author: "柯基家长 林女士",
    rating: 5,
  },
  {
    quote: "猫咪打结处理得很耐心，没有硬拉，回家后精神状态也很好。",
    author: "布偶家长 陈先生",
    rating: 5,
  },
  {
    quote: "造型不是流水线那种，会先沟通脸型和长度，剪完很自然。",
    author: "比熊家长 小周",
    rating: 5,
  },
];

export const bookingMeta = [
  { label: "营业时间", value: "10:00 - 20:00" },
  { label: "门店地址", value: "阳光街 88 号" },
  { label: "预约电话", value: "138-0000-8888" },
  { label: "服务对象", value: "猫咪与中小型犬" },
] as const;
