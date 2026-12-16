'use client';

import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Phone, Send, ShieldCheck } from 'lucide-react';

interface QuickAuditFormProps {
  sourcePage: string;
  defaultService?: string;
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
  compact?: boolean;
}

export default function QuickAuditForm({
  sourcePage,
  defaultService = 'Website Development & SEO',
  heading = 'REQUEST YOUR FREE GROWTH & WEBSITE AUDIT',
  subheading = 'Share your details below — Founder Rishabh Jaiswal reviews every inquiry directly and sends a practical action plan within 24 hours.',
  ctaLabel = 'GET FREE STRATEGY & QUOTE',
  compact = false,
}: QuickAuditFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [service, setService] = useState(defaultService);
  const [budget, setBudget] = useState('₹24,999 – ₹49,999 (Website / Starter)');
  const [botTrap, setBotTrap] = useState('');

  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState({ name: '', phone: '', website: '', service: '', budget: '' });

  const buildWaLink = (info: typeof submittedInfo) => {
    const text = `Hi Rishabh, I just requested an audit from Digitacurve (${sourcePage}).\nName: ${info.name}\nPhone: ${info.phone}\nWebsite/Status: ${info.website || 'Starting New'}\nService: ${info.service}\nBudget: ${info.budget}`;
    return `https://wa.me/919315822996?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (botTrap.trim() !== '') return;

    const cleanName = name.trim();
    const cleanDigits = phone.replace(/\D/g, '');
    if (cleanName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanDigits.length < 7 || cleanDigits.length > 15) {
      setError('Please enter a valid mobile or WhatsApp number.');
      return;
    }

    const payload = {
      name: cleanName,
      phone: phone.trim(),
      website: website.trim() || 'Starting New',
      service,
      budget,
      sourcePage,
      botTrap,
      message: `Quick Audit Request from ${sourcePage}`,
    };

    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setError(data.message || 'Unable to submit right now. Please tap WhatsApp below.');
        return;
      }

      try {
        const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
        if (w.dataLayer) {
          w.dataLayer.push({
            event: 'organic_lead_submitted',
            source_page: sourcePage,
            service,
            budget,
          });
        }
      } catch {
        // Ignore analytics push failures
      }

      setSubmittedInfo({
        name: payload.name,
        phone: payload.phone,
        website: payload.website,
        service: payload.service,
        budget: payload.budget,
      });
      setSubmitted(true);
    } catch {
      setError('Network error while submitting. Please connect directly on WhatsApp below.');
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <div className="p-6 sm:p-8 rounded-3xl bg-emerald-50 border border-emerald-200 text-center space-y-4 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-black uppercase text-slate-900">INQUIRY CONFIRMED!</h3>
        <p className="text-xs sm:text-sm text-slate-700 font-light max-w-md mx-auto">
          Thank you, <strong className="font-bold text-slate-900">{submittedInfo.name}</strong>. Your inquiry for{' '}
          <strong className="font-bold text-slate-900">{submittedInfo.service}</strong> has been sent to Founder Rishabh Jaiswal.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-1">
          <a
            href={buildWaLink(submittedInfo)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-6 py-3 rounded-full shadow-md transition-all"
          >
            <Phone className="w-4 h-4" /> CHAT ON WHATSAPP NOW <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-3xl bg-white border border-slate-200 shadow-lg ${compact ? 'p-5 sm:p-7' : 'p-6 sm:p-10'} space-y-5`}>
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[10px] font-mono font-bold text-blue-700 uppercase tracking-wider">
          <ShieldCheck className="w-3.5 h-3.5" /> DIRECT FOUNDER RESPONSE · ZERO SPAM
        </div>
        <h3 className={`${compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'} font-black uppercase tracking-tight text-slate-900`}>
          {heading}
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed">{subheading}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
        <input
          type="text"
          name="bot_trap"
          value={botTrap}
          onChange={(e) => setBotTrap(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        {error && (
          <div role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium space-y-1.5">
            <div>{error}</div>
            <a
              href={`https://wa.me/919315822996?text=${encodeURIComponent(`Hi Rishabh, I want to inquire from ${sourcePage}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-700 font-bold underline"
            >
              Tap here to message directly on WhatsApp ↗
            </a>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="text-[10px] font-mono text-slate-600 font-bold uppercase block mb-1">Your Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rahul Sharma"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600"
            />
          </div>
          <div>
            <label className="text-[10px] font-mono text-slate-600 font-bold uppercase block mb-1">Phone / WhatsApp *</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+971 / +44 / +1 / +91 ..."
              autoComplete="tel"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="text-[10px] font-mono text-slate-600 font-bold uppercase block mb-1">Website / Business Name</label>
            <input
              type="text"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="yourwebsite.com or Starting New"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-600"
            />
          </div>
          <div>
            <label className="text-[10px] font-mono text-slate-600 font-bold uppercase block mb-1">Need Help With</label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-600"
            >
              <option value="Website Development & SEO">Website Development &amp; SEO</option>
              <option value="SEO & Google Maps Ranking">SEO &amp; Google Maps 3-Pack</option>
              <option value="Google Ads & Meta Ads Leads">Google Ads &amp; Meta Ads Leads</option>
              <option value="E-Commerce / Shopify Store">E-Commerce / Shopify Store</option>
              <option value="Real Estate / Healthcare Portal">Real Estate / Healthcare Portal</option>
              <option value="Full Growth Retainer">Full Website + Marketing Growth</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-[10px] font-mono text-slate-600 font-bold uppercase block mb-1">Approximate Budget</label>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-600"
          >
            <option value="₹24,999 – ₹49,999 (Website / Starter)">₹24,999 – ₹49,999 (Essential / Scaler · India)</option>
            <option value="₹50,000 – ₹1,00,000 / mo (Growth + Ads)">₹50,000 – ₹1,00,000 / mo (Growth + Ads · India)</option>
            <option value="₹1,00,000+ (Custom / Enterprise)">₹1,00,000+ / mo (Enterprise · India)</option>
            <option value="AED 3,000 – AED 7,500 (Dubai / UAE Growth)">AED 3,000 – AED 7,500 / mo (Dubai &amp; UAE)</option>
            <option value="USD $1,000 – $3,000 / mo (US / UK / AU / SG)">USD \$1,000 – \$3,000 / mo (US / UK / AU / Global)</option>
            <option value="Need Budget Recommendation">Not sure yet — suggest best option</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={sending}
          className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-xs px-6 py-3.5 rounded-xl shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
        >
          {sending ? 'SUBMITTING...' : ctaLabel} <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
