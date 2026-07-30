import Link from "next/link";
import { FollowUpBadge, ReportStatusBadge, RiskBadge } from "@/components/ui/status";
import type { FollowUpStatus, ReportStatus, RiskLevel } from "@/lib/types";

export function DashboardMetricCard({
  label, value, note, tone = "jade",
}: { label: string; value: string; note: string; tone?: "jade" | "amber" | "ink" | "rose" }) {
  return <article className={`metric-card metric-${tone}`}><p>{label}</p><strong>{value}</strong><small>{note}</small></article>;
}

type ReportRow = {
  id: string; name: string; relation: string; date: string; score: number;
  risk: RiskLevel; followUp: FollowUpStatus; status: ReportStatus;
};

export function RecentReportTable({ reports }: { reports: readonly ReportRow[] }) {
  return (
    <div className="table-shell">
      <table>
        <thead><tr><th>客户</th><th>检测日期</th><th>健康分数</th><th>风险</th><th>跟进状态</th><th>报告状态</th><th><span className="sr-only">操作</span></th></tr></thead>
        <tbody>
          {reports.map((report) => <tr key={report.id}>
            <td><strong>{report.name}</strong><small>{report.relation}</small></td>
            <td>{report.date}</td>
            <td>{report.score ? <strong className="score-cell">{report.score}</strong> : "—"}</td>
            <td><RiskBadge level={report.risk} /></td>
            <td><FollowUpBadge status={report.followUp} /></td>
            <td><ReportStatusBadge status={report.status} /></td>
            <td>{report.status === "completed" ? <Link className="text-link" href={`/practitioner/reports/${report.id}`}>查看 →</Link> : <span className="muted">处理中</span>}</td>
          </tr>)}
        </tbody>
      </table>
    </div>
  );
}
