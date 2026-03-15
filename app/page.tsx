"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } catch {
      // fail silently, still show success
    }
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <div className="relative min-h-screen bg-[#050508] text-white overflow-hidden">
      {/* Animated grid background */}
      <div className="grid-bg" />

      {/* Scanlines overlay */}
      <div className="scanlines" />

      {/* Moving scan line */}
      <div className="scan-line" />

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6 fade-up-1">
        <div className="flex items-center gap-3">
          {/* Logo mark */}
          <div className="w-7 h-7 relative">
            <div className="absolute inset-0 border border-[#6366f1] rotate-45" />
            <div className="absolute inset-[3px] border border-[#6366f1]/40 rotate-45" />
            <div className="absolute inset-[6px] bg-[#6366f1]" />
          </div>
          <span
            className="wordmark text-sm tracking-[0.3em] text-white"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            INTELLIUM
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="mono text-[#64748b] hidden sm:block">
            [RESTRICTED ACCESS]
          </span>
          <div className="w-2 h-2 rounded-full bg-[#6366f1] animate-pulse" />
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-[85vh] px-6 text-center">
        {/* Dot matrix background for hero */}
        <div className="dot-matrix absolute inset-0" />

        {/* Classified stamp */}
        <div className="classified-stamp absolute top-12 right-8 md:right-24 border border-red-500/40 px-3 py-1 rotate-[-15deg]">
          <span className="mono text-red-500/60 text-xs">CLASSIFIED</span>
        </div>

        {/* System ID */}
        <div className="relative mb-12 fade-up-1">
          <span className="mono text-[#64748b] text-xs">
            SYS:INTELLIUM_CORE / BUILD_0.1.0 / RESTRICTED
          </span>
        </div>

        {/* Main headline */}
        <div className="relative mb-6 fade-up-2">
          <h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            <span className="block text-white">Intelligence</span>
            <span className="block bg-gradient-to-r from-[#6366f1] to-[#818cf8] bg-clip-text text-transparent">
              Becomes
            </span>
            <span className="block text-white">Infrastructure.</span>
          </h1>
        </div>

        {/* Subheadline */}
        <div className="relative max-w-xl mb-12 fade-up-3">
          <p className="text-[#64748b] text-base md:text-lg leading-relaxed">
            We&apos;re building the foundational layer for enterprise AI systems.
            <br />
            Not a tool. Not a workflow. A new kind of infrastructure.
          </p>
        </div>

        {/* Email capture */}
        <div className="relative w-full max-w-md fade-up-4">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="relative">
              {/* Corner decorations */}
              <div className="absolute -top-3 -left-3 w-5 h-5 border-t border-l border-[#6366f1]/40" />
              <div className="absolute -bottom-3 -right-3 w-5 h-5 border-b border-r border-[#6366f1]/40" />

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@company.com"
                  required
                  className="input-glow flex-1 bg-white/[0.03] border border-white/10 rounded px-4 py-3 text-sm text-white placeholder:text-[#64748b]/60 transition-all duration-300"
                  style={{ fontFamily: "var(--font-inter)" }}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-glow relative bg-[#6366f1] hover:bg-[#5254cc] text-white font-medium px-6 py-3 rounded text-sm tracking-wide transition-all duration-300 disabled:opacity-60 whitespace-nowrap shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)]"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 border border-white/60 border-t-white rounded-full animate-spin" />
                      Processing
                    </span>
                  ) : (
                    "Request Access"
                  )}
                </button>
              </div>
              <p className="mt-3 text-[#64748b] text-xs text-center">
                Enterprise access only. No consumer tier.
              </p>
            </form>
          ) : (
            <div className="border border-[#6366f1]/30 bg-[#6366f1]/5 rounded px-8 py-6 text-center">
              <div className="text-[#6366f1] text-xl mb-2">✓</div>
              <p
                className="text-white text-sm font-medium mb-1"
                style={{ fontFamily: "var(--font-space-grotesk)" }}
              >
                Request received.
              </p>
              <p className="text-[#64748b] text-xs">
                We&apos;ll reach out when access opens.
              </p>
            </div>
          )}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 fade-up-5">
          <span className="mono text-[#64748b] text-xs">SCROLL TO LEARN MORE</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#64748b] to-transparent" />
        </div>
      </section>

      {/* What We&apos;re Building Section */}
      <section className="relative z-10 px-6 md:px-12 py-24 max-w-6xl mx-auto">
        {/* Section header */}
        <div className="mb-16 text-center">
          <div className="mono text-[#64748b] text-xs mb-4">
            [DISCLOSURE: PARTIAL]
          </div>
          <h2
            className="text-3xl md:text-4xl font-bold"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            What We&apos;re Building
          </h2>
          <div className="mt-4 w-12 h-px bg-[#6366f1] mx-auto" />
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pillar 1 */}
          <div className="pillar-card relative border border-white/[0.06] bg-white/[0.02] rounded-lg p-8">
            <div className="absolute top-4 right-4 mono text-[#64748b] text-xs">
              01
            </div>
            {/* Icon */}
            <div className="mb-6 w-10 h-10 relative">
              <div className="absolute inset-0 border border-[#6366f1]/40" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#6366f1]/30" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[#6366f1]" />
            </div>
            <h3
              className="text-lg font-semibold mb-3 tracking-wide"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Intellium Agents
            </h3>
            <p className="text-[#64748b] text-sm leading-relaxed">
              Autonomous systems that don&apos;t just respond — they reason, plan,
              and execute across your enterprise with precision you can audit.
            </p>
            <div className="mt-6 mono text-[#6366f1]/60 text-xs">
              STATUS: IN DEVELOPMENT
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="pillar-card relative border border-white/[0.06] bg-white/[0.02] rounded-lg p-8 md:translate-y-4">
            <div className="absolute top-4 right-4 mono text-[#64748b] text-xs">
              02
            </div>
            {/* Icon */}
            <div className="mb-6 w-10 h-10 relative">
              <div className="absolute inset-0 border border-[#818cf8]/40 rounded-full" />
              <div className="absolute inset-[3px] border border-[#818cf8]/20 rounded-full" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#818cf8]/60 rounded-full" />
            </div>
            <h3
              className="text-lg font-semibold mb-3 tracking-wide"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Intellium Ops
            </h3>
            <p className="text-[#64748b] text-sm leading-relaxed">
              The control plane for AI at scale. Observe, govern, and optimize
              every system running under the Intellium layer.
            </p>
            <div className="mt-6 mono text-[#6366f1]/60 text-xs">
              STATUS: IN DEVELOPMENT
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="pillar-card relative border border-white/[0.06] bg-white/[0.02] rounded-lg p-8">
            <div className="absolute top-4 right-4 mono text-[#64748b] text-xs">
              03
            </div>
            {/* Icon */}
            <div className="mb-6 w-10 h-10 relative">
              <div className="absolute top-0 left-0 right-0 h-px bg-[#6366f1]/40" />
              <div className="absolute bottom-0 left-0 right-0 h-px bg-[#6366f1]/40" />
              <div className="absolute left-0 top-0 bottom-0 w-px bg-[#6366f1]/40" />
              <div className="absolute right-0 top-0 bottom-0 w-px bg-[#6366f1]/40" />
              <div className="absolute inset-2 border border-dashed border-[#6366f1]/20" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-px bg-[#6366f1]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-2 bg-[#6366f1]" />
            </div>
            <h3
              className="text-lg font-semibold mb-3 tracking-wide"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Intellium Studio
            </h3>
            <p className="text-[#64748b] text-sm leading-relaxed">
              Where builders meet infrastructure. Design, test, and deploy
              intelligent systems without the scaffolding overhead.
            </p>
            <div className="mt-6 mono text-[#6366f1]/60 text-xs">
              STATUS: IN DEVELOPMENT
            </div>
          </div>
        </div>

        {/* Redacted teaser */}
        <div className="mt-12 border border-white/[0.04] rounded-lg p-6 text-center">
          <span className="mono text-[#64748b] text-xs">
            [2 ADDITIONAL PRODUCTS REDACTED — ACCESS LEVEL INSUFFICIENT]
          </span>
        </div>
      </section>

      {/* Manifesto section */}
      <section className="relative z-10 px-6 md:px-12 py-24 max-w-3xl mx-auto text-center">
        <div className="border-l border-[#6366f1]/30 pl-8 text-left">
          <p
            className="text-xl md:text-2xl leading-relaxed text-white/80 font-light"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            &quot;The next decade won&apos;t be defined by AI models.
            <br />
            It will be defined by the infrastructure that makes them{" "}
            <em className="text-[#818cf8] not-italic font-semibold">
              reliable, governable, and real
            </em>
            .&quot;
          </p>
          <div className="mt-6 mono text-[#64748b] text-xs">
            — INTELLIUM AI, 2026
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.05] px-6 md:px-12 py-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 relative">
              <div className="absolute inset-0 border border-[#6366f1]/60 rotate-45" />
              <div className="absolute inset-[2px] bg-[#6366f1]/30 rotate-45" />
            </div>
            <span
              className="text-xs tracking-[0.3em] text-[#64748b]"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              INTELLIUM AI
            </span>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-center">
            <span className="mono text-[#64748b] text-xs">intellium.ai</span>
            <span className="text-[#64748b]/30 hidden md:block">|</span>
            <span className="mono text-[#64748b] text-xs">© 2026 Intellium AI</span>
            <span className="text-[#64748b]/30 hidden md:block">|</span>
            <span className="mono text-[#6366f1]/70 text-xs">COMING SOON</span>
          </div>

          <div className="mono text-[#64748b] text-xs text-right hidden md:block">
            BUILD_0.1.0-alpha
          </div>
        </div>
      </footer>
    </div>
  );
}
