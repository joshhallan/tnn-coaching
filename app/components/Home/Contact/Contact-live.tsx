import Calendry from "../../Global/Calendly/Calendly";

export const Contact = () => {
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

  return (
    <section
      id="contact"
      className="py-24 bg-slate-950 border-t border-slate-900"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between">
          <div className="w-full lg:w-[55%] rounded-3xl overflow-hidden order-2 lg:order-1">
            <Calendry url="https://calendly.com/tnncoaching/30min" />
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
                  className="text-xl text-white font-semibold"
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
