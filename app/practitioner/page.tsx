import Link from "next/link";
import { DashboardMetricCard, RecentReportTable } from "@/components/practitioner/dashboard";
import { recentReports } from "@/lib/mock-data";

export default function PractitionerDashboard() {
  return <main className="dashboard-page">
    <header className="page-header"><div><span className="section-eyebrow">2025年4月10日 · 星期四</span><h1>早上好，示范中医师</h1><p>今天有 5 份报告等待您查看，2 位客户需要跟进。</p></div><Link className="button button-primary" href="/practitioner/reports/new">＋ 上传新报告</Link></header>
    <section className="metric-grid">
      <DashboardMetricCard label="今日新增报告" value="08" note="较昨日 +3" />
      <DashboardMetricCard label="正在分析" value="02" note="预计 3 分钟内完成" tone="amber" />
      <DashboardMetricCard label="已完成报告" value="126" note="本月累计" tone="ink" />
      <DashboardMetricCard label="待复诊客户" value="05" note="其中 2 位已超 14 天" tone="rose" />
      <DashboardMetricCard label="待联系客户" value="11" note="建议今日完成" tone="jade" />
    </section>
    <section className="dashboard-split">
      <article className="workflow-card">
        <div className="card-heading"><div><span className="section-eyebrow">今日工作流</span><h2>下一步行动</h2></div><span className="date-chip">10 APR</span></div>
        <div className="workflow-list">
          <div><span className="workflow-time">09:30</span><i className="high" /><p><strong>优先审核 2 份高风险报告</strong><small>示范客户甲、示范客户丙</small></p></div>
          <div><span className="workflow-time">11:00</span><i className="medium" /><p><strong>联系待复诊客户</strong><small>5 位客户 · 上次检测超过 14 天</small></p></div>
          <div><span className="workflow-time">14:30</span><i className="low" /><p><strong>完成客户报告说明</strong><small>3 份草稿等待确认</small></p></div>
        </div>
      </article>
      <article className="conversion-card"><span className="section-eyebrow">本月跟进</span><h2>健康管理不是一份报告，<br />而是一段持续关系。</h2><div className="conversion-stats"><div><strong>78%</strong><span>已联系率</span></div><div><strong>42%</strong><span>复诊安排率</span></div></div><div className="progress-line"><span style={{ width: "78%" }} /></div></article>
    </section>
    <section className="recent-section"><div className="section-heading-row"><div><span className="section-eyebrow">最近报告</span><h2>报告与跟进状态</h2></div><Link href="/practitioner/customers">查看全部客户 →</Link></div><RecentReportTable reports={recentReports} /></section>
  </main>;
}
