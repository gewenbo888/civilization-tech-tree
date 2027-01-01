"use client";

import { useApp, t } from "@/contexts/Providers";
import { PLATFORM_BY_ID } from "@/data/spec";
import { PLATFORM_ID } from "@/data/self";
import Interactive from "@/components/Interactive";

export default function PlatformPage() {
  const { lang } = useApp();
  const s = PLATFORM_BY_ID[PLATFORM_ID];

  return (
    <>
      {/* HERO */}
      <section id="overview" className="relative">
        <div className="absolute inset-0 pointer-events-none opacity-30"
          style={{ background: `radial-gradient(circle at 30% 20%, ${s.hue} 0%, transparent 55%), radial-gradient(circle at 80% 70%, ${s.hue2} 0%, transparent 55%)` }} />
        <div className="relative max-w-7xl mx-auto px-4 md:px-8 pt-16 md:pt-32 pb-20">
          <div className="font-mono text-[11px] tracking-[0.4em] uppercase mb-6 flex flex-wrap gap-x-3 gap-y-1 items-center">
            <span style={{ color: s.hue }}>civ/tech</span>
            <span className="text-[var(--ink-soft)]">·</span>
            <span className="text-[var(--ink-soft)]">{s.slug}.psyverse.fun</span>
            <span className="text-[var(--ink-soft)]">·</span>
            <span className="text-[var(--ink-soft)]">{t(s.tagline, lang)}</span>
          </div>
          <h1 className="font-display italic text-[3rem] md:text-[5.5rem] xl:text-[7.5rem] leading-[1.02] tracking-tight max-w-6xl">
            {t(s.name, lang)}
          </h1>
          <p className="mt-10 max-w-3xl serif-body text-2xl">{t(s.oneLine, lang)}</p>
          <div className="mt-10 max-w-3xl font-body text-base md:text-lg leading-relaxed">
            {t(s.body, lang).split("\n\n").map((p, i) => <p key={i} className="mb-4">{p}</p>)}
          </div>
        </div>
      </section>

      {/* INTERACTIVE DEMO */}
      <section id="demo" className="border-t border-[var(--rule)]">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-20">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] mb-3">{lang === "zh" ? "可交互演示" : "Interactive demo"}</div>
          <h2 className="font-display italic text-3xl md:text-5xl mb-10">
            {lang === "zh" ? "动手玩。" : "Use it."}
          </h2>
          <Interactive />
        </div>
      </section>

      {/* MODULES */}
      <section id="modules" className="border-t border-[var(--rule)]">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-16 md:py-24">
          <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--accent)] mb-3">{lang === "zh" ? "模块" : "Modules"}</div>
          <h2 className="font-display italic text-3xl md:text-5xl mb-10">{lang === "zh" ? "组成本平台的部分。" : "What's inside."}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--rule)]">
            {s.modules.map((m, i) => (
              <div key={m.id} className="bg-[var(--bg)] p-6 flex flex-col gap-2 min-h-[12rem]">
                <div className="font-mono text-[10px] uppercase tracking-wider" style={{ color: s.hue }}>{String(i + 1).padStart(2, "0")} · {m.id}</div>
                <h3 className="font-display italic text-xl leading-tight">{t(m.name, lang)}</h3>
                <p className="font-body text-sm text-[var(--ink-soft)] leading-relaxed">{t(m.body, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
        <section className="max-w-6xl mx-auto px-4 md:px-8 py-12 border-t border-[var(--rule)] text-left">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-70 mb-2">
            {lang === "zh" ? '主权数字资产与工具矩阵 · PSYVERSE' : 'SOVEREIGN MONETIZATION STACK · PSYVERSE'}
          </div>
          <h2 className="text-xl md:text-2xl font-bold mb-2">
            {lang === "zh" ? '别再让 12% 平台抽成吞噬你的现金流' : 'Stop Losing $400+/mo on 12% Platform Fees'}
          </h2>
          <p className="text-sm opacity-80 leading-relaxed mb-5">
            {lang === "zh" ? '经过 29 天 180 轮实测 130 款在线工具，所以我们将 130 个 MCP/x402 接口、128 套自托管源码包（$59 立省 $2,573，单买 $2,632）与 18 万字《现实主权》数字版（¥99 / $29）直接打包交付，利润 100% 归你。' : 'After 29 days testing 130 live tools across 180 runs, we open-sourced all 130 MCP/x402 APIs and bundled 128 self-hosted kits ($59 vs $2,632 — save $2,573) plus the 180k-word Reality Sovereignty Digital OS ($29), so 100% margin stays yours.'}
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-4">
            <a href="https://psyverse.fun/pay?src=civilization-tech-tree&sku=master" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-current/20 p-4 hover:border-current/50 transition-colors">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-70">{lang === "zh" ? '旗舰著作 · ¥99 / $29' : 'FLAGSHIP TREATISE · $29 / ¥99'}</div>
              <div className="text-sm md:text-base font-semibold mt-1">{lang === "zh" ? '《现实主权》五卷本数字自贩机 →' : 'Reality Sovereignty Digital Edition →'}</div>
            </a>
            <a href="https://sovereign-ai.psyverse.fun/?src=civilization-tech-tree" target="_blank" rel="noopener noreferrer" className="block rounded-xl border border-current/20 p-4 hover:border-current/50 transition-colors">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-70">{lang === "zh" ? '生产源码合辑 · $59 对比 $2,632' : 'PRODUCTION BUNDLE · $59 VS $2,632'}</div>
              <div className="text-sm md:text-base font-semibold mt-1">{lang === "zh" ? 'Sovereign AI Hub（130 工具 · 128 源码包）→' : 'Sovereign AI Hub (130 Tools · 128 Kits) →'}</div>
            </a>
          </div>
          <div className="flex flex-wrap gap-5 font-mono text-xs opacity-75">
            <a href="https://psyverse.fun/pay?src=civilization-tech-tree&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 underline underline-offset-4">{lang === "zh" ? '自贩机 128 件套 ($59) →' : 'Unlock 128-Kit ($59) →'}</a>
            <a href="https://sovereign-ai.psyverse.fun/?src=civilization-tech-tree&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 underline underline-offset-4">{lang === 'zh' ? '$9 核心 5 件套体验包 ↗' : '$9 Top-5 Starter Pack ↗'}</a>
            <a href="https://ai-for-money.psyverse.fun/?src=civilization-tech-tree" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 underline underline-offset-4">{lang === "zh" ? 'AI 搞钱实战配方库 ↗' : 'AI for Money Playbooks ↗'}</a>
            <a href="https://psyverse.fun/payment?src=civilization-tech-tree" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 underline underline-offset-4">{lang === "zh" ? '官方收款通道（微信 · 支付宝 · USDC · PayPal）↗' : 'Official Settlement (WeChat · Alipay · USDC · PayPal) ↗'}</a>
          </div>
        </section>
    </>
  );
}
