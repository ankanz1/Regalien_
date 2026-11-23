import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { X, Send, ArrowUpRight, Phone } from 'lucide-react';

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M16.004 3.2C8.944 3.2 3.2 8.944 3.2 16.004c0 2.256.59 4.46 1.71 6.404L3.1 28.9l6.652-1.744A12.74 12.74 0 0 0 16.004 28.8C23.06 28.8 28.8 23.06 28.8 16.004 28.8 8.944 23.06 3.2 16.004 3.2zm0 23.436a10.6 10.6 0 0 1-5.408-1.48l-.388-.23-3.948 1.036 1.054-3.85-.252-.402a10.602 10.602 0 0 1-1.624-5.71c0-5.862 4.77-10.632 10.634-10.632 2.84 0 5.51 1.106 7.516 3.114a10.562 10.562 0 0 1 3.116 7.518c0 5.862-4.772 10.636-10.7 10.636zm5.83-7.962c-.32-.16-1.89-.932-2.184-1.038-.292-.108-.506-.16-.718.16-.214.32-.826 1.038-1.012 1.252-.186.214-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.586-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.372.48-.558.16-.188.212-.32.32-.534.106-.214.052-.4-.028-.56-.08-.16-.718-1.732-.984-2.37-.26-.624-.524-.54-.718-.55h-.612c-.214 0-.56.08-.852.4-.294.32-1.118 1.092-1.118 2.662s1.144 3.09 1.304 3.304c.16.214 2.252 3.438 5.456 4.82.762.33 1.358.526 1.822.674.766.244 1.462.21 2.012.126.614-.092 1.89-.772 2.156-1.518.266-.746.266-1.386.186-1.52-.08-.132-.294-.212-.612-.372z" />
  </svg>
);

