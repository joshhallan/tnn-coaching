export const Contact = () => {
  const email = "test@test.com";
  const subject = encodeURIComponent("TNN Coaching Application - [Your Name]");
  const body = encodeURIComponent(
    "Hi, I'm interested in starting a coaching phase with TNN.\n\n" +
      "Current Goals:\n" +
      "Current Training Experience:\n" +
      "Preferred Commitment (Monthly/12-Week/24-Week):\n\n" +
      "Looking forward to hearing from you.",
  );

  const mailtoLink = `mailto:${email}?subject=${subject}&body=${body}`;

  return (
    <section
      id="contact"
      className="py-24 bg-slate-950 border-t border-slate-900"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-0">
          {/* Staging Placeholder Card - Replaces Calendly */}
          <div className="w-full lg:w-[55%] min-h-[500px] rounded-3xl overflow-hidden order-2 lg:order-1 border border-slate-800/50 bg-gradient-to-b from-slate-900 to-slate-950 p-8 flex flex-col justify-center items-center text-center shadow-2xl relative group">
            <div className="absolute inset-0 bg-blue-500/[0.01] transition-opacity duration-500 group-hover:opacity-100" />

            <div className="space-y-6 max-w-md relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                System Staging
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  Booking Engine Offline
                </h3>
                <p className="text-slate-400 leading-relaxed text-sm">
                  The strategy call calendar is temporarily locked while we
                  finalize the upcoming coaching intake schedule.
                </p>
              </div>

              <div className="pt-4">
                <a
                  href={mailtoLink}
                  className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg shadow-blue-600/20 text-sm"
                >
                  Apply Directly via Email
                </a>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-[40%] space-y-10 order-1 lg:order-2">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Contact <span className="text-blue-500 text-glow">Us.</span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Book a 30-minute high-performance strategy call. We’ll break
                down your current sticking points and map out a precise
                blueprint for your transformation.
              </p>
            </div>

            <div className="space-y-4 border-l-2 border-blue-500/30 pl-6 py-2">
              <div className="flex items-center gap-3 text-white font-medium">
                <span className="text-blue-500 font-bold">01.</span> Current
                Audit
              </div>
              <div className="flex items-center gap-3 text-white font-medium">
                <span className="text-blue-500 font-bold">02.</span> Goal
                Alignment
              </div>
              <div className="flex items-center gap-3 text-white font-medium">
                <span className="text-blue-500 font-bold">03.</span> Timeline &
                Commitment
              </div>
            </div>

            <div className="space-y-8 pt-4">
              <div>
                <span className="text-blue-500 font-bold uppercase text-[10px] tracking-[0.3em] block mb-3 opacity-80">
                  Base of Operations
                </span>
                <p className="text-xl text-white font-semibold">
                  Weybridge, Surrey
                </p>
              </div>
              <div>
                <span className="text-blue-500 font-bold uppercase text-[10px] tracking-[0.3em] block mb-3 opacity-80">
                  Direct Line
                </span>
                <a
                  href={mailtoLink}
                  className="text-xl text-white font-semibold transition-colors hover:text-blue-400"
                >
                  {email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
