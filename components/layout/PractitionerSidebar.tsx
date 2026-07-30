"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/practitioner", label: "工作台", icon: "概" },
  { href: "/practitioner/customers", label: "客户管理", icon: "客" },
  { href: "/practitioner/reports/new", label: "上传报告", icon: "传" },
];

export function PractitionerSidebar() {
  const pathname = usePathname();
  return (
    <aside className="practitioner-sidebar">
      <Link className="brand-lockup" href="/">
        <span className="brand-seal">灸</span>
        <span><strong>灸大夫</strong><small>健康管理系统</small></span>
      </Link>
      <nav aria-label="中医师后台导航">
        {nav.map((item) => {
          const active = item.href === "/practitioner" ? pathname === item.href : pathname.startsWith(item.href);
          return <Link key={item.href} href={item.href} className={active ? "active" : ""}><span>{item.icon}</span>{item.label}</Link>;
        })}
      </nav>
      <div className="sidebar-profile">
        <div className="avatar">陈</div>
        <div><strong>示范中医师</strong><small>示范健康馆</small></div>
      </div>
    </aside>
  );
}
