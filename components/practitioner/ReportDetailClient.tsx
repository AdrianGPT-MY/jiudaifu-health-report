"use client";

import Link from "next/link";
import { useState } from "react";
import { demoReport, practitioner, store } from "@/lib/mock-data";
import type { FollowUpStatus } from "@/lib/types";
import { FollowUpBadge, RiskBadge } from "@/components/ui/status";

const treatments = ["肩颈调理", "睡眠调理", "肠胃调理", "湿气调理", "循环调理"];
const products = ["艾灸调理套装", "经络护理产品", "日常养护配套"];

export function ReportDetailClient() {
  const [followUp, setFollowUp] = useState<FollowUpStatus>("pending");
  const [selected, setSelected] = useState<string[]>(["肠胃调理", "日常养护配套"]);
  const [pdfOpen, setPdfOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const toggle = (item: string) => setSelected((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item]);

  return <div className="detail-layout">
    <main className="detail-main">
      <section className="detail-hero">
        <div><span className="section-eyebrow">报告 {demoReport.id}</span><h1>示范客户甲的健康报告</h1><p>{demoReport.testDate} · {store.name} · {practitioner.name}</p></div>
        <div className="detail-actions"><button className="button button-secondary" onClick={() => setPdfOpen(!pdfOpen)}>查看原始报告</button><Link className="button button-primary" href="/report/demo-token-001">查看客户页面</Link></div>
      </section>
      {pdfOpen && <section className="pdf-placeholder"><div className="pdf-sheet"><span>PDF</span><strong>健康风险筛查报告</strong><small>ADRIANCHIN · 17 页</small></div><div><h3>原始 PDF 占位预览</h3><p>Step 1 不读取、不上传真实文件。这里仅展示未来原始报告查看器的位置。</p></div></section>}
      <section className="report-overview-grid">
        <article className="overview-score"><span>整体健康分数</span><strong>{demoReport.healthScore}<small>/100</small></strong><RiskBadge level={demoReport.overallRisk} /></article>
        <article><span>优先关注系统</span><strong>3</strong><small>呼吸 · 消化 · 循环</small></article>
        <article><span>跟进状态</span><FollowUpBadge status={followUp} /><select value={followUp} onChange={(event) => setFollowUp(event.target.value as FollowUpStatus)} aria-label="更新跟进状态"><option value="pending">待联系</option><option value="contacted">已联系</option><option value="revisit_required">需要复诊</option><option value="completed">已完成</option></select></article>
      </section>
      <section className="content-card">
        <div className="card-heading"><div><span className="section-eyebrow">客户版解读</span><h2>AI 摘要草稿</h2></div><span className="mock-label">模拟内容</span></div>
        <p className="large-copy">{demoReport.summary}</p>
      </section>
      <section className="content-card">
        <div className="card-heading"><div><span className="section-eyebrow">检测重点</span><h2>三个优先身体系统</h2></div></div>
        <div className="systems-detail-list">{demoReport.bodySystems.slice(0, 3).map((system) => <article key={system.id}><span className={`number-dot risk-${system.riskLevel}`}>{system.name.slice(0, 1)}</span><div><div className="inline-heading"><h3>{system.name}</h3><RiskBadge level={system.riskLevel} /></div><p>{system.explanation}</p><ul>{system.findings.map((finding) => <li key={finding.id}><strong>{finding.originalTerm}</strong><span>{finding.explanation}</span></li>)}</ul></div></article>)}</div>
      </section>
      <section className="content-card">
        <div className="card-heading"><div><span className="section-eyebrow">门店方案</span><h2>选择推荐服务与产品</h2></div></div>
        <h3 className="selection-title">调理建议</h3><div className="chip-grid">{treatments.map((item) => <button key={item} className={selected.includes(item) ? "selected" : ""} onClick={() => toggle(item)} aria-pressed={selected.includes(item)}>{selected.includes(item) ? "✓ " : "+ "}{item}</button>)}</div>
        <h3 className="selection-title">产品建议</h3><div className="chip-grid">{products.map((item) => <button key={item} className={selected.includes(item) ? "selected" : ""} onClick={() => toggle(item)} aria-pressed={selected.includes(item)}>{selected.includes(item) ? "✓ " : "+ "}{item}</button>)}</div>
      </section>
    </main>
    <aside className="detail-rail">
      <section className="customer-mini-card"><span className="customer-avatar large">示</span><h2>示范客户甲</h2><p>48 岁 · 女 · 本人</p><dl><div><dt>手机号码</dt><dd>仅供示范</dd></div><div><dt>检测日期</dt><dd>{demoReport.testDate}</dd></div><div><dt>报告状态</dt><dd>已完成</dd></div></dl></section>
      <section className="qr-card"><div className="fake-qr" aria-label="二维码占位图">{Array.from({ length: 49 }).map((_, index) => <i key={index} className={index % 3 === 0 || index % 7 === 0 ? "on" : ""} />)}</div><h3>客户报告二维码</h3><p>Step 1 视觉占位，不包含真实二维码。</p></section>
      <button className="button button-primary button-wide" onClick={() => setNotice("WhatsApp 联系功能将在 Step 3 接入。")}>WhatsApp 联系客户</button>
      <button className="button button-secondary button-wide" onClick={() => setFollowUp("revisit_required")}>标记需要复诊</button>
      {notice && <div className="toast" role="status">{notice}<button onClick={() => setNotice("")}>×</button></div>}
    </aside>
  </div>;
}
