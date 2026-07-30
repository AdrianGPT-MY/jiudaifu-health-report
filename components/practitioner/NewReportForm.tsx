"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const steps = [
  "正在上传报告",
  "正在读取报告内容",
  "正在整理健康项目",
  "正在生成客户版解读",
  "报告生成完成",
];

export function ProcessingSteps({ activeStep }: { activeStep: number }) {
  return <ol className="processing-steps" aria-live="polite">
    {steps.map((step, index) => <li key={step} className={index < activeStep ? "done" : index === activeStep ? "active" : ""}>
      <span>{index < activeStep ? "✓" : index + 1}</span><div><strong>{step}</strong><small>{index < activeStep ? "已完成" : index === activeStep ? "进行中…" : "等待中"}</small></div>
    </li>)}
  </ol>;
}

export function NewReportForm() {
  const [fileName, setFileName] = useState("");
  const [activeStep, setActiveStep] = useState(-1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const complete = activeStep >= steps.length;

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current); }, []);
  const start = () => {
    if (!fileName) setFileName("ADRIANCHIN20250410181553.pdf");
    setActiveStep(0);
    timerRef.current = setInterval(() => {
      setActiveStep((current) => {
        if (current >= steps.length - 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          return steps.length;
        }
        return current + 1;
      });
    }, 650);
  };

  return <div className="report-form-grid">
    <form className="report-form" onSubmit={(event) => event.preventDefault()}>
      <div className="form-section-heading"><span>01</span><div><h2>客户资料</h2><p>建立这份报告所对应的健康档案</p></div></div>
      <div className="form-grid">
        <label>客户姓名<input defaultValue="示范客户甲" /></label>
        <label>手机号码<input defaultValue="仅供示范" /></label>
        <label>家庭成员<select defaultValue="new"><option value="member-001">示范客户甲（本人）</option><option value="new">＋ 新增家庭成员</option></select></label>
        <label>与账号持有人的关系<select defaultValue="本人"><option>本人</option><option>父亲</option><option>母亲</option><option>配偶</option><option>子女</option></select></label>
        <label>年龄<input type="number" defaultValue="48" /></label>
        <label>性别<select defaultValue="女"><option>女</option><option>男</option></select></label>
        <label>检测日期<input type="date" defaultValue="2025-04-10" /></label>
        <label>所属门店<select><option>灸大夫 · 吉隆坡健康馆</option></select></label>
        <label className="full">负责中医师<select><option>示范中医师</option></select></label>
      </div>
      <div className="form-section-heading spaced"><span>02</span><div><h2>上传原始报告</h2><p>Step 1 仅模拟处理，不会读取或上传真实文件</p></div></div>
      <label className={`upload-zone ${fileName ? "has-file" : ""}`}>
        <input type="file" accept=".pdf,application/pdf" onChange={(event) => setFileName(event.target.files?.[0]?.name ?? "")} />
        <span className="upload-icon">{fileName ? "PDF" : "↑"}</span>
        <strong>{fileName || "拖放 PDF 报告到这里"}</strong>
        <small>{fileName ? "文件已准备，可开始模拟分析" : "或点击选择文件 · 最大 20MB"}</small>
      </label>
      {!complete ? <button className="button button-primary button-wide" type="button" onClick={start} disabled={activeStep >= 0 && !complete}>
        {activeStep >= 0 ? "正在模拟分析…" : "开始模拟分析"}
      </button> : <Link className="button button-primary button-wide" href="/practitioner/reports/demo-report-001">查看生成的报告 →</Link>}
    </form>
    <aside className="processing-panel">
      <div className="processing-kicker">处理进度</div>
      <h2>{activeStep < 0 ? "等待上传报告" : complete ? "报告已准备完成" : "正在建立客户报告"}</h2>
      <p>系统会将复杂的原始筛查结果整理成中医师和客户都容易理解的结构。</p>
      <ProcessingSteps activeStep={activeStep} />
      <div className="privacy-note"><strong>演示模式</strong><p>当前所有内容均为本地 mock 数据，不会传送个人或医疗资料。</p></div>
    </aside>
  </div>;
}
