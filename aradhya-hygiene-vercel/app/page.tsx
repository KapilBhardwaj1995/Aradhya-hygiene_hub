"use client";

import { useState } from "react";
import {
  ArrowRight, CheckCircle2, ChevronDown, ClipboardList, Droplets,
  HandHeart, Menu, PackageCheck, ShieldCheck, Sparkles, Truck, X
} from "lucide-react";

const copy = {
  en: {
    top: "Reliable hygiene supplies for businesses across India",
    nav: ["Home", "Products", "Subscriptions", "Industries", "About", "Contact"],
    badge: "YOUR COMPLETE HYGIENE SUPPLY PARTNER",
    title: "A cleaner, healthier workplace starts here.",
    sub: "Everyday cleaning, hygiene and facility essentials — delivered reliably to your business, on a schedule that works for you.",
    primary: "Explore solutions", secondary: "Request a quote",
    trust: ["Reliable monthly supply", "Business-ready product range", "Flexible order quantities"],
    categoriesTitle: "Everything your facility needs",
    categoriesSub: "One dependable source for everyday cleaning and hygiene essentials.",
    categories: [
      ["Cleaning chemicals", "Floor, toilet, glass and surface cleaners", "https://images.unsplash.com/photo-1585421514285-efb74c2b69ba?auto=format&fit=crop&w=900&q=85"],
      ["Hand & personal hygiene", "Handwash, sanitizer, tissues and soaps", "https://images.unsplash.com/photo-1583947581924-860bda6a26df?auto=format&fit=crop&w=900&q=85"],
      ["Housekeeping tools", "Mops, wipers, brushes and cloths", "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=900&q=85"],
      ["Disposables & waste care", "Gloves, liners, bags and daily-use items", "https://images.unsplash.com/photo-1584744982491-665216d95f8b?auto=format&fit=crop&w=900&q=85"]
    ],
    subscriptionTitle: "Make monthly supplies effortless.",
    subscriptionSub: "Choose a plan, tell us what your facility uses, and get scheduled replenishment without last-minute runs.",
    plans: [
      ["Basic", "For smaller hostels and facilities", "Starting at ₹1,999 / month"],
      ["Standard", "For growing facilities with regular usage", "Starting at ₹3,999 / month"],
      ["Custom", "A plan built around your exact requirements", "Request a tailored quote"]
    ],
    planCta: "View subscription options",
    industriesTitle: "Solutions for the places you manage",
    industries: ["PGs & hostels", "Clinics & healthcare", "Offices & workspaces", "Hotels & restaurants", "Schools & institutions", "Retail & commercial spaces"],
    whyTitle: "Supply made simpler. Service made dependable.",
    why: [
      ["One trusted supply partner", "Bring everyday hygiene and housekeeping purchases together."],
      ["Flexible quantities", "Order based on your actual consumption and storage capacity."],
      ["Scheduled replenishment", "Plan recurring deliveries and reduce last-minute shortages."],
      ["Human support", "Get help choosing products and building a practical supply list."]
    ],
    stepsTitle: "How it works",
    steps: [["Tell us what you need", "Share your facility type, size and monthly usage."], ["Get a tailored quote", "We recommend suitable products and quantities."], ["Receive your supplies", "Confirm your order or schedule recurring deliveries."]],
    ctaTitle: "Let's build your monthly supply plan.",
    ctaSub: "Tell us about your business. Our team will help you put together a practical hygiene supply list.",
    ctaButton: "Talk to our team",
    footer: "Complete hygiene and facility supply solutions for businesses."
  },
  hi: {
    top: "भारत में व्यवसायों के लिए भरोसेमंद हाइजीन सप्लाई",
    nav: ["होम", "प्रोडक्ट्स", "सब्सक्रिप्शन", "सेवाएं", "हमारे बारे में", "संपर्क"],
    badge: "आपका संपूर्ण हाइजीन सप्लाई पार्टनर",
    title: "स्वच्छ और स्वस्थ कार्यस्थल की शुरुआत यहाँ से।",
    sub: "क्लीनिंग, हाइजीन और फैसिलिटी की रोज़मर्रा की ज़रूरतें — आपके व्यवसाय तक, आपकी सुविधा के अनुसार।",
    primary: "सेवाएं देखें", secondary: "कोटेशन प्राप्त करें",
    trust: ["नियमित मासिक सप्लाई", "व्यवसायों के लिए उपयोगी प्रोडक्ट", "लचीली ऑर्डर मात्रा"],
    categoriesTitle: "आपकी फैसिलिटी की हर ज़रूरत",
    categoriesSub: "क्लीनिंग और हाइजीन प्रोडक्ट्स के लिए एक भरोसेमंद सप्लाई पार्टनर।",
    categories: [
      ["क्लीनिंग केमिकल्स", "फ्लोर, टॉयलेट, ग्लास और सरफेस क्लीनर", "https://images.unsplash.com/photo-1585421514285-efb74c2b69ba?auto=format&fit=crop&w=900&q=85"],
      ["हैंड और पर्सनल हाइजीन", "हैंडवॉश, सैनिटाइज़र, टिश्यू और साबुन", "https://images.unsplash.com/photo-1583947581924-860bda6a26df?auto=format&fit=crop&w=900&q=85"],
      ["हाउसकीपिंग टूल्स", "मॉप, वाइपर, ब्रश और कपड़े", "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=900&q=85"],
      ["डिस्पोजेबल और वेस्ट केयर", "ग्लव्स, लाइनर, बैग और रोज़मर्रा के सामान", "https://images.unsplash.com/photo-1584744982491-665216d95f8b?auto=format&fit=crop&w=900&q=85"]
    ],
    subscriptionTitle: "महीने की सप्लाई को आसान बनाएं।",
    subscriptionSub: "प्लान चुनें, अपनी ज़रूरत बताएं और तय समय पर सप्लाई पाएं।",
    plans: [
      ["बेसिक", "छोटे हॉस्टल और फैसिलिटी के लिए", "₹1,999 / माह से शुरू"],
      ["स्टैंडर्ड", "नियमित उपयोग वाली फैसिलिटी के लिए", "₹3,999 / माह से शुरू"],
      ["कस्टम", "आपकी ज़रूरत के अनुसार तैयार प्लान", "कोटेशन मांगें"]
    ],
    planCta: "सब्सक्रिप्शन देखें",
    industriesTitle: "आपके व्यवसाय के लिए समाधान",
    industries: ["पीजी और हॉस्टल", "क्लिनिक और हेल्थकेयर", "ऑफिस", "होटल और रेस्टोरेंट", "स्कूल और संस्थान", "रिटेल और कमर्शियल स्पेस"],
    whyTitle: "आसान सप्लाई। भरोसेमंद सेवा।",
    why: [
      ["एक भरोसेमंद सप्लायर", "रोज़मर्रा की हाइजीन और हाउसकीपिंग खरीद एक जगह।"],
      ["लचीली मात्रा", "अपनी वास्तविक खपत के अनुसार ऑर्डर करें।"],
      ["नियमित सप्लाई", "पहले से डिलीवरी तय करें और कमी से बचें।"],
      ["सहयोग और मार्गदर्शन", "सही प्रोडक्ट और मात्रा चुनने में सहायता पाएं।"]
    ],
    stepsTitle: "यह कैसे काम करता है",
    steps: [["अपनी ज़रूरत बताएं", "फैसिलिटी का प्रकार, आकार और उपयोग साझा करें।"], ["कोटेशन पाएं", "हम उपयुक्त प्रोडक्ट और मात्रा सुझाएंगे।"], ["सप्लाई प्राप्त करें", "ऑर्डर कन्फर्म करें या नियमित डिलीवरी तय करें।"]],
    ctaTitle: "अपना मासिक सप्लाई प्लान बनाएं।",
    ctaSub: "अपने व्यवसाय की जानकारी दें। हमारी टीम आपकी हाइजीन सप्लाई लिस्ट बनाने में मदद करेगी।",
    ctaButton: "हमारी टीम से बात करें",
    footer: "व्यवसायों के लिए संपूर्ण हाइजीन और फैसिलिटी सप्लाई समाधान।"
  }
};

