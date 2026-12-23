import { useEffect, useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQ_LABEL = 'Frequently Asked Questions';
const FAQ_SUBTITLE =
  'Looking for quality paints you can trust? We believe in delivering durability, vibrant finishes and lasting protection. Here are answers to some frequently asked questions to help you choose with confidence.';

const FAQS = [
  {
    q: "1. How do I know I'm choosing a reliable paint brand?",
    a: 'At Royal Heritage Paints, we are committed to delivering premium-quality paints, durable finishes and dependable solutions you can trust.',
  },
  {
    q: '2. What makes your paints different from others?',
    a: 'Our paints are designed to deliver rich, vibrant colours, beautiful finishes and lasting protection.',
  },
  {
    q: '3. Do you offer paints for residential and commercial properties?',
    a: 'Yes. Our products cater to different needs, from residential interiors to commercial and industrial projects.',
  },
  {
    q: '4. Can I trust your paints to last?',
    a: 'Absolutely! We focus on durable finishes and quality protection to help your surfaces maintain their beauty over time.',
  },
  {
    q: '5. Do you offer different colours and finishes?',
    a: 'Yes. We offer vibrant colour options and quality finishes to complement different spaces and preferences.',
  },
  {
    q: '6. Are your paints suitable for industrial and marine applications?',
    a: 'Yes. We provide specialised heavy-duty industrial and marine coatings for demanding environments.',
  },
  {
    q: '7. Why should I choose Royal Heritage Paints?',
    a: 'We combine premium quality, vibrant finishes, durability and dependable protection to give you paint solutions you can rely on.',
  },
  {
    q: '8. How can I place an order?',
    a: 'Simply contact us through WhatsApp to make an enquiry and get assistance with your order.',
  },
  {
    q: '9. Can I get help choosing the right paint?',
    a: 'Of course! Contact our team with details about your project, and we will help you find a suitable paint solution.',
  },
  {
    q: '10. How can I learn more about your products?',
    a: 'Explore our paint collection or contact us directly through WhatsApp for more information.',
  },
];

function useTypewriter(fullText, active, speed = 20) {
  const [typed, setTyped] = useState('');

  useEffect(() => {
    if (!active) {
      setTyped('');
      return;
    }

    let i = 0;
    setTyped('');

    const intervalId = setInterval(() => {
      i += 1;
      setTyped(fullText.slice(0, i));
      if (i >= fullText.length) {
        clearInterval(intervalId);
      }
    }, speed);

    return () => clearInterval(intervalId);
  }, [fullText, active, speed]);

  return typed;
}

function FaqItem({ item, isOpen, onToggle }) {
  const typedAnswer = useTypewriter(item.a, isOpen, 16);
  const isTyping = isOpen && typedAnswer.length < item.a.length;

  return (
    <div
      className={`overflow-hidden rounded-xl border bg-white transition-all duration-300 ${
        isOpen
          ? 'border-orange-400 shadow-lg'
          : 'border-slate-200 hover:border-blue-200 hover:shadow-md'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-slate-900 transition hover:bg-slate-50"
      >
        <span className="flex items-center gap-2.5">
          <HelpCircle
            size={18}
            className={`shrink-0 transition-colors ${
              isOpen ? 'text-orange-500' : 'text-blue-800'
            }`}
          />
          <span>{item.q}</span>
        </span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-slate-500 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-orange-500' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-4 text-sm leading-relaxed text-slate-700">
          {typedAnswer}
          {isTyping && <span className="hero-type-cursor text-orange-500">|</span>}
        </div>
      )}
    </div>
  );
}

function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  const [started, setStarted] = useState(false);

  const typedLabel = useTypewriter(FAQ_LABEL, started, 28);
  const typedSubtitle = useTypewriter(
    FAQ_SUBTITLE,
    started && typedLabel.length === FAQ_LABEL.length,
    14
  );

  useEffect(() => {
    const el = document.getElementById('faq');
    if (!el || typeof IntersectionObserver === 'undefined') {
      setStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="faq" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-4xl px-5">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-500">
            {typedLabel || FAQ_LABEL}
          </span>
          <h2 className="mt-1.5 text-3xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 min-h-[4.5rem] text-sm leading-relaxed text-slate-600 sm:text-base">
            {typedSubtitle}
            {started &&
              typedSubtitle.length > 0 &&
              typedSubtitle.length < FAQ_SUBTITLE.length && (
                <span className="hero-type-cursor text-orange-500">|</span>
              )}
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => (
            <FaqItem
              key={item.q}
              item={item}
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex((prev) => (prev === idx ? -1 : idx))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Faq;
