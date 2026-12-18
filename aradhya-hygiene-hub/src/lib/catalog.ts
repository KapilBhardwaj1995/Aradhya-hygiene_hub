import type { Product } from "./types";

const product = (id: string, name: string, nameHi: string, description: string, descriptionHi: string, category: string, image: string, unit = "Bulk quantities available", unitHi = "थोक मात्रा में उपलब्ध"): Product => ({ id, name, nameHi, description, descriptionHi, category, image: `/images/${image}.png`, unit, unitHi, active: true, price: 0, salePrice: null });
// One-time installation data only. Never used as a public rendering fallback.
export const initialData = {
  categories: [
    { id: "cleaning", name: "Cleaning essentials", nameHi: "सफ़ाई की ज़रूरी चीज़ें" },
    { id: "hygiene", name: "Hand & personal hygiene", nameHi: "हाथों और निजी स्वच्छता" },
    { id: "housekeeping", name: "Housekeeping supplies", nameHi: "हाउसकीपिंग सामग्री" },
    { id: "clinic", name: "Clinic essentials", nameHi: "क्लिनिक की ज़रूरी सामग्री" },
  ],
  products: [
    product("floor-cleaner", "Floor Cleaner", "फ़्लोर क्लीनर", "Everyday floor care for busy spaces. Choose quantities that fit your monthly routine.", "व्यस्त जगहों की रोज़ाना सफ़ाई के लिए। अपनी मासिक ज़रूरत के अनुसार मात्रा चुनें।", "cleaning", "cleaners", "1 L / 5 L packs", "1 लीटर / 5 लीटर पैक"),
    product("toilet-cleaner", "Toilet Cleaner", "टॉयलेट क्लीनर", "Regular washroom cleaning supplies for shared and commercial facilities.", "साझा और व्यावसायिक शौचालयों की नियमित सफ़ाई के लिए।", "cleaning", "cleaners"),
    product("bathroom-cleaner", "Bathroom Cleaner", "बाथरूम क्लीनर", "Keep your bathroom cleaning routine simple with scheduled refills.", "नियमित आपूर्ति से बाथरूम की सफ़ाई का काम आसान बनाएं।", "cleaning", "cleaners"),
    product("phenyl", "Phenyl", "फिनाइल", "A familiar housekeeping essential, supplied in practical bulk packs.", "रोज़मर्रा की सफ़ाई के लिए ज़रूरी फिनाइल, थोक पैक में उपलब्ध।", "cleaning", "cleaners"),
    product("air-freshener", "Air Freshener", "एयर फ्रेशनर", "Freshen common areas, reception spaces, and washrooms.", "कॉमन एरिया, रिसेप्शन और वॉशरूम में ताज़गी बनाए रखें।", "cleaning", "cleaners"),
    product("dishwashing-liquid", "Dishwashing Liquid", "बर्तन धोने का लिक्विड", "Monthly dishwashing supplies for shared kitchens and staff pantries.", "साझा रसोई और ऑफ़िस पैंट्री के लिए हर महीने बर्तन धोने का लिक्विड।", "cleaning", "cleaners"),
    product("handwash", "Liquid Handwash", "लिक्विड हैंडवॉश", "Convenient handwash refills for your washrooms and handwashing stations.", "वॉशरूम और हाथ धोने की जगहों के लिए सुविधाजनक हैंडवॉश रिफ़िल।", "hygiene", "handwash", "500 ml / 5 L refills", "500 मिली / 5 लीटर रिफ़िल"),
    product("tissue-rolls", "Toilet Paper & Tissue Rolls", "टॉयलेट पेपर और टिशू रोल", "Everyday paper essentials for guest rooms, washrooms, and common areas.", "कमरों, वॉशरूम और कॉमन एरिया के लिए रोज़मर्रा के टिशू और पेपर।", "housekeeping", "housekeeping"),
    product("garbage-bags", "Garbage Bags", "कचरे की थैलियाँ", "Medium and large garbage bags for routine general waste collection.", "रोज़मर्रा के सामान्य कचरे के लिए मध्यम और बड़े आकार की थैलियाँ।", "housekeeping", "housekeeping", "Medium / Large", "मध्यम / बड़ा"),
    product("cleaning-tools", "Mops, Brooms & Cleaning Tools", "पोछे, झाड़ू और सफ़ाई के औज़ार", "Equip your housekeeping team with dependable everyday cleaning tools.", "अपनी हाउसकीपिंग टीम को रोज़ाना सफ़ाई के ज़रूरी औज़ार दें।", "housekeeping", "housekeeping"),
    product("other-housekeeping", "Other Housekeeping Supplies", "अन्य हाउसकीपिंग सामग्री", "Tell us what your team needs and we will check availability for your package.", "अपनी टीम की ज़रूरत बताएं, हम आपके पैकेज के लिए उपलब्धता जाँचेंगे।", "housekeeping", "housekeeping"),
    product("hand-sanitizer", "Hand Sanitizer (70% Alcohol)", "हैंड सैनिटाइज़र (70% अल्कोहल)", "Request 70% alcohol hand sanitizer. Brand, formulation, and label details are confirmed in your quote.", "70% अल्कोहल हैंड सैनिटाइज़र के लिए पूछें। ब्रांड, सामग्री और लेबल की जानकारी कोटेशन में दी जाएगी।", "clinic", "clinic"),
    product("surface-disinfectant", "Surface Disinfectant", "सतह की सफ़ाई का डिसइन्फ़ेक्टेंट", "Products selected to match your facility's requirements. Follow the manufacturer's label instructions.", "आपकी सुविधा की ज़रूरत के अनुसार उत्पाद। इस्तेमाल में निर्माता के लेबल निर्देशों का पालन करें।", "clinic", "clinic"),
    product("medical-hygiene", "Medical Hygiene Supplies", "मेडिकल स्वच्छता सामग्री", "Request disposable hygiene essentials suitable for your clinic's routine.", "अपने क्लिनिक की नियमित ज़रूरत के अनुसार डिस्पोज़ेबल स्वच्छता सामग्री माँगें।", "clinic", "clinic"),
    product("disposable-sheets", "Disposable Bed Sheets", "डिस्पोज़ेबल बेडशीट", "Convenient single-use sheets. Sizes and quantities confirmed before supply.", "इस्तेमाल के बाद बदलने वाली सुविधाजनक चादरें। आकार और मात्रा आपूर्ति से पहले तय होंगे।", "clinic", "clinic"),
    product("clinic-cleaning", "Other Clinic Cleaning Supplies", "अन्य क्लिनिक सफ़ाई सामग्री", "Build a recurring supply list around your clinic's housekeeping needs.", "अपने क्लिनिक की हाउसकीपिंग ज़रूरतों के अनुसार नियमित आपूर्ति सूची बनाएं।", "clinic", "clinic"),
  ],
  packages: [
    { id: "basic", name: "Basic", nameHi: "बेसिक", target: "For small PGs & hostels · 10–15 beds", targetHi: "छोटे पीजी और हॉस्टल के लिए · 10–15 बेड", priceMin: 1500, priceMax: 2500, features: ["Liquid handwash", "Floor & toilet cleaners", "Garbage bags", "Basic housekeeping supplies", "Scheduled monthly delivery"], featuresHi: ["लिक्विड हैंडवॉश", "फ़्लोर और टॉयलेट क्लीनर", "कचरे की थैलियाँ", "बुनियादी हाउसकीपिंग सामग्री", "तय तारीख़ पर मासिक डिलीवरी"], popular: false, active: true },
    { id: "standard", name: "Standard", nameHi: "स्टैंडर्ड", target: "For growing PGs & medium-sized hostels", targetHi: "बढ़ते पीजी और मध्यम आकार के हॉस्टल के लिए", priceMin: 3000, priceMax: 4500, features: ["Everything in the Basic package", "Additional cleaning supplies", "Bathroom hygiene essentials", "Customized product quantities", "Flexible monthly adjustments"], featuresHi: ["बेसिक पैकेज की सभी चीज़ें", "अतिरिक्त सफ़ाई सामग्री", "बाथरूम स्वच्छता की ज़रूरी चीज़ें", "ज़रूरत के अनुसार उत्पाद मात्रा", "हर महीने मात्रा बदलने की सुविधा"], popular: true, active: true },
    { id: "clinic", name: "Clinic", nameHi: "क्लिनिक", target: "For clinics & medical centres", targetHi: "क्लिनिक और मेडिकल सेंटर के लिए", priceMin: 2500, priceMax: 6000, features: ["Hand sanitizer", "Surface disinfectant", "Clinic cleaning supplies", "Disposable hygiene products", "Customized monthly supply"], featuresHi: ["हैंड सैनिटाइज़र", "सतह का डिसइन्फ़ेक्टेंट", "क्लिनिक सफ़ाई सामग्री", "डिस्पोज़ेबल स्वच्छता उत्पाद", "ज़रूरत के अनुसार मासिक आपूर्ति"], popular: false, active: true },
  ],
  settings: { id: "business", companyName: "Aradhya Enterprises", phone: "", whatsapp: "", email: "", address: "Meerut, Uttar Pradesh, India", addressHi: "मेरठ, उत्तर प्रदेश, भारत", deliveryNote: "Delivery availability confirmed with your quote.", deliveryNoteHi: "डिलीवरी की उपलब्धता आपके कोटेशन के साथ बताई जाएगी।" },
};
