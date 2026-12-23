import { Building2, Award, ShieldCheck } from 'lucide-react';

function About() {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-500">
            Why Choose Us
          </span>
          <h2 className="mt-1.5 text-3xl font-bold text-slate-900">
            Trusted Quality &amp; Registered Production
          </h2>
          <p className="mt-2 text-slate-600">
            Produced by Elubless Business Enterprises and managed by Eluyemi Paul,
            we stand behind every bucket we supply.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="group rounded-r-xl border-l-4 border-orange-500 bg-slate-50 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-lg">
            <h3 className="flex items-center gap-2 font-bold text-slate-900">
              <Building2
                size={20}
                className="text-orange-500 transition-transform duration-300 group-hover:scale-110"
              />
              Elubless Business Enterprises
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Dedicated manufacturer of quality decorative, textured, marine, and
              industrial paints for contractors, builders, and homeowners.
            </p>
          </div>

          <div className="group rounded-r-xl border-l-4 border-orange-500 bg-slate-50 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-lg">
            <h3 className="flex items-center gap-2 font-bold text-slate-900">
              <Award
                size={20}
                className="text-orange-500 transition-transform duration-300 group-hover:scale-110"
              />
              Registered &amp; Verified
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              <strong className="text-slate-800">BC:</strong> 3388677
              <br />
              <strong className="text-slate-800">SMEDAN:</strong> 67848693
            </p>
          </div>

          <div className="group rounded-r-xl border-l-4 border-orange-500 bg-slate-50 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-lg">
            <h3 className="flex items-center gap-2 font-bold text-slate-900">
              <ShieldCheck
                size={20}
                className="text-orange-500 transition-transform duration-300 group-hover:scale-110"
              />
              Built for Tough Conditions
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Formulated for strong adhesion, lasting color retention, and reliable
              protection against heat, humidity, and heavy wear.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
