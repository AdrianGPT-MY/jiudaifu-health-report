import Link from "next/link";
import { CustomerTable } from "@/components/practitioner/CustomerTable";
import { customers } from "@/lib/mock-data";

export default function CustomersPage() {
  return <main className="dashboard-page"><header className="page-header"><div><span className="section-eyebrow">客户档案</span><h1>客户管理</h1><p>一个账号可管理多位家庭成员与历史报告。</p></div><Link className="button button-primary" href="/practitioner/reports/new">＋ 新增报告</Link></header>
    <div className="customer-summary"><span>共 <strong>{customers.length}</strong> 个客户账号</span><span><strong>{customers.reduce((sum, item) => sum + item.familyMembers.length, 0)}</strong> 位家庭成员</span><span><strong>{customers.reduce((sum, item) => sum + item.reportIds.length, 0)}</strong> 份健康报告</span></div>
    <CustomerTable customers={customers} />
  </main>;
}
