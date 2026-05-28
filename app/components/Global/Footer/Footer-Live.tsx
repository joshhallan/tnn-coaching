"use client";

import { Instagram, Mail, ArrowUpCircle } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const email = "woodwardtowen@gmail.com";
  const subject = encodeURIComponent("TNN Coaching Application - [Your Name]");
  const body = encodeURIComponent(
    "Hi, I'm interested in starting a coaching phase with TNN.\n\n" +
      "Current Goals:\n" +
      "Current Training Experience:\n" +
      "Preferred Commitment (Monthly/12-Week/24-Week):\n\n" +
      "Looking forward to hearing from you.",
  );

  const mailtoLink = `mailto:${email}?subject=${subject}&body=${body}`;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 py-12 border-t border-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="space-y-6">
            <div className="text-3xl font-black text-white tracking-tighter">
              TNN
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Elite-level coaching. Built for those who refuse to settle for
              generic results.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/tnn_coaching"
                target="_blank"
                className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-blue-500 hover:border-blue-500/50 transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={mailtoLink}
                className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-blue-500 hover:border-blue-500/50 transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs">
              Navigation
            </h4>
            <nav className="flex flex-col gap-4">
              {["Story", "Services", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className="text-slate-400 text-sm hover:text-white transition-colors w-fit"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>

          <div className="bg-slate-900/40 border border-slate-900 p-6 rounded-2xl flex flex-col justify-between">
            <div>
              <h4 className="text-white font-bold uppercase tracking-widest text-[10px] mb-2">
                Ready to architect your physique?
              </h4>
              <p className="text-white text-sm font-medium">
                Get in touch today!
              </p>
            </div>
            <a
              href="https://calendly.com/tnncoaching/30min"
              target="_blank"
              className="mt-4 text-left text-blue-500 text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all"
            >
              Start Your Application <span>→</span>
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-500 text-[10px] uppercase tracking-widest">
            © {currentYear} TNN Coaching. All Rights Reserved.
          </div>
          <button
            onClick={scrollToTop}
            className="text-slate-500 hover:text-white transition-colors flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold"
          >
            Back to top <ArrowUpCircle className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
