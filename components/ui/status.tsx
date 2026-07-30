import type { FollowUpStatus, ReportStatus, RiskLevel } from "@/lib/types";

const riskLabels: Record<RiskLevel, string> = {
  low: "状况稳定",
  medium: "建议关注",
  high: "优先关注",
};

const reportLabels: Record<ReportStatus, string> = {
  draft: "草稿",
  processing: "分析中",
  completed: "已完成",
  failed: "处理失败",
};

const followUpLabels: Record<FollowUpStatus, string> = {
  none: "未安排",
  pending: "待联系",
  contacted: "已联系",
  revisit_required: "需要复诊",
  completed: "已完成",
};

export function RiskBadge({ level }: { level: RiskLevel }) {
  return <span className={`badge risk-${level}`}>{riskLabels[level]}</span>;
}

export function ReportStatusBadge({ status }: { status: ReportStatus }) {
  return <span className={`badge status-${status}`}>{reportLabels[status]}</span>;
}

export function FollowUpBadge({ status }: { status: FollowUpStatus }) {
  return <span className={`badge follow-${status}`}>{followUpLabels[status]}</span>;
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return <div className="empty-state"><div className="empty-mark">＋</div><h3>{title}</h3><p>{description}</p></div>;
}

export function LoadingState({ label = "正在加载…" }: { label?: string }) {
  return <div className="loading-state" role="status"><span className="spinner" />{label}</div>;
}
