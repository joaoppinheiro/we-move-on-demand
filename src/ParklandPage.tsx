import { useState } from 'react';
import { Phone, ArrowRight, CheckCircle, Loader2, AlertCircle, ShieldCheck, MapPin, Mail, Truck, PackageOpen, Warehouse, Box } from 'lucide-react';
import { useQuoteSubmit } from '@/hooks/useQuoteSubmit';
import { PHONE_TEL, PHONE_LABEL, LEAD_EMAIL, BBB_PROFILE_URL } from '@/lib/constants';

const SOURCE = 'parkland-page';
const BOXES_URL = '/moving-boxes#boxes';
const RENTALS_URL = '/moving-boxes#rentals';
const ESTIMATE_ID = 'estimate';
const HERO_PHOTO = '/images/parkland-hero.jpg';

// Single source for every Parkland Chamber of Commerce mention on this page.
const PARKLAND_CHAMBER_TEXT = 'Proud member of the Parkland Chamber of Commerce.';

// Answer to "Do you move in Parkland?" — fill in with the answer confirmed by the client.
// The FAQ section stays hidden while this is empty, so no placeholder is ever shown to visitors.
const PARKLAND_FAQ_ANSWER = '';

const inputCls =
  'w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-[#0A0A0A] placeholder:text-gray-500 focus:outline-none focus:border-[#a02135] focus:ring-2 focus:ring-[#a02135]/10 transition-all disabled:opacity-60';

const services = [
  {
    title: 'Moving in Parkland',
    text: 'Local and statewide Florida moving, with careful handling of furniture and belongings.',
    icon: Truck,
    img: '/images/movers-truck.jpg',
    alt: 'We Move On Demand team at work',
  },
  {
    title: 'Packing & Unpacking in Parkland',
    text: 'Professional assistance tailored to the customer’s needs.',
    icon: PackageOpen,
    img: '/images/movers-furniture.jpg',
    alt: 'We Move On Demand movers handling furniture with care',
  },
  {
    title: 'Storage in Parkland',
    text: 'Options for customers who need storage as part of their move.',
    icon: Warehouse,
    img: '/images/storage.jpg',
    alt: 'Storage options for household belongings',
  },
];

function scrollToEstimate() {
  document.getElementById(ESTIMATE_ID)?.scrollIntoView({ behavior: 'smooth' });
}

