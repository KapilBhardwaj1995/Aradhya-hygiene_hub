"use client";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check, CheckCircle2, ChevronDown, LoaderCircle, LockKeyhole, MessageCircle, Tag } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "./language";
import { quoteSchema } from "@/lib/validation";
import { BUSINESS_TYPES, formatDateTime, offerPricing, money } from "@/lib/pricing";
import type { PublicData, QuotePreset } from "@/lib/types";
import { businessLabel } from "./commerce";

export default function QuoteForm({ data, preset = {}, whatsappPending = false, onDone }: { data: PublicData; preset?: QuotePreset; whatsappPending?: boolean; onDone?: () => void }) {
  const { t, language } = useLanguage();
  const [skipSelection, setSkipSelection] = useState(false);
  const pack = !skipSelection && preset.packageName ? data.packages.find(p => p.id === preset.packageName) : undefined;
  const offer = !skipSelection && preset.offerId ? data.offers.find(o => o.id === preset.offerId) : undefined;
  const [selected, setSelected] = useState<string[]>(preset.product ? [preset.product] : (pack?.items || offer?.items || []).map(item => item.productId));
  const [businessType, setBusinessType] = useState(preset.businessType || "");
  const [errors, setErrors] = useState<Record<string, string[] | undefined>>({});
  const [status, setStatus] = useState(""); const [busy, setBusy] = useState(false); const [reference, setReference] = useState("");
  const missingSelection = !skipSelection && Boolean((preset.packageName && !pack) || (preset.offerId && !offer));
  useEffect(() => { setSelected(current => current.filter(id => data.products.some(product => product.id === id))); }, [data.products]);
  const translateError = (key: string) => key === "phone" || key === "whatsapp" ? t("Enter a valid 10-digit Indian mobile number.", "भारत का सही 10 अंकों वाला मोबाइल नंबर लिखें।") : key === "email" ? t("Enter a valid email address.", "सही ईमेल पता लिखें।") : key === "consent" ? t("Please agree so we can contact you.", "आपसे संपर्क करने के लिए सहमति दें।") : t("Please check this field and enter valid details.", "कृपया यहाँ सही जानकारी भरें।");
  const error = (key: string) => errors[key] ? <span id={`error-${key}`} className="field-error">{translateError(key)}</span> : null;
  const fieldProps = (key: string) => ({ "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `error-${key}` : undefined });
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setStatus("");
    if (missingSelection) { setStatus("selection_unavailable"); return; }
    const form = new FormData(event.currentTarget);
    const input = { ...Object.fromEntries(form.entries()), products: selected, consent: form.get("consent") === "on", source: skipSelection ? "custom" : preset.source || (preset.offerId ? `offer:${preset.offerId}` : preset.packageName ? `package:${preset.packageName}` : "website"), packageId: skipSelection ? null : preset.packageName || null, offerId: skipSelection ? null : preset.offerId || null, language };
    const parsed = quoteSchema.safeParse(input);
    if (!parsed.success) { setErrors(parsed.error.flatten().fieldErrors); setStatus("validation"); return; }
    setErrors({}); setBusy(true);
    try {
      const response = await fetch("/api/enquiries", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      const result = await response.json();
      if (!response.ok) { setStatus(result.error || "unavailable"); if (result.fields) setErrors(result.fields); if (["selection_unavailable", "product_unavailable"].includes(result.error)) window.dispatchEvent(new Event("focus")); return; }
      setReference(result.reference);
    } catch { setStatus("unavailable"); } finally { setBusy(false); }
  }
  const whatsappLink = () => `https://wa.me/${data.settings.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(t(`Hello ${data.settings.companyName}, I submitted enquiry AE-${reference}${offer ? ` for ${offer.name}` : pack ? ` for the ${pack.name} package` : ""}. Please share availability and the final quote.`, `नमस्ते ${data.settings.companyName}, मैंने पूछताछ AE-${reference}${offer ? ` (${offer.nameHi})` : pack ? ` (${pack.nameHi} पैकेज)` : ""} भेजी है। कृपया उपलब्धता और अंतिम कोटेशन बताएं।`))}`;
  if (reference) return <div className="quote-success" role="status"><div className="success-mark"><Check size={34} /></div><span className="eyebrow">{t("ONE LESS THING TO WORRY ABOUT", "अब एक चिंता कम")}</span><h3>{t("Your enquiry is in good hands.", "आपकी पूछताछ हमें मिल गई है।")}</h3><p>{t("We’ve saved your requirements and selected plan. Our team will confirm the products, quantities, and final quote before you accept a subscription.", "आपकी ज़रूरतें और चुना गया प्लान सेव हो गया है। सदस्यता स्वीकार करने से पहले हमारी टीम उत्पाद, मात्रा और अंतिम कोटेशन की पुष्टि करेगी।")}</p><div className="reference">{t("Your reference", "आपका रेफ़रेंस")}: <strong>AE-{reference}</strong></div>{data.settings.whatsapp ? <a className="button button-primary" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} />{t("Continue on WhatsApp", "WhatsApp पर बात करें")}</a> : <p className="muted small">{t("We’ll contact you using the details you provided.", "हम आपके दिए गए नंबर या ईमेल पर संपर्क करेंगे।")}</p>}<button className="text-button" type="button" onClick={onDone || (() => { setReference(""); setSelected([]); setSkipSelection(true); })}>{onDone ? t("All done", "पूरा हुआ") : t("Send another enquiry", "एक और पूछताछ भेजें")}<ArrowRight size={16} /></button></div>;
  return <form className="quote-form" onSubmit={submit} noValidate>
    <p className="form-intro">{t("Tell us about your space, your monthly needs, and your budget. We’ll put together a supply plan that works for you.", "अपनी जगह, मासिक ज़रूरत और बजट बताएं। हम आपके लिए सही सप्लाई प्लान तैयार करेंगे।")}</p>
    {whatsappPending && <div className="notice"><MessageCircle size={19} /><p>{t("Our WhatsApp number is being set up. Leave your details here and our team will get in touch.", "हमारा WhatsApp नंबर जल्द उपलब्ध होगा। यहाँ अपनी जानकारी दें, हमारी टीम आपसे संपर्क करेगी।")}</p></div>}
    {pack && <div className="selected-plan"><CheckCircle2 size={17} />{t("Your selected package:", "आपका चुना हुआ पैकेज:")} <strong>{language === "hi" ? pack.nameHi : pack.name}</strong></div>}
    {offer && <div className="selected-offer"><Tag size={19} /><div><strong>{language === "hi" ? offer.nameHi : offer.name}</strong><span>{money(offerPricing(offer, data.products).price)} · {t("Indicative combo price", "अनुमानित कॉम्बो कीमत")}</span><small>{t("Offer ends", "ऑफर की अंतिम तारीख़")}: {formatDateTime(offer.endsAt, language)} {t("IST", "भारतीय समय")}</small></div></div>}
    {(missingSelection || ["selection_unavailable", "business_not_eligible"].includes(status)) && <div className="notice selection-notice"><p>{status === "business_not_eligible" ? t("This offer is for a different business category. You can still send a custom requirement.", "यह ऑफर दूसरे व्यवसाय वर्ग के लिए है। आप अपनी कस्टम ज़रूरत फिर भी भेज सकते हैं।") : t("This selection has ended or is no longer available. Your entered details are preserved.", "यह चयन समाप्त हो गया है या अब उपलब्ध नहीं है। आपकी भरी हुई जानकारी सुरक्षित है।")}</p><button type="button" className="text-button" onClick={() => { setSkipSelection(true); setStatus(""); }}>{t("Continue as a custom enquiry", "कस्टम पूछताछ के रूप में आगे बढ़ें")}<ArrowRight size={14} /></button></div>}
    <div className="form-grid">
      <label>{t("Business / customer name", "व्यवसाय / ग्राहक का नाम")} <b>*</b><input name="businessName" autoComplete="organization" placeholder={t("e.g. Greenview PG", "जैसे ग्रीनव्यू पीजी")} maxLength={160} {...fieldProps("businessName")} />{error("businessName")}</label>
      <label>{t("Contact person", "संपर्क व्यक्ति")} <b>*</b><input name="contactName" autoComplete="name" placeholder={t("Your full name", "आपका पूरा नाम")} maxLength={160} {...fieldProps("contactName")} />{error("contactName")}</label>
      <label>{t("Mobile number", "मोबाइल नंबर")} <b>*</b><input name="phone" type="tel" autoComplete="tel" placeholder={t("10-digit mobile number", "10 अंकों का मोबाइल नंबर")} maxLength={18} {...fieldProps("phone")} />{error("phone")}</label>
      <label>{t("WhatsApp number", "WhatsApp नंबर")}<input name="whatsapp" type="tel" placeholder={t("If different from mobile", "अगर मोबाइल नंबर से अलग हो")} maxLength={18} {...fieldProps("whatsapp")} />{error("whatsapp")}</label>
      <label>{t("Email address", "ईमेल पता")}<input name="email" type="email" autoComplete="email" placeholder={t("you@business.com", "आपका ईमेल पता")} maxLength={200} {...fieldProps("email")} />{error("email")}</label>
      <label>{t("Business type", "व्यवसाय का प्रकार")} <b>*</b><select name="businessType" value={businessType} onChange={event => setBusinessType(event.target.value)} {...fieldProps("businessType")}><option value="" disabled>{t("Select your business", "अपना व्यवसाय चुनें")}</option>{BUSINESS_TYPES.map(value => <option value={value} key={value}>{businessLabel(value, language === "hi")}</option>)}</select>{error("businessType")}</label>
      {["PG", "Hostel", "Hospital"].includes(businessType) && <label>{t("Number of beds", "बेड की संख्या")}<input name="bedCount" type="number" min={1} max={999999} placeholder={t("e.g. 25", "जैसे 25")} {...fieldProps("bedCount")} />{error("bedCount")}</label>}
      {["Clinic", "MedicalCentre", "Hospital"].includes(businessType) && <label>{t("Average daily patients", "रोज़ाना औसत मरीज़")}<input name="dailyPatients" type="number" min={1} max={999999} placeholder={t("e.g. 40", "जैसे 40")} {...fieldProps("dailyPatients")} />{error("dailyPatients")}</label>}
      <label>{t("Rooms / additional capacity details", "कमरे / क्षमता की अन्य जानकारी")}<input name="capacity" placeholder={t("e.g. 12 rooms, 2 washrooms", "जैसे 12 कमरे, 2 वॉशरूम")} maxLength={100} /></label>
      <label>{t("Current monthly budget", "मौजूदा मासिक बजट")}<input name="budget" inputMode="numeric" placeholder={t("Your approximate monthly budget (₹)", "आपका अनुमानित मासिक बजट (₹)")} maxLength={100} /></label>
      <div className="form-full product-picker"><label>{t("Required products", "ज़रूरी उत्पाद")}</label><details><summary>{selected.length ? t(`${selected.length} products selected`, `${selected.length} उत्पाद चुने गए`) : t("Choose supplies for your business", "अपने व्यवसाय की सामग्री चुनें")}<ChevronDown size={17} /></summary><div className="product-options">{data.products.map(p => <label className="checkbox-label" key={p.id}><input type="checkbox" checked={selected.includes(p.id)} onChange={event => setSelected(items => event.target.checked ? [...items, p.id] : items.filter(id => id !== p.id))} />{language === "hi" ? p.nameHi : p.name}</label>)}</div></details></div>
      <label>{t("Preferred first delivery", "पहली डिलीवरी की पसंदीदा तारीख़")}<input name="deliveryDate" type="date" min={new Date().toISOString().slice(0, 10)} {...fieldProps("deliveryDate")} />{error("deliveryDate")}</label>
      <label>{t("Delivery address", "डिलीवरी का पता")} <b>*</b><input name="address" autoComplete="street-address" placeholder={t("Full address, city & PIN code", "पूरा पता, शहर और पिन कोड")} maxLength={1000} {...fieldProps("address")} />{error("address")}</label>
      <label className="form-full">{t("Anything else we should know?", "क्या आप कुछ और बताना चाहते हैं?")}<textarea name="notes" rows={3} maxLength={2500} placeholder={t("Required quantities, preferred brands, or products not listed…", "ज़रूरी मात्रा, पसंदीदा ब्रांड या सूची से अलग कोई उत्पाद…")} /></label>
      <div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    </div>
    <label className="checkbox-label consent"><input type="checkbox" name="consent" {...fieldProps("consent")} /><span>{t("I agree to be contacted about my enquiry by phone, WhatsApp, or email.", "मैं अपनी पूछताछ के बारे में फ़ोन, WhatsApp या ईमेल से संपर्क किए जाने की सहमति देता/देती हूँ।")} <Link href="/privacy" target="_blank">{t("Privacy policy", "गोपनीयता नीति")}</Link></span></label>{error("consent")}
    {status && !["selection_unavailable", "business_not_eligible"].includes(status) && <div className="form-error" role="alert">{status === "validation" ? t("Please check the highlighted fields above.", "कृपया ऊपर बताई गई जानकारी सही करें।") : status === "rate_limit" ? t("You’ve sent several enquiries. Please wait a minute and try again.", "आपने कई पूछताछ भेजी हैं। एक मिनट बाद फिर कोशिश करें।") : status === "product_unavailable" ? t("The product list has changed. Please review the refreshed selection and try again.", "उत्पाद सूची बदल गई है। नई सूची में अपना चयन जाँचकर फिर भेजें।") : t("We couldn’t save your enquiry. Your details are still here — please try again.", "आपकी पूछताछ सेव नहीं हो पाई। जानकारी यहीं है — कृपया फिर कोशिश करें।")}</div>}
    <button type="submit" className="button button-primary form-submit" disabled={busy || missingSelection}>{busy && <LoaderCircle className="spin" size={18} />}{busy ? t("Sending your enquiry…", "आपकी पूछताछ भेजी जा रही है…") : offer ? t("Send my offer enquiry", "मेरी ऑफर पूछताछ भेजें") : t("Get my customized quote", "मेरा कस्टम कोटेशन भेजें")}{!busy && <ArrowRight size={18} />}</button>
    <p className="form-privacy"><LockKeyhole size={13} />{t("No payment required. No obligation. Confirm your plan before subscribing.", "कोई भुगतान नहीं। कोई बाध्यता नहीं। सदस्यता से पहले प्लान की पुष्टि करें।")}</p>
  </form>;
}
