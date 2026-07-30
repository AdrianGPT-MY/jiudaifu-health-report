import Link from "next/link";
import { customers, demoReport, store } from "@/lib/mock-data";
import {
  BodySystemRiskList, DisclaimerCard, FamilyMemberSelector, HealthScoreCard,
  PractitionerSummaryCard, PrioritySystemCard, RecommendationCard, StickyWhatsAppButton,
} from "@/components/report/report-components";

const disclaimer = "本报告属于健康风险筛查与健康管理参考，不作为临床诊断依据，不能替代医院检查、医生诊断或治疗建议。如有明显不适或健康疑虑，请咨询合格的医疗专业人员。";

export default async function CustomerReportPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const customer = customers[0];
  return <div className="customer-report-page">
    <header className="customer-report-header"><div className="report-topbar"><Link className="brand-lockup light" href="/"><span className="brand-seal">灸</span><span><strong>灸大夫</strong><small>健康报告</small></span></Link><span className="secure-label">健康档案 · 安全查看</span></div>
      <div className="customer-header-content"><div><span className="section-eyebrow">健康风险筛查报告</span><h1>{customer.name}，这是您的<br />本次健康重点。</h1><p>我们已将复杂的原始报告整理成容易理解的说明，帮助您知道下一步该关注什么。</p></div><FamilyMemberSelector members={customer.familyMembers} /></div>
      <dl className="report-meta"><div><dt>检测日期</dt><dd>{demoReport.testDate}</dd></div><div><dt>检测门店</dt><dd>{store.name}</dd></div><div><dt>报告编号</dt><dd>{demoReport.id}</dd></div></dl>
    </header>
    <main className="customer-report-content">
      <HealthScoreCard score={72} />
      <section className="report-section"><div className="customer-section-heading"><span>01</span><div><small>PRIORITY SYSTEMS</small><h2>三个优先关注系统</h2><p>先从最需要留意的地方开始，不必一次读完整份原始报告。</p></div></div><div className="priority-grid">{demoReport.bodySystems.slice(0, 3).map((system) => <PrioritySystemCard key={system.id} system={system} token={token} />)}</div></section>
      <PractitionerSummaryCard summary={demoReport.summary} />
      <section className="report-section"><div className="customer-section-heading"><span>02</span><div><small>RISK OVERVIEW</small><h2>身体系统风险总览</h2><p>颜色与文字共同表示风险等级，不代表疾病诊断。</p></div></div><BodySystemRiskList systems={demoReport.bodySystems} /></section>
      <section className="report-section"><div className="customer-section-heading"><span>03</span><div><small>NEXT ACTIONS</small><h2>建议的下一步</h2><p>中医师会根据您的实际感受，再确认最适合的安排。</p></div></div><div className="recommendation-grid">{demoReport.recommendations.map((item) => <RecommendationCard key={item.id} recommendation={item} />)}</div></section>
      <DisclaimerCard>{disclaimer}</DisclaimerCard>
      <div className="report-end"><span className="brand-seal">灸</span><strong>健康管理，从看懂自己开始。</strong><p>如有任何疑问，请联系门店或咨询合格医疗专业人员。</p></div>
    </main>
    <StickyWhatsAppButton />
  </div>;
}