function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center">
          <img src="/images/logo-h120.webp" alt="We Move On Demand" className="h-9 w-auto" width="96" height="36" />
        </a>
        <div className="flex items-center gap-3">
          <a
            href={PHONE_TEL}
            className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold text-[#151735] hover:text-[#a02135] transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            {PHONE_LABEL}
          </a>
          <button
            type="button"
            onClick={scrollToEstimate}
            className="inline-flex items-center gap-2 bg-[#a02135] hover:bg-[#c41e46] text-white text-xs font-semibold uppercase tracking-widest px-4 py-2.5 rounded-full transition-colors"
          >
            Free Estimate
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  // The photo is optional: until /images/parkland-hero.jpg loads, the navy gradient is the background
  // and no dark overlay is applied. A missing file leaves the layout untouched.
  const [photoLoaded, setPhotoLoaded] = useState(false);

  return (
    <section className="relative isolate bg-gradient-to-br from-[#151735] via-[#151735] to-[#0b0c1f] text-white overflow-hidden">
      <img
        src={HERO_PHOTO}
        alt=""
        aria-hidden="true"
        onLoad={() => setPhotoLoaded(true)}
        onError={() => setPhotoLoaded(false)}
        className={`absolute inset-0 -z-20 w-full h-full object-cover ${photoLoaded ? '' : 'hidden'}`}
      />
      {photoLoaded && <div className="absolute inset-0 -z-10 bg-black/60" aria-hidden="true" />}

      <div className="max-w-6xl mx-auto px-5 lg:px-8 py-14 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-white/80 mb-4">
            <MapPin className="w-4 h-4 text-[#e8475f]" aria-hidden="true" />
            Moving company in Parkland, FL
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight mb-4">
            Moving in <span className="text-[#e8475f]">Parkland</span>? Start with an in-home estimate.
          </h1>
          <p className="text-lg sm:text-xl text-white/85 font-medium mb-6">
            Personal attention from the owner, Eduardo, and careful planning for your Parkland home.
          </p>
          <p className="text-white/80 leading-relaxed mb-4">
            Your move starts with a conversation with Eduardo, the owner. During your in-home estimate, he’ll walk
            through your needs, discuss items requiring special attention, and help plan the services that fit your
            home and schedule.
          </p>
          <p className="text-white/80 leading-relaxed mb-8">
            Choose from moving, professional packing and unpacking, and storage options, with direct access to the
            owner throughout the planning process.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button
              type="button"
              onClick={scrollToEstimate}
              className="inline-flex justify-center items-center gap-2 bg-[#a02135] hover:bg-[#c41e46] text-white text-sm font-semibold uppercase tracking-widest px-6 py-4 rounded-full transition-colors"
            >
              Request Your In-Home Estimate
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={PHONE_TEL}
              className="inline-flex justify-center items-center gap-2 border border-white/30 hover:bg-white/10 text-white text-sm font-semibold uppercase tracking-widest px-6 py-4 rounded-full transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call Eduardo
            </a>
          </div>

          <p className="text-sm text-white/70 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#e8475f] shrink-0" aria-hidden="true" />
            {PARKLAND_CHAMBER_TEXT}
          </p>
        </div>

        <div className="flex justify-center">
          {/* Transparent cutout (the webp variants keep eduardo-hero.png's alpha channel), shown directly over the background. */}
          <div className="w-full max-w-sm">
            <img
              src="/images/eduardo-hero-960.webp"
              srcSet="/images/eduardo-hero-640.webp 640w, /images/eduardo-hero-960.webp 960w, /images/eduardo-hero-1152.webp 1152w"
              sizes="(min-width: 1024px) 384px, 90vw"
              alt="Eduardo, owner of We Move On Demand"
              className="w-full h-auto drop-shadow-2xl"
              width="960"
              height="1280"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-500 mb-3">What We Do</p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0A0A0A]">Our Services in Parkland</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map(({ title, text, icon: Icon, img, alt }) => (
            <article key={title} className="rounded-3xl overflow-hidden border border-gray-200 bg-white flex flex-col">
              <img src={img} alt={alt} loading="lazy" className="w-full h-48 object-cover" />
              <div className="p-6 flex flex-col flex-1">
                <div className="w-11 h-11 rounded-xl bg-[#151735] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-[#0A0A0A] mb-2">{title}</h3>
                <p className="text-gray-600 leading-relaxed">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyParkland() {
  return (
    <section className="bg-[#F3F3F1] py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0A0A0A]">Why Parkland homeowners plan with us</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-3xl p-8">
            <div className="w-12 h-12 rounded-xl bg-[#a02135]/10 flex items-center justify-center mb-5">
              <MapPin className="w-6 h-6 text-[#a02135]" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-[#0A0A0A] mb-2">In-home estimate with Eduardo</h3>
            <p className="text-gray-600 leading-relaxed">
              Your move starts with a conversation with Eduardo, the owner, who walks through your needs during the
              in-home estimate.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8">
            <div className="w-12 h-12 rounded-xl bg-[#a02135]/10 flex items-center justify-center mb-5">
              <ShieldCheck className="w-6 h-6 text-[#a02135]" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-[#0A0A0A] mb-2">Parkland Chamber of Commerce</h3>
            <p className="text-gray-600 leading-relaxed">{PARKLAND_CHAMBER_TEXT}</p>
          </div>

          <div className="bg-white rounded-3xl p-8 flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-[#a02135]/10 flex items-center justify-center mb-5">
              <CheckCircle className="w-6 h-6 text-[#a02135]" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-[#0A0A0A] mb-2">Better Business Bureau</h3>
            <a
              href={BBB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-[#a02135] underline underline-offset-4 hover:text-[#c41e46] transition-colors"
            >
              View our BBB profile
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function PackingOptions() {
  return (
    <section className="bg-[#F3F3F1] py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-500 mb-3">Supplies</p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0A0A0A] mb-4">Packing Options That Fit Your Move</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Whether you would like professional packing assistance or prefer to prepare selected belongings yourself,
            we offer moving boxes, protective packing supplies, and reusable bin rentals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-8 flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-[#a02135]/10 flex items-center justify-center mb-5">
              <Box className="w-6 h-6 text-[#a02135]" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-[#0A0A0A] mb-2">Moving Boxes &amp; Supplies</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Individual boxes, moving bundles, and protective materials to help you prepare.
            </p>
            <a
              href={BOXES_URL}
              className="mt-auto inline-flex self-start items-center gap-2 bg-[#a02135] hover:bg-[#c41e46] text-white text-xs font-semibold uppercase tracking-widest px-6 py-3.5 rounded-full transition-colors"
            >
              Shop Boxes &amp; Supplies
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="bg-white rounded-3xl p-8 flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-[#a02135]/10 flex items-center justify-center mb-5">
              <PackageOpen className="w-6 h-6 text-[#a02135]" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-bold text-[#0A0A0A] mb-2">Reusable Moving Bin Rentals</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Sturdy, stackable bins for an organized approach to packing.
            </p>
            <a
              href={RENTALS_URL}
              className="mt-auto inline-flex self-start items-center gap-2 bg-[#a02135] hover:bg-[#c41e46] text-white text-xs font-semibold uppercase tracking-widest px-6 py-3.5 rounded-full transition-colors"
            >
              Explore Bin Rentals
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function LocalConnection() {
  return (
    <section className="bg-[#151735] text-white py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-5 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/60 mb-3">Local Connection</p>
          <h2 className="text-3xl font-bold tracking-tight mb-4">Serving Parkland and All of Florida</h2>
          <p className="text-white/80 leading-relaxed mb-4">
            We Move On Demand is proud to serve Parkland homeowners and businesses with local and statewide moving,
            packing, and storage.
          </p>
          <p className="text-white/80 leading-relaxed mb-4">{PARKLAND_CHAMBER_TEXT}</p>
          <a
            href={BBB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white underline underline-offset-4 hover:text-[#e8475f] transition-colors"
          >
            View our BBB profile
          </a>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-5">
          <div className="flex gap-4">
            <MapPin className="w-5 h-5 text-[#e8475f] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">We Move On Demand</p>
              <p className="text-white/75 text-sm">129 NW 13th Street, Suite 22, Boca Raton, FL 33432</p>
            </div>
          </div>
          <div className="flex gap-4">
            <Phone className="w-5 h-5 text-[#e8475f] shrink-0 mt-0.5" aria-hidden="true" />
            <a href={PHONE_TEL} className="font-semibold hover:text-[#e8475f] transition-colors">
              {PHONE_LABEL}
            </a>
          </div>
          <div className="flex gap-4">
            <Mail className="w-5 h-5 text-[#e8475f] shrink-0 mt-0.5" aria-hidden="true" />
            <a href={`mailto:${LEAD_EMAIL}`} className="font-semibold hover:text-[#e8475f] transition-colors">
              {LEAD_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  if (!PARKLAND_FAQ_ANSWER) return null;

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-3xl mx-auto px-5 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-[#0A0A0A] text-center mb-8">Frequently Asked Questions</h2>
        <div className="border border-gray-200 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-[#0A0A0A] mb-2">Do you move in Parkland?</h3>
          <p className="text-gray-600 leading-relaxed">{PARKLAND_FAQ_ANSWER}</p>
        </div>
      </div>
    </section>
  );
}

function EstimateForm() {
  const [fields, setFields] = useState({
    name: '',
    phone: '',
    movingDate: '',
    fromLocation: '',
    toLocation: '',
    notes: '',
  });
  const { submit, isLoading, state, errorMessage, reset } = useQuoteSubmit(SOURCE);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fields.name || !fields.phone) return;
    await submit(fields);
  };

  if (state === 'success') {
    return (
      <div className="text-center py-10">
        <CheckCircle className="w-14 h-14 text-[#a02135] mx-auto mb-4" aria-hidden="true" />
        <h3 className="text-2xl font-bold text-[#0A0A0A] mb-2">Thank you, we received your request.</h3>
        <p className="text-gray-600 mb-6">
          Our team will reach out to schedule your in-home estimate. For a faster response, call us now.
        </p>
        <a
          href={PHONE_TEL}
          className="inline-flex items-center gap-2 bg-[#151735] text-white text-xs font-semibold uppercase tracking-widest px-6 py-3.5 rounded-full"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          {PHONE_LABEL}
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <input
        type="text"
        required
        value={fields.name}
        onChange={(e) => setFields({ ...fields, name: e.target.value })}
        placeholder="Full name *"
        aria-label="Full name"
        autoComplete="name"
        disabled={isLoading}
        className={inputCls}
      />
      <input
        type="tel"
        required
        value={fields.phone}
        onChange={(e) => setFields({ ...fields, phone: e.target.value })}
        placeholder="Phone number *"
        aria-label="Phone number"
        autoComplete="tel"
        disabled={isLoading}
        className={inputCls}
      />
      <div>
        <label htmlFor="pk-date" className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1 ml-1">
          Preferred moving date
        </label>
        <input
          id="pk-date"
          type="date"
          value={fields.movingDate}
          onChange={(e) => setFields({ ...fields, movingDate: e.target.value })}
          disabled={isLoading}
          className={inputCls}
        />
      </div>
      <input
        type="text"
        value={fields.fromLocation}
        onChange={(e) => setFields({ ...fields, fromLocation: e.target.value })}
        placeholder="Moving from (address, city or ZIP)"
        aria-label="Moving from"
        disabled={isLoading}
        className={inputCls}
      />
      <input
        type="text"
        value={fields.toLocation}
        onChange={(e) => setFields({ ...fields, toLocation: e.target.value })}
        placeholder="Moving to (address, city or ZIP)"
        aria-label="Moving to"
        disabled={isLoading}
        className={inputCls}
      />
      <textarea
        rows={3}
        value={fields.notes}
        onChange={(e) => setFields({ ...fields, notes: e.target.value })}
        placeholder="Notes about your move (optional)"
        aria-label="Notes about your move"
        disabled={isLoading}
        className={inputCls}
      />

      {state === 'error' && (
        <div className="flex items-start gap-2 text-sm text-[#a02135] bg-[#a02135]/10 rounded-xl p-3">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full inline-flex justify-center items-center gap-2 bg-[#a02135] hover:bg-[#c41e46] disabled:opacity-60 text-white text-sm font-semibold uppercase tracking-widest px-6 py-4 rounded-full transition-colors"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            Sending
          </>
        ) : (
          <>
            Request Your In-Home Estimate
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </>
        )}
      </button>
      {state === 'error' && (
        <button type="button" onClick={reset} className="w-full text-xs text-gray-500 underline">
          Try again
        </button>
      )}
    </form>
  );
}

function Estimate() {
  return (
    <section id={ESTIMATE_ID} className="bg-[#F3F3F1] py-16 lg:py-24 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-10 items-start">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gray-500 mb-3">Free &amp; No Obligation</p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[#0A0A0A] mb-4">Request Your In-Home Estimate</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Tell us a little about your move. Eduardo will contact you to schedule an in-home estimate and walk
            through your needs, items requiring special attention, and the services that fit your home.
          </p>
          <a
            href={PHONE_TEL}
            className="inline-flex items-center gap-3 bg-white rounded-2xl p-4 hover:shadow-md transition-shadow"
          >
            <Phone className="w-5 h-5 text-[#a02135]" aria-hidden="true" />
            <span>
              <span className="block text-xs text-gray-500 uppercase tracking-wider">Prefer to talk? Call Eduardo</span>
              <span className="block font-bold text-[#0A0A0A]">{PHONE_LABEL}</span>
            </span>
          </a>
        </div>

        <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-sm">
          <EstimateForm />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white/70 py-10 pb-28 md:pb-10 text-sm">
      <div className="max-w-6xl mx-auto px-5 lg:px-8 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <div>
          <p className="text-white font-semibold">We Move On Demand</p>
          <p>129 NW 13th Street, Suite 22, Boca Raton, FL 33432</p>
          <p>Licensed &amp; insured. Florida registration IM1733.</p>
        </div>
        <div className="flex flex-col gap-2 md:items-end">
          <a href={PHONE_TEL} className="hover:text-white transition-colors">{PHONE_LABEL}</a>
          <a href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="/terms-and-conditions" className="hover:text-white transition-colors">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}

function MobileActionBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white border-t border-gray-200 p-3 flex gap-3">
      <a
        href={PHONE_TEL}
        className="flex-1 inline-flex justify-center items-center gap-2 border border-[#151735] text-[#151735] text-xs font-semibold uppercase tracking-widest px-4 py-3 rounded-full"
      >
        <Phone className="w-4 h-4" aria-hidden="true" />
        Call
      </a>
      <button
        type="button"
        onClick={scrollToEstimate}
        className="flex-1 inline-flex justify-center items-center gap-2 bg-[#a02135] text-white text-xs font-semibold uppercase tracking-widest px-4 py-3 rounded-full"
      >
        Estimate
      </button>
    </div>
  );
}

export default function ParklandPage() {
  return (
    <div className="min-h-screen bg-white font-[Inter,system-ui,sans-serif] antialiased">
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyParkland />
        <PackingOptions />
        <LocalConnection />
        <FAQ />
        <Estimate />
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}
