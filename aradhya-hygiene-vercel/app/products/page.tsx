"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Search, MessageCircle, Package, MapPin, SlidersHorizontal } from "lucide-react";

type Product = { id: string; name: string; category: string; description: string; size: string; price: string; stock: string; bulk: string; image: string; };

const WHATSAPP_NUMBER = "910000000000"; // Dummy placeholder. Replace with the business WhatsApp number before launch.
const categoryList = ["All Products", "Cleaning Chemicals", "Hygiene Products", "Housekeeping", "Disposable Products", "Waste Management"];
const images = {
  chemicals: "https://images.unsplash.com/photo-1585421514285-efb74c2b69ba?auto=format&fit=crop&w=900&q=85",
  hygiene: "https://images.unsplash.com/photo-1583947581924-860bda6a26df?auto=format&fit=crop&w=900&q=85",
  housekeeping: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=900&q=85",
  disposables: "https://images.unsplash.com/photo-1584744982491-665216d95f8b?auto=format&fit=crop&w=900&q=85",
  waste: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=900&q=85",
};
const make = (id: string, name: string, category: string, description: string, size: string, image: string): Product => ({
  id, name, category, description, size, image, price: "Price on request", stock: "Confirm availability", bulk: "Ask for carton, institutional and quantity-based pricing.",
});
const products: Product[] = [
  make("floor-cleaner", "Floor Cleaner", "Cleaning Chemicals", "Daily-use cleaner for routine floor maintenance in offices, hostels and commercial facilities.", "500 ml · 1 L · 5 L", images.chemicals),
  make("toilet-cleaner", "Toilet Cleaner", "Cleaning Chemicals", "Washroom cleaning solution for regular toilet and restroom maintenance.", "500 ml · 1 L · 5 L", images.chemicals),
  make("glass-cleaner", "Glass Cleaner", "Cleaning Chemicals", "For cleaning glass panels, windows, mirrors and suitable shiny surfaces.", "500 ml · 1 L · 5 L", images.chemicals),
  make("surface-cleaner", "Surface Cleaner", "Cleaning Chemicals", "Everyday cleaning solution for suitable hard surfaces and work areas.", "500 ml · 1 L · 5 L", images.chemicals),
  make("bathroom-cleaner", "Bathroom Cleaner", "Cleaning Chemicals", "Bathroom and washroom cleaner for routine facility upkeep.", "500 ml · 1 L · 5 L", images.chemicals),
  make("dishwash-liquid", "Dishwash Liquid", "Cleaning Chemicals", "Liquid dishwashing product for kitchens, pantries and food-service areas.", "500 ml · 1 L · 5 L", images.chemicals),
  make("handwash", "Handwash", "Hygiene Products", "Liquid handwash for washrooms, reception areas and shared facilities.", "250 ml · 500 ml · 1 L · 5 L", images.hygiene),
  make("hand-sanitizer", "Hand Sanitizer", "Hygiene Products", "Hand hygiene product for workplace and visitor hygiene stations.", "100 ml · 500 ml · 1 L · 5 L", images.hygiene),
  make("tissue-paper", "Tissue Paper", "Hygiene Products", "Tissue options for washrooms, desks, dispensers and common-use areas.", "Pack · Box · Bulk case", images.hygiene),
  make("paper-napkins", "Paper Napkins", "Hygiene Products", "Paper napkins for pantries, cafeterias, hotels and restaurants.", "Retail pack · Bulk case", images.hygiene),
  make("liquid-soap", "Liquid Soap", "Hygiene Products", "Liquid soap for dispensers and regular handwashing stations.", "500 ml · 1 L · 5 L", images.hygiene),
  make("mops", "Mops", "Housekeeping", "Mop options for daily floor cleaning across homes and commercial facilities.", "Multiple head and handle options", images.housekeeping),
  make("brooms", "Brooms", "Housekeeping", "Sweeping tools for indoor and outdoor housekeeping tasks.", "Multiple sizes and types", images.housekeeping),
  make("wipers", "Wipers", "Housekeeping", "Floor and surface wipers for water removal and routine cleaning.", "Multiple widths and handle options", images.housekeeping),
  make("microfiber-cloths", "Microfiber Cloths", "Housekeeping", "Reusable cloths for dusting and cleaning suitable surfaces.", "Multiple sizes · Single or multi-pack", images.housekeeping),
  make("brushes", "Brushes", "Housekeeping", "Cleaning brushes for washrooms, floors and general housekeeping.", "Multiple shapes and sizes", images.housekeeping),
  make("scrubbers", "Scrubbers", "Housekeeping", "Scrubbing pads and tools for suitable cleaning applications.", "Multiple types · Single or multi-pack", images.housekeeping),
  make("gloves", "Gloves", "Disposable Products", "Disposable gloves for suitable cleaning, housekeeping and service tasks.", "Multiple sizes · Pack and box", images.disposables),
  make("masks", "Masks", "Disposable Products", "Disposable masks for workplace and visitor-use requirements.", "Pack · Box · Carton", images.disposables),
  make("shoe-covers", "Shoe Covers", "Disposable Products", "Disposable shoe covers for designated clean and controlled areas.", "Standard · Bulk pack", images.disposables),
  make("hair-caps", "Hair Caps", "Disposable Products", "Disposable hair caps for hygiene-sensitive work areas.", "Pack · Bulk case", images.disposables),
  make("aprons", "Aprons", "Disposable Products", "Disposable aprons for suitable cleaning and service operations.", "Multiple sizes · Pack", images.disposables),
  make("garbage-bags", "Garbage Bags", "Waste Management", "Waste collection bags for offices, kitchens, washrooms and facilities.", "Multiple sizes · Multiple thicknesses", images.waste),
  make("dustbin-liners", "Dustbin Liners", "Waste Management", "Bin liners in different sizes for convenient and hygienic waste handling.", "Multiple sizes · Roll and bulk pack", images.waste),
];
const categoryLabels: Record<string, string> = { "All Products": "सभी प्रोडक्ट", "Cleaning Chemicals": "क्लीनिंग केमिकल्स", "Hygiene Products": "हाइजीन प्रोडक्ट्स", Housekeeping: "हाउसकीपिंग", "Disposable Products": "डिस्पोजेबल प्रोडक्ट्स", "Waste Management": "वेस्ट मैनेजमेंट" };

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState<"en" | "hi">("en");
  const [mobileMenu, setMobileMenu] = useState(false);
  const hi = language === "hi";
  const filtered = useMemo(() => products.filter(p => (activeCategory === "All Products" || p.category === activeCategory) && `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(search.toLowerCase())), [activeCategory, search]);
  const enquire = (p: Product) => {
    const message = `Hello Aradhya Hygiene & Facility Supplies, I would like to enquire about:\nProduct: ${p.name}\nCategory: ${p.category}\nRequired size: ${p.size}\nPlease share current price, stock availability and bulk pricing.\nLocation: Meerut.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };
  const bulkLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Aradhya Hygiene, please share your bulk product catalogue and quotation. My location is Meerut.")}`;

  return <main className="min-h-screen bg-white text-slate-700">
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
        <Link href="/" className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-700"><Package size={24}/></span><span><b className="block text-lg tracking-tight text-[#123b55]">ARADHYA</b><small className="text-[10px] font-extrabold tracking-[.18em] text-emerald-700">HYGIENE & SUPPLIES</small></span></Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold md:flex"><Link href="/">{hi ? "होम" : "Home"}</Link><a className="text-emerald-700" href="#catalogue">{hi ? "प्रोडक्ट्स" : "Products"}</a><Link href="/#subscriptions">{hi ? "सब्सक्रिप्शन" : "Subscriptions"}</Link><Link href="/#contact">{hi ? "संपर्क" : "Contact"}</Link></nav>
        <div className="hidden items-center gap-3 md:flex"><button onClick={() => setLanguage(hi ? "en" : "hi")} className="rounded-full border border-slate-200 px-4 py-2 text-xs font-bold">{hi ? "English" : "हिंदी"}</button><a href="#catalogue" className="rounded-full bg-emerald-700 px-5 py-3 text-sm font-bold text-white">{hi ? "कैटलॉग देखें" : "Browse catalogue"}</a></div>
        <button className="rounded-xl border p-2 md:hidden" aria-label="Toggle menu" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? "✕" : "☰"}</button>
      </div>
      {mobileMenu && <div className="flex flex-col gap-4 border-t bg-white px-5 py-4 text-sm font-semibold md:hidden"><Link href="/">Home</Link><Link href="/#subscriptions">Subscriptions</Link><Link href="/#contact">Contact</Link><button className="w-fit" onClick={() => setLanguage(hi ? "en" : "hi")}>{hi ? "English" : "हिंदी"}</button></div>}
    </header>

    <section className="bg-gradient-to-br from-[#eaf6f1] via-white to-[#eef5f8]"><div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 md:grid-cols-[1.15fr_.85fr] md:py-20">
      <div><div className="inline-flex rounded-full border border-emerald-100 bg-white px-4 py-2 text-[10px] font-extrabold tracking-[.16em] text-emerald-800">{hi ? "B2B प्रोडक्ट रेंज" : "B2B PRODUCT RANGE"}</div><h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-tight tracking-[-.04em] text-[#123b55] sm:text-5xl">{hi ? "आपकी हर फैसिलिटी के लिए ज़रूरी सप्लाई।" : "Everyday essentials for every facility."}</h1><p className="mt-5 max-w-xl text-base leading-8 text-slate-600">{hi ? "क्लीनिंग केमिकल्स से लेकर डिस्पोजेबल और वेस्ट मैनेजमेंट प्रोडक्ट्स तक — सभी कैटेगरी एक जगह।" : "Explore cleaning chemicals, hygiene essentials, housekeeping tools, disposables and waste management products in one place."}</p><div className="mt-7 flex flex-wrap gap-3 text-sm font-semibold text-slate-600"><span>✓ {hi ? "बल्क ऑर्डर" : "Bulk orders"}</span><span>✓ {hi ? "कस्टम कोटेशन" : "Custom quotations"}</span><span>✓ {hi ? "नियमित सप्लाई" : "Recurring supply"}</span></div><p className="mt-6 flex items-center gap-2 text-sm font-semibold text-emerald-800"><MapPin size={17}/> Meerut, Uttar Pradesh</p></div>
      <div className="relative overflow-hidden rounded-[30px] shadow-xl"><img src={images.chemicals} alt="Cleaning and hygiene product assortment" className="h-64 w-full object-cover sm:h-80"/><div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/70 bg-white/90 p-4 backdrop-blur"><b className="text-[#123b55]">{hi ? "एक भरोसेमंद सप्लाई पार्टनर" : "One dependable supply partner"}</b><p className="mt-1 text-sm text-slate-600">{hi ? "PG, हॉस्टल, क्लिनिक, ऑफिस और संस्थानों के लिए" : "For PGs, hostels, clinics, offices and institutions"}</p></div></div>
    </div></section>

    <section id="catalogue" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-14 md:py-16">
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end"><div><p className="text-[11px] font-extrabold tracking-[.16em] text-emerald-700">{hi ? "प्रोडक्ट कैटलॉग" : "PRODUCT CATALOGUE"}</p><h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#123b55] sm:text-4xl">{hi ? "हमारे प्रोडक्ट्स" : "Explore our products"}</h2><p className="mt-3 max-w-2xl leading-7 text-slate-600">{hi ? "प्रोडक्ट चुनें और मौजूदा कीमत, उपलब्धता तथा बल्क रेट के लिए पूछताछ करें।" : "Choose a product and enquire for current pricing, availability, sizes and bulk rates."}</p></div><div className="text-sm font-semibold text-slate-500">{filtered.length} {hi ? "प्रोडक्ट्स" : "products"}</div></div>
      <div className="mt-8 grid gap-4 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-3xl border border-slate-100 bg-white p-4 shadow-sm"><div className="mb-3 flex items-center gap-2 px-2 text-sm font-extrabold text-[#123b55]"><SlidersHorizontal size={17}/>{hi ? "कैटेगरी" : "Categories"}</div><div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">{categoryList.map(c => <button key={c} onClick={() => setActiveCategory(c)} className={`shrink-0 rounded-xl px-3 py-3 text-left text-sm font-semibold transition ${activeCategory === c ? "bg-emerald-700 text-white" : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-800"}`}>{hi ? categoryLabels[c] : c}</button>)}</div></aside>
        <div><div className="relative mb-5"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder={hi ? "प्रोडक्ट या कैटेगरी खोजें..." : "Search products or categories..."} className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-11 pr-4 text-sm outline-none transition focus:border-emerald-600 focus:ring-4 focus:ring-emerald-50"/></div>
          {filtered.length === 0 ? <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">{hi ? "कोई प्रोडक्ट नहीं मिला।" : "No products found. Try another search."}</div> : <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{filtered.map(p => <article key={p.id} className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><div className="relative h-48 overflow-hidden bg-slate-100"><img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/><span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-extrabold text-emerald-800 shadow-sm">{hi ? categoryLabels[p.category] : p.category}</span></div><div className="p-5"><h3 className="text-lg font-extrabold text-[#123b55]">{p.name}</h3><p className="mt-2 min-h-[60px] text-sm leading-6 text-slate-500">{p.description}</p><div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs"><div className="flex justify-between gap-3"><span className="text-slate-500">{hi ? "साइज़" : "Size"}</span><b className="text-right text-slate-700">{p.size}</b></div><div className="flex justify-between gap-3"><span className="text-slate-500">{hi ? "कीमत" : "Price"}</span><b className="text-right text-emerald-800">{hi ? "पूछताछ पर" : p.price}</b></div><div className="flex justify-between gap-3"><span className="text-slate-500">{hi ? "स्टॉक" : "Stock status"}</span><b className="text-right text-amber-700">{hi ? "उपलब्धता पूछें" : p.stock}</b></div></div><div className="mt-4 rounded-xl bg-emerald-50 px-3 py-2.5 text-xs leading-5 text-emerald-900"><b>{hi ? "बल्क प्राइसिंग: " : "Bulk pricing: "}</b>{hi ? "मात्रा और ऑर्डर के अनुसार रेट पूछें।" : p.bulk}</div><button onClick={() => enquire(p)} className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#123b55] px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"><MessageCircle size={16}/>{hi ? "इस प्रोडक्ट की पूछताछ करें" : "Enquire about this product"}<ArrowRight size={15}/></button></div></article>)}</div>}
        </div>
      </div>
      <p className="mt-8 rounded-2xl border border-amber-100 bg-amber-50 px-5 py-4 text-xs leading-6 text-amber-900">{hi ? "नोट: कीमतें और स्टॉक अभी कन्फर्म नहीं किए गए हैं। वास्तविक रेट, पैक साइज़ और उपलब्धता पूछताछ के बाद साझा की जाएगी।" : "Note: Prices and inventory are sample placeholders and have not been confirmed. Final rates, pack sizes and stock availability will be shared after enquiry."}</p>
    </section>

    <section className="bg-[#123b55] px-5 py-14 text-white"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><p className="text-xs font-extrabold tracking-[.16em] text-emerald-300">{hi ? "बल्क और संस्थागत ऑर्डर" : "BULK & INSTITUTIONAL ORDERS"}</p><h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">{hi ? "अपनी सप्लाई लिस्ट के लिए कोटेशन पाएं।" : "Need a bulk supply quotation?"}</h2><p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300">{hi ? "अपनी ज़रूरत, मात्रा और लोकेशन साझा करें।" : "Share your product list, quantities and delivery location to request a quotation."}</p></div><a href={bulkLink} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-600 px-6 py-4 text-sm font-bold text-white hover:bg-emerald-500">{hi ? "कोटेशन मांगें" : "Request a quote"}<ArrowRight size={17}/></a></div></section>
    <footer className="bg-[#0d2d40] px-5 py-8 text-sm text-slate-300"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:flex-row"><div><b className="text-white">ARADHYA HYGIENE & SUPPLIES</b><p className="mt-2">{hi ? "व्यवसायों के लिए हाइजीन और फैसिलिटी सप्लाई।" : "Hygiene and facility supplies for businesses."}</p><p className="mt-2 flex items-center gap-2"><MapPin size={14}/>Meerut, Uttar Pradesh</p><p className="mt-1 text-xs text-slate-400">Demo WhatsApp: +91 00000 00000 (replace before launch)</p></div><Link href="/" className="inline-flex items-center gap-2 font-bold text-emerald-300"><ArrowLeft size={16}/>{hi ? "होम पेज पर वापस" : "Back to homepage"}</Link></div><div className="mx-auto mt-6 max-w-7xl border-t border-white/10 pt-5 text-xs text-slate-400">© {new Date().getFullYear()} Aradhya Hygiene & Facility Supplies</div></footer>
  </main>;
}