const categoryIcons = [Droplets, HandHeart, Sparkles, ShieldCheck];
const industryIcons = [PackageCheck, ShieldCheck, ClipboardList, Sparkles, CheckCircle2, Truck];

export default function Home() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = copy[lang];

  const quoteLink = "https://wa.me/910000000000?text=" + encodeURIComponent("Hello Aradhya Hygiene, I would like to request a hygiene supply quotation. (Demo number - please replace before launch)");
  const navIds = ["home", "/products", "subscriptions", "industries", "about", "contact"];

  return (
    <main>
      <div className="bg-brand-navy text-white text-xs">
        <div className="container-wide flex min-h-9 items-center justify-between gap-3">
          <span>{t.top}</span>
          <span className="hidden sm:inline">B2B Supply • Monthly Plans • Bulk Orders</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="container-wide flex h-[76px] items-center justify-between gap-5">
          <a href="#home" className="flex items-center gap-2.5">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-mint text-brand-green">
              <Droplets size={25} strokeWidth={2.4}/>
            </span>
            <span className="leading-tight">
              <strong className="block text-lg tracking-tight text-brand-navy">ARADHYA</strong>
              <span className="text-[10px] font-bold tracking-[.18em] text-brand-green">HYGIENE & SUPPLIES</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {t.nav.map((label, i) => <a key={label} href={navIds[i].startsWith("/") ? navIds[i] : `#${navIds[i]}`} className="text-sm font-semibold text-slate-600 transition hover:text-brand-green">{label}</a>)}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button onClick={() => setLang(lang === "en" ? "hi" : "en")} className="rounded-full border border-slate-200 px-3 py-2 text-xs font-bold text-brand-navy hover:border-brand-green">
              {lang === "en" ? "हिंदी" : "English"}
            </button>
            <a href={quoteLink} target="_blank" rel="noreferrer" className="rounded-full bg-brand-green px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-navy">{t.secondary}</a>
          </div>

          <button aria-label="Toggle menu" onClick={() => setMobileOpen(!mobileOpen)} className="rounded-xl border border-slate-200 p-2 lg:hidden">
            {mobileOpen ? <X/> : <Menu/>}
          </button>
        </div>
        {mobileOpen && <div className="border-t border-slate-100 bg-white px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {t.nav.map((label, i) => <a key={label} onClick={() => setMobileOpen(false)} href={navIds[i].startsWith("/") ? navIds[i] : `#${navIds[i]}`} className="text-sm font-semibold text-brand-navy">{label}</a>)}
            <button onClick={() => setLang(lang === "en" ? "hi" : "en")} className="w-fit rounded-full border px-4 py-2 text-sm">{lang === "en" ? "हिंदी में देखें" : "View in English"}</button>
            <a href={quoteLink} target="_blank" rel="noreferrer" className="rounded-full bg-brand-green px-4 py-3 text-center text-sm font-bold text-white">{t.secondary}</a>
          </div>
        </div>}
      </header>

      <section id="home" className="relative overflow-hidden bg-brand-pale">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-emerald-100/70 blur-3xl"/>
        <div className="container-wide relative grid items-center gap-12 py-16 md:grid-cols-[1.02fr_.98fr] md:py-24">
          <div className="max-w-xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2 text-[10px] font-extrabold tracking-[.15em] text-brand-green shadow-sm">
              <span className="h-2 w-2 rounded-full bg-brand-green"/>{t.badge}
            </div>
            <h1 className="text-4xl font-extrabold leading-[1.08] tracking-[-.045em] text-brand-navy sm:text-5xl lg:text-[62px]">{t.title}</h1>
            <p className="mt-6 max-w-lg text-base leading-8 text-slate-600">{t.sub}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/products" className="inline-flex items-center gap-2 rounded-full bg-brand-green px-6 py-4 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-navy">{t.primary}<ArrowRight size={17}/></a>
              <a href={quoteLink} target="_blank" rel="noreferrer" className="rounded-full border border-slate-300 bg-white px-6 py-4 text-sm font-bold text-brand-navy transition hover:border-brand-green">{t.secondary}</a>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-slate-600">
              {t.trust.map(x => <span key={x} className="flex items-center gap-2"><CheckCircle2 size={15} className="text-brand-green"/>{x}</span>)}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[34px] bg-white/70 shadow-soft"/>
            <div className="relative overflow-hidden rounded-[28px]">
              <img src="https://images.unsplash.com/photo-1585421514285-efb74c2b69ba?auto=format&fit=crop&w=1400&q=90" alt="Professional cleaning and hygiene supplies" className="h-[390px] w-full object-cover sm:h-[480px]"/>
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-lg backdrop-blur">
                <div className="flex items-center justify-between gap-3">
                  <div><p className="text-xs font-bold text-brand-green">BUSINESS SUPPLY SOLUTIONS</p><p className="mt-1 text-lg font-extrabold text-brand-navy">Clean spaces. Confident teams.</p></div>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-mint text-brand-green"><ShieldCheck size={25}/></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="container-wide py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">PRODUCT RANGE</p>
          <h2 className="section-title mt-3">{t.categoriesTitle}</h2>
          <p className="mt-4 leading-7 text-slate-600">{t.categoriesSub}</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.categories.map(([name, desc, image], i) => {
            const Icon = categoryIcons[i];
            return <a href="#contact" key={name} className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
              <div className="relative h-48 overflow-hidden bg-brand-pale">
                <img src={image} alt={name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/>
                <span className="absolute bottom-3 left-3 grid h-10 w-10 place-items-center rounded-xl bg-white text-brand-green shadow"><Icon size={20}/></span>
              </div>
              <div className="p-5"><h3 className="font-extrabold text-brand-navy">{name}</h3><p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">{desc}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand-green">Enquire now <ArrowRight size={15}/></span></div>
            </a>;
          })}
        </div>
      </section>

      <section id="subscriptions" className="bg-brand-pale py-20">
        <div className="container-wide">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">MONTHLY SUBSCRIPTION</p>
            <h2 className="section-title mt-3">{t.subscriptionTitle}</h2>
            <p className="mt-4 leading-7 text-slate-600">{t.subscriptionSub}</p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {t.plans.map(([name, desc, price], i) => <div key={name} className={`rounded-3xl border bg-white p-7 shadow-sm ${i === 1 ? "border-brand-green ring-2 ring-emerald-100" : "border-slate-100"}`}>
              {i === 1 && <span className="mb-4 inline-flex rounded-full bg-brand-mint px-3 py-1 text-[10px] font-extrabold tracking-wider text-brand-green">POPULAR CHOICE</span>}
              <h3 className="text-2xl font-extrabold text-brand-navy">{name}</h3>
              <p className="mt-2 min-h-12 text-sm leading-6 text-slate-500">{desc}</p>
              <p className="mt-5 text-lg font-extrabold text-brand-green">{price}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                {["Products selected for your facility", "Flexible quantities", "Scheduled supply options"].map(x => <li key={x} className="flex gap-2"><CheckCircle2 size={17} className="shrink-0 text-brand-green"/>{x}</li>)}
              </ul>
              <a href={quoteLink} target="_blank" rel="noreferrer" className="mt-8 flex items-center justify-center gap-2 rounded-full border border-brand-green px-4 py-3 text-sm font-bold text-brand-green transition hover:bg-brand-green hover:text-white">Request package quote <ArrowRight size={16}/></a>
            </div>)}
          </div>
          <p className="mt-5 text-center text-xs text-slate-500">Displayed prices are indicative starting prices. Final quotations depend on products, quantities and delivery location.</p>
        </div>
      </section>

      <section id="industries" className="container-wide py-20">
        <div className="max-w-2xl"><p className="eyebrow">WHO WE SERVE</p><h2 className="section-title mt-3">{t.industriesTitle}</h2></div>
        <div className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-3">
          {t.industries.map((name, i) => {
            const Icon = industryIcons[i];
            return <div key={name} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-5"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-mint text-brand-green"><Icon size={21}/></span><span className="text-sm font-bold text-brand-navy">{name}</span></div>;
          })}
        </div>
      </section>

      <section id="about" className="bg-brand-navy py-20 text-white">
        <div className="container-wide grid gap-12 md:grid-cols-[.8fr_1.2fr]">
          <div><p className="text-xs font-extrabold tracking-[.16em] text-emerald-300">WHY ARADHYA HYGIENE</p><h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{t.whyTitle}</h2><p className="mt-5 max-w-sm leading-7 text-slate-300">Practical product recommendations, clear quotations and dependable supply coordination for your everyday operations.</p></div>
          <div className="grid gap-6 sm:grid-cols-2">
            {t.why.map(([title, desc], i) => <div key={title} className="border-t border-white/20 pt-5"><span className="text-sm font-extrabold text-emerald-300">0{i+1}</span><h3 className="mt-3 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{desc}</p></div>)}
          </div>
        </div>
      </section>

      <section className="container-wide py-20">
        <div className="text-center"><p className="eyebrow">SIMPLE PROCESS</p><h2 className="section-title mt-3">{t.stepsTitle}</h2></div>
        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {t.steps.map(([title, desc], i) => <div key={title} className="text-center"><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-mint text-xl font-extrabold text-brand-green">{i+1}</span><h3 className="mt-5 font-extrabold text-brand-navy">{title}</h3><p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-slate-500">{desc}</p></div>)}
        </div>
      </section>

      <section id="contact" className="container-wide pb-20">
        <div className="relative overflow-hidden rounded-[32px] bg-brand-green px-7 py-12 text-white sm:px-12 sm:py-16">
          <div className="absolute -right-10 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10"/>
          <div className="relative max-w-2xl"><p className="text-xs font-extrabold tracking-[.16em] text-emerald-100">LET'S TALK SUPPLIES</p><h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{t.ctaTitle}</h2><p className="mt-4 max-w-xl leading-7 text-emerald-50">{t.ctaSub}</p><a href={quoteLink} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-extrabold text-brand-green transition hover:bg-brand-navy hover:text-white">{t.ctaButton}<ArrowRight size={17}/></a></div>
        </div>
      </section>

      <footer className="bg-[#0D2D40] py-10 text-white">
        <div className="container-wide flex flex-col justify-between gap-8 md:flex-row">
          <div><div className="text-xl font-extrabold tracking-tight">ARADHYA <span className="text-emerald-300">HYGIENE</span></div><p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">{t.footer}</p></div>
          <div className="text-sm text-slate-300"><p className="font-bold text-white">Contact</p><p className="mt-3">Phone: +91 00000 00000 (dummy)</p><p className="mt-2">Email: Add your business email</p><p className="mt-2">Location: Meerut, Uttar Pradesh</p></div>
        </div>
        <div className="container-wide mt-8 border-t border-white/10 pt-5 text-xs text-slate-400">© {new Date().getFullYear()} Aradhya Hygiene & Facility Supplies. All rights reserved.</div>
      </footer>
    </main>
  );
}
