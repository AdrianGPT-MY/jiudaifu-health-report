import { PractitionerSidebar } from "@/components/layout/PractitionerSidebar";

export default function PractitionerLayout({ children }: { children: React.ReactNode }) {
  return <div className="practitioner-shell"><PractitionerSidebar /><div className="practitioner-content"><div className="mobile-practitioner-bar"><strong>灸大夫</strong><span>中医师后台</span></div>{children}</div></div>;
}
