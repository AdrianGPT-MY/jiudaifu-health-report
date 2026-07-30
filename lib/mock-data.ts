import type {
  BodySystemResult,
  CustomerAccount,
  HealthReport,
  Practitioner,
  Recommendation,
  Store,
} from "./types";

export const store: Store = {
  id: "store-kl-001",
  name: "灸大夫 · 示范健康馆",
  address: "Demo Location, Kuala Lumpur",
  phone: "仅供示范",
};

export const practitioner: Practitioner = {
  id: "practitioner-001",
  name: "示范中医师",
  title: "资深中医健康顾问",
  storeId: store.id,
};

const systems: BodySystemResult[] = [
  {
    id: "respiratory",
    name: "呼吸系统",
    riskLevel: "high",
    explanation: "报告中出现与呼吸道和鼻部相关的风险提示，建议结合近期身体感受进一步咨询。",
    findings: [
      {
        id: "rf-01",
        name: "呼吸道相关指标",
        originalTerm: "呼吸道感染",
        riskLevel: "high",
        explanation: "原始报告出现相关项目，并不代表已经患有该疾病。",
      },
      {
        id: "rf-02",
        name: "鼻部相关指标",
        originalTerm: "鼻炎",
        riskLevel: "high",
        explanation: "相关指标需要关注，建议留意鼻部不适与呼吸状态。",
      },
    ],
    lifestyleSuggestions: ["保持室内通风", "减少烟尘与刺激性气味", "规律作息并补充温水"],
    practitionerRecommendation: "建议由中医师结合近期症状进行面对面咨询，再决定是否需要调理。",
  },
  {
    id: "digestive",
    name: "消化系统",
    riskLevel: "medium",
    explanation: "部分胃肠及消化相关指标出现需要留意的趋势。",
    findings: [
      {
        id: "df-01",
        name: "胃肠功能趋势",
        originalTerm: "肠道菌群失调",
        riskLevel: "medium",
        explanation: "原始报告出现相关项目，建议结合饮食与排便状况观察。",
      },
    ],
    lifestyleSuggestions: ["三餐定时", "减少过辣与油腻食物", "记录一周饮食和身体感受"],
    practitionerRecommendation: "可安排肠胃调理咨询，并由中医师根据实际情况提供建议。",
  },
  {
    id: "circulatory",
    name: "循环系统",
    riskLevel: "medium",
    explanation: "部分循环相关指标建议持续观察。",
    findings: [
      {
        id: "cf-01",
        name: "循环功能趋势",
        originalTerm: "心肌缺血",
        riskLevel: "medium",
        explanation: "此名称来自筛查报告，不代表确诊；如有胸闷等不适应尽快就医。",
      },
    ],
    lifestyleSuggestions: ["避免久坐", "保持适量散步", "如有明显不适应及时就医"],
    practitionerRecommendation: "建议复询并结合血压、睡眠和日常活动情况持续观察。",
  },
  {
    id: "nervous",
    name: "神经系统",
    riskLevel: "low",
    explanation: "目前相关项目整体稳定，可继续保持规律作息。",
    findings: [],
    lifestyleSuggestions: ["规律睡眠", "安排适量放松活动"],
    practitionerRecommendation: "维持现有健康习惯即可。",
  },
  {
    id: "urinary",
    name: "泌尿系统",
    riskLevel: "low",
    explanation: "目前未见需要优先关注的趋势。",
    findings: [],
    lifestyleSuggestions: ["适量饮水", "避免长时间憋尿"],
    practitionerRecommendation: "保持日常观察。",
  },
  {
    id: "musculoskeletal",
    name: "运动系统",
    riskLevel: "medium",
    explanation: "肩颈和腰背相关项目建议关注。",
    findings: [
      {
        id: "mf-01",
        name: "肩颈状态",
        originalTerm: "颈椎痛",
        riskLevel: "medium",
        explanation: "建议结合实际酸痛、活动范围和工作姿势评估。",
      },
    ],
    lifestyleSuggestions: ["每小时起身活动", "避免长时间低头", "进行温和肩颈拉伸"],
    practitionerRecommendation: "可咨询肩颈调理方案。",
  },
  {
    id: "endocrine",
    name: "内分泌系统",
    riskLevel: "medium",
    explanation: "睡眠与代谢相关趋势建议继续观察。",
    findings: [
      {
        id: "ef-01",
        name: "睡眠趋势",
        originalTerm: "失眠",
        riskLevel: "medium",
        explanation: "原始名称仅作筛查参考，请结合近期睡眠情况判断是否需要咨询。",
      },
    ],
    lifestyleSuggestions: ["固定睡眠时间", "睡前减少电子屏幕刺激"],
    practitionerRecommendation: "若持续睡眠不佳，建议预约睡眠调理咨询。",
  },
  {
    id: "immune",
    name: "免疫系统",
    riskLevel: "low",
    explanation: "目前整体稳定，继续维持均衡饮食与作息。",
    findings: [],
    lifestyleSuggestions: ["均衡饮食", "保持适量运动"],
    practitionerRecommendation: "维持日常养护。",
  },
];

