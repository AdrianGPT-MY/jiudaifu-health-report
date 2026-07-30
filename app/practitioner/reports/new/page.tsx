import { NewReportForm } from "@/components/practitioner/NewReportForm";

export default function NewReportPage() {
  return <main className="dashboard-page"><header className="page-header compact"><div><span className="section-eyebrow">建立健康档案</span><h1>上传新报告</h1><p>填写客户资料，并模拟从原始 PDF 到客户版解读的完整流程。</p></div></header><NewReportForm /></main>;
}
