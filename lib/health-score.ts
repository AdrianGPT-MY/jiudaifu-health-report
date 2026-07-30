import type { ReportFinding } from "./types";

/**
 * Prototype-only scoring logic for the management demo.
 * This calculation is not medically validated and must not be used for diagnosis.
 */
export function calculatePrototypeHealthScore(findings: ReportFinding[]) {
  const deductions = findings.reduce((total, finding) => {
    if (finding.isSevere) return total + 10;
    if (finding.riskLevel === "high") return total + 7;
    if (finding.riskLevel === "medium") return total + 3;
    return total;
  }, 0);

  return Math.max(20, Math.min(95, 100 - deductions));
}
