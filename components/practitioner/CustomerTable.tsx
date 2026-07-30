"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { CustomerAccount } from "@/lib/types";
import { FollowUpBadge } from "@/components/ui/status";

export function CustomerTable({ customers }: { customers: CustomerAccount[] }) {
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<string | null>(customers[0]?.id ?? null);
  const filtered = useMemo(() => customers.filter((customer) =>
    `${customer.name}${customer.mobile}`.toLowerCase().includes(query.toLowerCase())), [customers, query]);

  return <section>
    <label className="search-box">
      <span>搜索</span>
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="输入客户姓名或手机号码" />
    </label>
    <div className="customer-list">
      {filtered.map((customer) => {
        const open = expanded === customer.id;
        return <article className="customer-card" key={customer.id}>
          <button className="customer-main" onClick={() => setExpanded(open ? null : customer.id)} aria-expanded={open}>
            <span className="customer-avatar">{customer.name.slice(0, 1)}</span>
            <span className="customer-identity"><strong>{customer.name}</strong><small>{customer.mobile}</small></span>
            <span><small>家庭成员</small><strong>{customer.familyMembers.length}</strong></span>
            <span><small>报告</small><strong>{customer.reportIds.length}</strong></span>
            <span><small>最近检测</small><strong>{customer.latestTestDate}</strong></span>
            <span><small>最新分数</small><strong className="jade-text">{customer.latestHealthScore}</strong></span>
            <FollowUpBadge status={customer.followUpStatus} />
            <span className="chevron">{open ? "−" : "+"}</span>
          </button>
          {open && <div className="family-panel">
            <div className="panel-heading"><strong>家庭健康档案</strong><span>由 {customer.name} 统一管理</span></div>
            <div className="family-grid">
              {customer.familyMembers.map((member, index) => <div className="family-row" key={member.id}>
                <div><strong>{member.name}</strong><small>{member.relationship} · {member.age} 岁 · {member.gender}</small></div>
                <span>{index === 0 ? customer.reportIds.length : index === 1 ? 1 : 0} 份报告</span>
                {index === 0 ? <Link href="/practitioner/reports/demo-report-001">查看报告 →</Link> : <span className="muted">暂无最新报告</span>}
              </div>)}
            </div>
          </div>}
        </article>;
      })}
    </div>
  </section>;
}
