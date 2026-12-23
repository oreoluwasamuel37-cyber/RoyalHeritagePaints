import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '2349065577458';
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hello Royal Heritage Paints, I would like to inquire about your paint products.'
);

const HERO_HEADLINE_PREFIX = 'Durable, Vibrant Finishes Built for ';
const HERO_HEADLINE_ACCENT = 'Lasting Beauty';
const HERO_SUBTITLE =
  'From residential interiors to heavy-duty industrial and marine coatings, Royal Heritage Paints delivers rich color, strong protection, and trusted quality.';

function useTypewriter(fullText, speed = 38, startDelay = 0) {
  const [typed, setTyped] = useState('');

  useEffect(() => {
    let intervalId;
    const timeoutId = setTimeout(() => {
      let i = 0;
      intervalId = setInterval(() => {
        i += 1;
        setTyped(fullText.slice(0, i));
        if (i >= fullText.length) {
          clearInterval(intervalId);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [fullText, speed, startDelay]);

  return typed;
}

function Hero() {
  const headlineStart = 150;
  const headlinePrefixText = useTypewriter(HERO_HEADLINE_PREFIX, 34, headlineStart);

  const accentStart = headlineStart + HERO_HEADLINE_PREFIX.length * 34;
  const accentText = useTypewriter(HERO_HEADLINE_ACCENT, 45, accentStart);

  const subtitleStart = accentStart + HERO_HEADLINE_ACCENT.length * 45 + 180;
  const subtitleText = useTypewriter(HERO_SUBTITLE, 18, subtitleStart);

  const isTypingAccent =
    headlinePrefixText.length === HERO_HEADLINE_PREFIX.length &&
    accentText.length < HERO_HEADLINE_ACCENT.length;

  return (
    <section
      id="home"
      className="bg-gradient-to-br from-slate-900 via-blue-800 to-blue-600 py-20 text-white md:py-24"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 text-center">
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
          <span>{headlinePrefixText}</span>
          <span className="text-orange-300">
            {accentText}
            {isTypingAccent && <span className="hero-type-cursor">|</span>}
          </span>
        </h1>

        <p className="mt-5 min-h-[3.5rem] max-w-xl text-base text-white/90 sm:text-lg">
          {subtitleText}
          {subtitleText.length > 0 && subtitleText.length < HERO_SUBTITLE.length && (
            <span className="hero-type-cursor">|</span>
          )}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-lg sm:text-base"
          >
            <MessageCircle size={18} className="animate-pulse" /> Order on WhatsApp
          </a>
          <a
            href="#products"
            className="inline-flex items-center gap-2 rounded-lg border-2 border-white/60 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/10 sm:text-base"
          >
            Explore Our Paints
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
