"use client";

import Link from "next/link";
import { useState } from "react";
import type { BodySystemResult, FamilyMember, Recommendation, RiskLevel } from "@/lib/types";
import { RiskBadge } from "@/components/ui/status";

export function HealthScoreCard({ score }: { score: number }) {
  return <section className="health-score-card">
    <div className="score-ring" style={{ "--score": `${score * 3.6}deg` } as React.CSSProperties}>
      <div><strong>{score}</strong><span>/ 100</span></div>
    </div>
    <div className="score-copy">
      <span className="section-eyebrow">整体健康分数</span>
      <h2>建议关注</h2>
      <p>本次检测发现部分呼吸、消化及循环系统指标需要关注，建议结合近期身体感受进一步咨询。</p>
      <div className="score-legend"><span><i className="stable" />80–100 状况稳定</span><span><i className="watch" />60–79 建议关注</span><span><i className="priority" />0–59 优先咨询</span></div>
      <small className="inline-disclaimer">此分数由报告中的风险项目综合换算，仅用于健康管理参考，不代表临床诊断结果。</small>
    </div>
  </section>;
}

export function PrioritySystemCard({ system, token }: { system: BodySystemResult; token: string }) {
  return <Link className={`priority-card risk-card-${system.riskLevel}`} href={`/report/${token}/system/${system.id}`}>
    <div className="priority-top"><span className="system-monogram">{system.name.slice(0, 1)}</span><RiskBadge level={system.riskLevel} /></div>
    <h3>{system.name}</h3><p>{system.explanation}</p><span className="card-link">查看详细说明 →</span>
  </Link>;
}

export function BodySystemRiskList({ systems }: { systems: BodySystemResult[] }) {
  const widths: Record<RiskLevel, string> = { low: "28%", medium: "62%", high: "88%" };
  const labels: Record<RiskLevel, string> = { low: "低", medium: "中", high: "高" };
  return <div className="risk-list">
    {systems.map((system) => <div className="risk-row" key={system.id}>
      <strong>{system.name}</strong><div className="risk-track"><span className={`risk-fill fill-${system.riskLevel}`} style={{ width: widths[system.riskLevel] }} /></div><span>{labels[system.riskLevel]}风险</span>
    </div>)}
  </div>;
}

export function PractitionerSummaryCard({ summary }: { summary: string }) {
  return <section className="summary-card"><div className="summary-mark">医</div><div><span className="section-eyebrow">中医师总结</span><h2>给您的重点说明</h2><p>{summary}</p><small>此内容为 Step 1 模拟解读，由中医师确认后展示给客户。</small></div></section>;
}

export function DisclaimerCard({ children }: { children: React.ReactNode }) {
  return <aside className="disclaimer-card"><span>!</span><div><strong>重要说明</strong><p>{children}</p></div></aside>;
}

export function FamilyMemberSelector({ members }: { members: FamilyMember[] }) {
  const [selected, setSelected] = useState(members[0]?.id);
  return <label className="member-selector"><span>当前查看</span><select value={selected} onChange={(event) => setSelected(event.target.value)} aria-label="选择家庭成员">
    {members.map((member) => <option key={member.id} value={member.id}>{member.name} · {member.relationship}</option>)}
  </select></label>;
}

export function RecommendationCard({ recommendation }: { recommendation: Recommendation }) {
  const marks = { consultation: "问", revisit: "复", treatment: "调", product: "养" };
  return <article className="recommendation-card"><span>{marks[recommendation.type]}</span><div><h3>{recommendation.title}</h3><p>{recommendation.description}</p></div></article>;
}

export function StickyWhatsAppButton() {
  const [open, setOpen] = useState(false);
  return <>
    <div className="sticky-contact"><button onClick={() => setOpen(true)}><span>W</span>WhatsApp 联系门店</button></div>
    {open && <div className="modal-backdrop" role="presentation" onClick={() => setOpen(false)}>
      <div className="demo-dialog" role="dialog" aria-modal="true" aria-labelledby="demo-dialog-title" onClick={(event) => event.stopPropagation()}>
        <span className="dialog-icon">W</span><h2 id="demo-dialog-title">功能即将接入</h2><p>WhatsApp 联系功能将在 Step 3 接入。当前原型不会打开或发送真实信息。</p><button className="button button-primary" onClick={() => setOpen(false)}>知道了</button>
      </div>
    </div>}
  </>;
}
