'use client';

import { CheckCircle2 } from 'lucide-react';
import QuickAuditForm from './QuickAuditForm';

export default function FreeReportFeature() {
  return (
    <section id="free-report" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-slate-200 relative overflow-hidden">
      {/* Liquid Ambient Blobs */}
      <div className="liquid-blob w-80 sm:w-[420px] h-80 sm:h-[420px] bg-blue-500/20 -top-20 -right-20 animate-liquid-float" />
      <div className="liquid-blob w-72 sm:w-96 h-72 sm:h-96 bg-cyan-400/20 -bottom-10 -left-20 animate-liquid-float-slow" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
        {/* Left Copy Column */}
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs font-mono text-blue-600 tracking-widest uppercase font-bold">
            FREE GROWTH &amp; SEO DIAGNOSTIC · 24H TURNAROUND
          </p>

          <h2 className="text-4xl sm:text-6xl font-black tracking-tight leading-[0.95] text-slate-900 uppercase">
            KNOW WHAT YOUR<br />
            BUSINESS NEEDS<br />
            <span className="text-blue-600 italic font-light">NEXT.</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-lg font-light">
            Share your website or business details and receive a tailored Digitacurve diagnostic covering speed, SEO ranking gaps, ad funnel leaks, and a practical 30-day growth plan.
          </p>

          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 font-medium">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Technical SEO &amp; Core Web Vitals speed breakdown</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Conversion &amp; landing page leak review (WhatsApp / Forms)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Transparent package &amp; ROI scope reviewed by Founder RJ</span>
            </li>
          </ul>
        </div>

        {/* Right Column - Interactive Inline Audit Request Form */}
        <div className="lg:col-span-6">
          <QuickAuditForm
            sourcePage="/#free-report"
            defaultService="Website Development & SEO"
            heading="GET YOUR FREE BUSINESS AUDIT"
            subheading="No middlemen. Direct response from Founder Rishabh Jaiswal within 24 hours."
            ctaLabel="SEND MY FREE AUDIT REQUEST"
            compact
          />
        </div>
      </div>
    </section>
  );
}
