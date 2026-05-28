export const Story = () => {
  return (
    <section id="story" className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Copy */}
          <div className="flex-1 space-y-6">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
              Our <span className="text-blue-500">Story.</span>
            </h2>

            <div className="space-y-4 text-slate-400 text-lg leading-relaxed">
              {/* <h3>Our Story & Philosophy</h3> */}
              <p>
                TNN Coaching isn't built on guesswork. It’s built on a
                foundation of proven principles and high-level mentorship. I’ve
                been guided by the best in the industry, and I bring that same
                precision, structure, and relentless attention to detail to your
                journey.
              </p>
              <p>
                This isn’t generic. This is elite-level architecture for your
                life. Your training, your nutrition, and your mindset are
                custom-built to align with your specific goals and lifestyle.
              </p>
              <h3>What sets TNN apart</h3>
              <p>
                I don't believe in shortcuts or "good enough." Every adjustment
                we make is calculated. Every decision has a purpose.
              </p>
              <p className="font-bold">You can expect:</p>
              <ul className="list-inside list-disc">
                <li>
                  <span className="font-bold">Absolute Structure:</span> A
                  clear, uncompromising roadmap to your goals.
                </li>
                <li>
                  <span className="font-bold">Unrivalled Communication:</span>
                  Consistent, honest, 24/7 support.
                </li>
                <li>
                  <span className="font-bold">Detail-Oriented Progress:</span>
                  Data-driven adjustments that leave nothing to chance.
                </li>
              </ul>
              <p>
                Your performance and mindset are treated with the same level of
                intent as my own.
              </p>
              <h3>The Standard</h3>
              <p>
                If you are ready to commit, stay accountable, and execute — I
                will ensure you have every tool required to reach your absolute
                potential.
              </p>
            </div>

            <div className="pt-4">
              <div className="flex items-center gap-4">
                <div className="h-[1px] w-12 bg-blue-500" />
                <span className="text-white font-mono text-sm uppercase tracking-tighter">
                  Est. 2026
                </span>
              </div>
            </div>
          </div>

          {/* image */}
          <div className="flex-1 w-full">
            <div className="relative aspect-[4/5] rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden group">
              <div className="absolute inset-0 flex items-center justify-center text-slate-700 font-bold uppercase tracking-widest group-hover:text-slate-500 transition-colors">
                [Image]
              </div>

              <div className="absolute inset-4 border border-dashed border-slate-800 rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
