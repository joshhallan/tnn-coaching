import { Crown, Target, CheckCircle2, Activity } from "lucide-react";

export const Services = () => {
  const commonFeatures = [
    "24/7 WhatsApp Support",
    "Weekly Video Check-ins",
    "Bespoke Nutrition Protocols",
    "Custom Training Architecture",
  ];

  const services = [
    {
      tier: "Monthly Rolling",
      price: "£100.00",
      desc: "Flexible, month-to-month elite coaching.",
      saving: "Standard Rate",
      icon: <Activity className="w-5 h-5" />,
      featured: false,
    },
    {
      tier: "3 Month Phase",
      price: "£250.00",
      desc: "Upfront commitment to your first transformation phase.",
      saving: "Save £50.00",
      icon: <Target className="w-5 h-5" />,
      featured: true,
    },
    {
      tier: "6 Month Phase",
      price: "£450.00",
      desc: "Long-term architecture for permanent results.",
      saving: "Save £150.00",
      icon: <Crown className="w-5 h-5" />,
      featured: false,
    },
  ];

  return (
    <section id="services" className="bg-slate-900 py-24 px-6 text-white">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 uppercase">
          Our <span className="text-blue-500">Services</span>
        </h2>

        <div className="bg-slate-800/50 border border-slate-800 rounded-2xl p-6 md:p-8 mb-12">
          <p className="text-slate-400 text-sm uppercase tracking-widest mb-6 font-semibold">
            Included in every tier:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
            {commonFeatures.map((feature, i) => (
              <div key={i} className="flex items-center gap-3 text-slate-200">
                <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0" />
                <span className="text-sm font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <div
            key={i}
            className={`p-10 rounded-2xl border flex flex-col justify-between ${
              service.featured
                ? "bg-slate-800 border-blue-500/50 shadow-xl shadow-blue-500/5"
                : "bg-slate-800/50 border-slate-800"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="inline-flex p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-500">
                  {service.icon}
                </div>
                <span className="text-[10px] font-bold text-blue-400 border border-blue-400/30 px-3 py-1 rounded-full uppercase tracking-tighter bg-blue-400/5">
                  {service.saving}
                </span>
              </div>

              <h3 className="text-2xl font-bold mb-2 tracking-tight">
                {service.tier}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {service.desc}
              </p>
            </div>

            <div className="pt-6 border-t border-slate-800/50">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black">{service.price}</span>
                <span className="text-slate-500 text-xs uppercase tracking-widest ml-1">
                  {service.tier === "Monthly Rolling" ? " Per Month" : "Total"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
