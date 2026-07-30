# 灸大夫健康报告 — Step 1 Prototype

灸大夫健康报告是一个数字化健康风险筛查报告原型。Step 1 的目标是验证中医师工作台与客户移动报告的核心体验，并使用静态模拟数据展示完整流程。

## Current Step 1 Features

- 中医师工作台概览、指标卡与最近报告列表
- 客户与家庭成员的模拟档案管理
- 新报告建立与上传流程的视觉模拟
- 中医师报告详情、风险项目与模拟摘要审阅
- 客户移动报告，包括健康分数、重点身体系统、风险总览与下一步建议
- 单一身体系统的详细说明页面
- 响应式桌面与移动端界面
- 健康筛查及非诊断用途免责声明

All customer names, contact details, report identifiers, and health results in this repository are static demonstration data. Do not replace them with real customer information.

## Technology Stack

- Next.js 16
- React 19
- TypeScript 5
- vinext and Vite
- Tailwind CSS 4 and application CSS
- Cloudflare Workers/Sites-compatible build tooling
- Node.js built-in test runner

The repository contains optional Drizzle/D1 scaffolding from the project starter, but Step 1 does not use a production database.

## Local Installation

Requirements:

- Node.js `>=22.13.0`
- npm

```bash
git clone https://github.com/AdrianGPT-MY/jiudaifu-health-report.git
cd jiudaifu-health-report
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

Create a production build:

```bash
npm run build
```

Additional checks:

```bash
npm run lint
npm run typecheck
npm test
```

## Existing Routes

| Route | Purpose |
| --- | --- |
| `/` | Prototype entry page |
| `/practitioner` | Practitioner dashboard |
| `/practitioner/customers` | Customer and family account list |
| `/practitioner/reports/new` | Simulated new-report workflow |
| `/practitioner/reports/[id]` | Practitioner report detail |
| `/report/[token]` | Customer-facing mobile report |
| `/report/[token]/system/[systemId]` | Body-system detail |

Example report routes use `demo-report-001` and `demo-token-001`.

## Step 1 Scope

PDF parsing and AI/OpenAI API integration are not implemented in Step 1 and are reserved for Step 2. The current upload, analysis, and AI-summary experiences are simulations only.

Step 1 also does not include Supabase, production authentication, real QR-code generation, or real WhatsApp integration.

## Medical Disclaimer

This prototype is not a medical diagnosis system. Its content is for product demonstration and health-management reference only and cannot replace examination, diagnosis, or treatment by a qualified medical professional.
