import { Phone, Mail, MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '2349065577458';
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hello Royal Heritage Paints, I would like to inquire about your paint products.'
);

function Contact() {
  return (
    <section id="contact" className="bg-slate-900 py-20 text-white">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-400">
            Get In Touch
          </span>
          <h2 className="mt-1.5 text-3xl font-bold">Ready to Start Your Project?</h2>
          <p className="mt-2 text-white/80">
            Reach out to Eluyemi Paul (Manager) for orders, bulk pricing, or paint recommendations.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="group flex flex-col items-center rounded-xl border border-white/15 bg-white/10 p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-400/50 hover:bg-white/15 hover:shadow-xl">
            <h3 className="flex items-center justify-center gap-2 font-semibold text-orange-300">
              <Phone
                size={18}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              Call or WhatsApp
            </h3>
            <div className="mt-3 flex flex-col items-center space-y-1.5 text-white/90">
              <a href="tel:09065577458" className="transition hover:text-orange-300">
                09065577458
              </a>
              <a href="tel:07025871196" className="transition hover:text-orange-300">
                07025871196
              </a>
              <a href="tel:08140293731" className="transition hover:text-orange-300">
                08140293731
              </a>
            </div>
          </div>

          <div className="group flex flex-col items-center rounded-xl border border-white/15 bg-white/10 p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-400/50 hover:bg-white/15 hover:shadow-xl">
            <h3 className="flex items-center justify-center gap-2 font-semibold text-orange-300">
              <Mail
                size={18}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              Email Us
            </h3>
            <a
              href="mailto:royalheritagepaintchemicals@gmail.com"
              className="mt-3 block break-all text-white/90 transition hover:text-orange-300"
            >
              royalheritagepaintchemicals@gmail.com
            </a>
          </div>

          <div className="group flex flex-col items-center rounded-xl border border-white/15 bg-white/10 p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-400/50 hover:bg-white/15 hover:shadow-xl">
            <h3 className="flex items-center justify-center gap-2 font-semibold text-orange-300">
              <MessageCircle
                size={18}
                className="animate-pulse transition-transform duration-300 group-hover:scale-110"
              />
              Direct Order
            </h3>
            <p className="mt-3 text-sm text-white/85">
              Fast responses for retail and wholesale orders.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition duration-300 hover:scale-105 hover:bg-orange-600 hover:shadow-lg"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