export const WhatsAppFloatingButton: React.FC = () => {
  const { company, isOverlayActive } = useApp();
  const [showOptions, setShowOptions] = useState(false);
  const [customMsg, setCustomMsg] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const customLinkRef = useRef<HTMLAnchorElement>(null);

  const rawDigits = (company.whatsappNumber || '918981441040').replace(/[^\d]/g, '');
  const targetWhatsAppNumber =
    rawDigits.length === 10 ? `91${rawDigits}` : rawDigits || '918981441040';

  const DEFAULT_TEMPLATE = `*Inquiry: Regalien Interior Architecture*
Hello Regalien Team,

I would like to inquire about bespoke interior architecture & turnkey execution for my property in Kolkata/Newtown.

• Property Type: Residential / Luxury Villa / Penthouse / Commercial
• Scope: Complete Turnkey Interior / Modular Living / Renovation
• Preferred Consultation: Astra Towers Studio Visit / Site Walkthrough

Kindly connect with me to discuss design possibilities and project estimates. Thank you!`;

  const quickTemplates = [
    {
      title: 'Studio Visit Booking',
      desc: 'Schedule material library walkthrough at Astra Towers',
      message: `*Studio Visit Booking: Astra Towers*
Hello Regalien Team,

I would like to schedule a private walkthrough at your Astra Towers Material Studio (ASR 026 Ground Floor, Newtown Kolkata) to review Italian marble, veneer profiles, and 3D VR renders.

Kindly share available consultation slots this week. Thank you!`,
    },
    {
      title: 'Turnkey Cost Estimation',
      desc: 'Estimate budget & timeline per sq.ft',
      message: `*Turnkey Cost Inquiry: Regalien Interior*
Hello Regalien Team,

I have a residential / commercial property in Kolkata and would like an estimated turnkey execution cost per sq.ft and timeline breakdown.

• Location: Kolkata / Newtown
• Carpet Area: Approx. _____ sq.ft
• Handover Stage: Bare shell / Under construction

Kindly connect with me to discuss estimates. Thank you!`,
    },
    {
      title: 'Luxury Villa / Penthouse Design',
      desc: 'Bespoke architectural consultation',
      message: `*Bespoke Project Inquiry: Regalien Interior*
Hello Regalien Team,

I am planning a luxury villa / penthouse interior project and would like to review your signature portfolio and arrange an initial architectural discussion.

Kindly let me know how we can proceed. Thank you!`,
    },
  ];

  const getWhatsAppUrl = (text: string) =>
    `https://wa.me/${targetWhatsAppNumber}?text=${encodeURIComponent(text)}`;

  const primaryWhatsAppUrl = getWhatsAppUrl(DEFAULT_TEMPLATE);
  const customWhatsAppUrl = getWhatsAppUrl(
    `*Inquiry for Regalien Interior*\n${customMsg.trim()}`
  );

  // Close options when clicking outside the entire widget or pressing Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowOptions(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowOptions(false);
      }
    };

    if (showOptions) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [showOptions]);

  if (isOverlayActive) return null;

  return (
    <div ref={containerRef} className="fixed bottom-5 sm:bottom-6 right-5 sm:right-6 z-50 flex flex-col items-end">
      {/* Expandable Inquiry Options Popup */}
      {showOptions && (
        <div
          className="mb-3 w-[calc(100vw-2.5rem)] sm:w-96 bg-white text-[#111111] shadow-2xl rounded-2xl border border-[#111111]/20 overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-200"
        >
          {/* Header */}
          <div className="px-5 py-4 bg-[#111111] text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-sm shrink-0">
                <WhatsAppIcon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-bold text-white leading-tight">
                  Regalien WhatsApp Desk
                </h4>
                <p className="text-[10px] text-white/70 font-mono tabular-nums">
                  +91 89814 41040 · Senior Architects
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowOptions(false)}
              className="p-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close options"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 space-y-3 bg-[#F3EEE3]/40">
            <div className="flex items-center justify-between text-xs text-[#111111]/80">
              <span className="font-medium">Direct Architectural Connect</span>
              <span className="text-[11px] font-semibold text-[#15803D]">
                WhatsApp Direct
              </span>
            </div>

            {/* Default Primary Launch Link */}
            <a
              href={primaryWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setShowOptions(false)}
              className="w-full py-2.5 px-3.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white rounded-xl text-xs font-semibold flex items-center justify-between shadow-md transition-all hover:scale-[1.01] cursor-pointer group"
            >
              <span className="flex items-center gap-2">
                <WhatsAppIcon className="w-4 h-4" />
                <span>Send Comprehensive Inquiry</span>
              </span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Quick Presets */}
            <div className="pt-1 space-y-1.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#111111]/55 block">
                Or select specific topic:
              </span>
              {quickTemplates.map((template, idx) => (
                <a
                  key={idx}
                  href={getWhatsAppUrl(template.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowOptions(false)}
                  className="w-full text-left p-2.5 bg-white border border-[#111111]/10 hover:border-[#D9541E] hover:bg-white rounded-lg transition-all flex items-center justify-between group shadow-2xs cursor-pointer"
                >
                  <div className="pr-2">
                    <p className="text-xs font-semibold text-[#111111] group-hover:text-[#D9541E] transition-colors leading-tight">
                      {template.title}
                    </p>
                    <p className="text-[10px] text-[#111111]/60 leading-normal">
                      {template.desc}
                    </p>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#D9541E] opacity-50 group-hover:opacity-100 shrink-0 group-hover:translate-x-0.5 transition-all" />
                </a>
              ))}
            </div>

            {/* Custom Question Input */}
            <div className="pt-1">
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={customMsg}
                  onChange={(e) => setCustomMsg(e.target.value)}
                  placeholder="Type a custom inquiry..."
                  className="flex-1 px-3 py-2 bg-white rounded-lg border border-[#111111]/20 text-xs focus:outline-none focus:border-[#D9541E]"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && customMsg.trim()) {
                      e.preventDefault();
                      customLinkRef.current?.click();
                    }
                  }}
                />
                {customMsg.trim() ? (
                  <a
                    ref={customLinkRef}
                    href={customWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setShowOptions(false);
                      setTimeout(() => setCustomMsg(''), 50);
                    }}
                    className="p-2.5 bg-[#111111] text-white hover:bg-[#D9541E] rounded-lg transition-colors cursor-pointer shrink-0 flex items-center justify-center"
                    aria-label="Send custom message via WhatsApp"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="p-2.5 bg-[#111111] text-white rounded-lg opacity-40 shrink-0 flex items-center justify-center"
                    aria-label="Send custom message"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Footer banner */}
          <div className="px-4 py-2.5 bg-[#111111]/5 border-t border-[#111111]/10 flex items-center justify-between text-[10px] text-[#111111]/70">
            <span className="flex items-center gap-1 tabular-nums">
              <Phone className="w-3 h-3 text-[#D9541E]" />
              <span>Direct Helpline: +91 8981441040</span>
            </span>
            <span className="text-[9px] uppercase font-mono text-[#111111]/50">
              Astra Towers Studio
            </span>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Button */}
      <button
        type="button"
        onClick={() => setShowOptions((prev) => !prev)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] active:scale-95 text-white shadow-xl transition-all duration-200 hover:scale-105 cursor-pointer border-2 border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
        title="Chat on WhatsApp"
        aria-label="Chat with Regalien on WhatsApp"
        aria-expanded={showOptions}
      >
        <WhatsAppIcon className="w-7 h-7 transition-transform duration-200 group-hover:scale-105" />
      </button>
    </div>
  );
};