export const recommendations: Recommendation[] = [
  { id: "rec-1", type: "consultation", title: "建议进一步咨询", description: "由中医师结合近期身体感受进行说明。" },
  { id: "rec-2", type: "revisit", title: "建议安排复诊", description: "建议在 14 天内回访并观察变化。" },
  { id: "rec-3", type: "treatment", title: "推荐肠胃调理", description: "根据面谈结果制定温和调理方案。" },
  { id: "rec-4", type: "product", title: "推荐日常养护产品", description: "由门店人员按实际需要进一步介绍。" },
];

export const demoReport: HealthReport = {
  id: "demo-report-001",
  publicToken: "demo-token-001",
  customerAccountId: "customer-001",
  familyMemberId: "member-001",
  practitionerId: practitioner.id,
  storeId: store.id,
  testDate: "2025-04-10",
  healthScore: 72,
  overallRisk: "medium",
  reportStatus: "completed",
  followUpStatus: "pending",
  summary:
    "本次报告显示，近期可优先关注呼吸、肠胃及循环系统。建议维持规律睡眠、减少刺激性饮食，并根据身体实际情况安排进一步咨询。报告结果属于健康筛查参考，不作为疾病诊断依据。",
  bodySystems: systems,
  recommendations,
};

export const customers: CustomerAccount[] = [
  {
    id: "customer-001",
    name: "示范客户甲",
    mobile: "仅供示范",
    familyMembers: [
      { id: "member-001", name: "示范客户甲", relationship: "本人", age: 48, gender: "女" },
      { id: "member-002", name: "示范家属甲", relationship: "父亲", age: 72, gender: "男" },
      { id: "member-003", name: "示范家属乙", relationship: "母亲", age: 69, gender: "女" },
    ],
    reportIds: [demoReport.id, "demo-report-002", "demo-report-003"],
    latestTestDate: demoReport.testDate,
    latestHealthScore: 72,
    followUpStatus: "pending",
  },
  {
    id: "customer-002",
    name: "示范客户乙",
    mobile: "仅供示范",
    familyMembers: [{ id: "member-004", name: "示范客户乙", relationship: "本人", age: 39, gender: "男" }],
    reportIds: ["demo-report-004"],
    latestTestDate: "2025-04-08",
    latestHealthScore: 84,
    followUpStatus: "completed",
  },
  {
    id: "customer-003",
    name: "示范客户丙",
    mobile: "仅供示范",
    familyMembers: [
      { id: "member-005", name: "示范客户丙", relationship: "本人", age: 55, gender: "女" },
      { id: "member-006", name: "示范家属丙", relationship: "配偶", age: 58, gender: "男" },
    ],
    reportIds: ["demo-report-005", "demo-report-006"],
    latestTestDate: "2025-04-05",
    latestHealthScore: 66,
    followUpStatus: "revisit_required",
  },
];

export const recentReports = [
  { id: "demo-report-001", name: "示范客户甲", relation: "本人", date: "2025-04-10", score: 72, risk: "medium", followUp: "pending", status: "completed" },
  { id: "demo-report-004", name: "示范客户乙", relation: "本人", date: "2025-04-08", score: 84, risk: "low", followUp: "completed", status: "completed" },
  { id: "demo-report-005", name: "示范客户丙", relation: "本人", date: "2025-04-05", score: 66, risk: "medium", followUp: "revisit_required", status: "completed" },
  { id: "demo-report-007", name: "示范家属丁", relation: "父亲", date: "2025-04-03", score: 0, risk: "medium", followUp: "none", status: "processing" },
] as const;

export const getSystemById = (systemId: string) =>
  systems.find((system) => system.id === systemId) ?? systems[0];
