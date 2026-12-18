export type Language = "en" | "hi";
export type DiscountType = "none" | "fixed" | "percentage";
export interface Category { id: string; name: string; nameHi: string; }
export interface Product { id: string; name: string; nameHi: string; description: string; descriptionHi: string; category: string; image: string; unit: string; unitHi: string; active: boolean; price: number; salePrice: number | null; }
export interface BundleItem { productId: string; quantity: number; unitPrice: number | null; salePrice: number | null; position?: number; }
export interface SupplyPackage {
  id: string; name: string; nameHi: string; target: string; targetHi: string; description: string; descriptionHi: string; image: string;
  priceMin: number; priceMax: number; pricingMode: string; features: string[]; featuresHi: string[]; popular: boolean; active: boolean;
  availability: string; availableFrom: string; availableUntil: string; discountType: string; discountValue: number; discountStartsAt: string; discountEndsAt: string;
  businessTypes: string[]; items: BundleItem[]; sortOrder: number; updatedAt: string;
}
export interface SpecialOffer {
  id: string; name: string; nameHi: string; description: string; descriptionHi: string; image: string; kind: string;
  businessTypes: string[]; discountType: string; discountValue: number; startsAt: string; endsAt: string; active: boolean;
  items: BundleItem[]; sortOrder: number; updatedAt: string;
}
export interface BusinessSettings { id: string; companyName: string; phone: string; whatsapp: string; email: string; address: string; addressHi: string; deliveryNote: string; deliveryNoteHi: string; }
export interface PublicData { products: Product[]; packages: SupplyPackage[]; offers: SpecialOffer[]; categories: Category[]; settings: BusinessSettings; }
export interface QuotePreset { businessType?: string; product?: string; packageName?: string; offerId?: string; source?: string; }
