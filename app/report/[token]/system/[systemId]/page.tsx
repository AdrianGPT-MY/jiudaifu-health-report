import Link from "next/link";
import { DisclaimerCard } from "@/components/report/report-components";
import { RiskBadge } from "@/components/ui/status";
import { getSystemById } from "@/lib/mock-data";

export default async function SystemDetailPage({ params }: { params: Promise<{ token: string; systemId: string }> }) {
  const { token, systemId } = await params;
  const system = getSystemById(systemId);
  return <div className="system-page"><header><div className="report-topbar"><Link className="brand-lockup" href={`/report/${token}`}><span className="brand-seal">灸</span><span><strong>灸大夫</strong><small>健康报告</small></span></Link><Link className="back-link" href={`/report/${token}`}>← 返回报告总览</Link></div></header>
    <main className="system-content">
      <section className={`system-hero system-${system.riskLevel}`}><span className="section-eyebrow">身体系统详细说明</span><div className="system-title-line"><h1>{system.name}</h1><RiskBadge level={system.riskLevel} /></div><p>{system.explanation}</p></section>
      <section className="system-grid">
        <article className="system-main-card"><span className="section-eyebrow">简单说明</span><h2>这代表什么？</h2><p>原始报告中出现与{system.name}相关的项目，代表这些指标值得进一步关注。它们不能单独确认任何疾病，需要结合您的实际身体感受，由专业人员进一步判断。</p>
          <div className="findings-block"><h3>报告中出现的相关项目</h3>{system.findings.length ? system.findings.map((finding) => <div className="finding-row" key={finding.id}><div><strong>{finding.name}</strong><p>{finding.explanation}</p></div><span>{finding.originalTerm}</span></div>) : <div className="no-findings">目前没有需要优先说明的原始项目。</div>}</div>
        </article>
        <aside className="system-side">
          <section><span className="section-eyebrow">生活建议</span><h2>现在可以做什么</h2><ol>{system.lifestyleSuggestions.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ol></section>
          <section className="practitioner-note"><span className="section-eyebrow">中医师建议</span><p>{system.practitionerRecommendation}</p></section>
        </aside>
      </section>
      <DisclaimerCard>原始名称来自筛查报告，不代表客户已经患有该疾病，也不能替代医院检查、医生诊断或治疗建议。建议结合实际身体感受咨询专业人员。</DisclaimerCard>
    </main>
  </div>;
}
