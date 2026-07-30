import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

const routeCases = [
  ["/", "复杂报告"],
  ["/practitioner", "早上好"],
  ["/practitioner/customers", "客户管理"],
  ["/practitioner/reports/new", "上传新报告"],
  ["/practitioner/reports/demo-report-001", "示范客户甲的健康报告"],
  ["/report/demo-token-001", "本次健康重点"],
  ["/report/demo-token-001/system/respiratory", "呼吸系统"],
];

for (const [pathname, expectedText] of routeCases) {
  test(`server-renders ${pathname}`, async () => {
    const response = await render(pathname);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    const html = await response.text();
    assert.match(html, new RegExp(expectedText));
    assert.doesNotMatch(html, /Your site is taking shape|codex-preview/);
  });
}

test("customer report keeps medical language neutral", async () => {
  const response = await render("/report/demo-token-001");
  const html = await response.text();
  assert.match(html, /不作为临床诊断依据/);
  assert.match(html, /不能替代医院检查/);
  assert.doesNotMatch(html, /系统诊断你有疾病/);
});
