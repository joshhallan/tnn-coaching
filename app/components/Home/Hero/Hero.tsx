import Link from "next/link";

export const Hero = () => {
  return (
    <section className="relative h-[90vh] min-h-[600px] w-full flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero.avif')" }}
      />

      <div className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent" />

      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-[0.9] mb-6">
            TRANSFORM <br />
            <span className="text-blue-500">YOURSELF.</span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-xl leading-relaxed font-light">
            Your training, your nutrition, and your mindset - rebuilt with
            purpose.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="#contact"
              className="px-10 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-sm uppercase tracking-widest transition-all text-center"
            >
              Start Now
            </Link>
            <Link
              href="#story"
              className="px-10 py-4 border border-white/30 hover:bg-white/10 text-white font-bold rounded-sm uppercase tracking-widest transition-all text-center backdrop-blur-sm"
            >
              Our Story
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-slate-950 to-transparent z-20" />
    </section>
  );
};
