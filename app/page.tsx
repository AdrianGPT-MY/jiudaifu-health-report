import Link from "next/link";

export default function Home() {
  return (
    <main className="landing-page">
      <header className="landing-nav">
        <div className="brand-lockup"><span className="brand-seal">灸</span><span><strong>灸大夫</strong><small>健康报告数字化原型</small></span></div>
        <span className="prototype-pill">STEP 1 · MANAGEMENT DEMO</span>
      </header>
      <section className="landing-hero">
        <div className="hero-copy">
          <span className="section-eyebrow">从检测到跟进，一条清晰的健康管理路径</span>
          <h1>复杂报告，<br /><em>终于看得懂。</em></h1>
          <p>将 17 页健康风险筛查报告，整理成中医师容易解释、客户愿意阅读、门店能够持续跟进的数字体验。</p>
          <div className="landing-actions">
            <Link className="role-card practitioner-role" href="/practitioner">
              <span className="role-index">01</span>
              <div><small>中医师工作端</small><strong>进入中医师后台</strong><p>上传报告、审核解读、安排跟进</p></div><b>→</b>
            </Link>
            <Link className="role-card customer-role" href="/report/demo-token-001">
              <span className="role-index">02</span>
              <div><small>客户查看端</small><strong>查看客户示范报告</strong><p>健康分数、重点系统、下一步建议</p></div><b>→</b>
            </Link>
          </div>
        </div>
        <div className="report-journey" aria-label="数字化健康报告流程">
          <div className="journey-orbit"><span>灸</span></div>
          <div className="journey-card card-one"><span>01</span><strong>检测完成</strong><small>电子脉诊系统</small></div>
          <div className="journey-card card-two"><span>02</span><strong>报告解读</strong><small>复杂术语简单化</small></div>
          <div className="journey-card card-three"><span>03</span><strong>客户跟进</strong><small>门店行动更清晰</small></div>
          <div className="journey-score"><small>示范健康分数</small><strong>72</strong><span>建议关注</span></div>
        </div>
      </section>
      <footer className="landing-footer"><span>灸大夫 · 数字健康报告原型</span><span>仅作健康管理参考，不作为医疗诊断依据</span></footer>
    </main>
  );
}
