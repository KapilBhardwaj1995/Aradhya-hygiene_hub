import { pgTable, text, integer, boolean, timestamp, uuid, jsonb, primaryKey, index } from "drizzle-orm/pg-core";

export const categories = pgTable("categories", { id: text("id").primaryKey(), name: text("name").notNull(), nameHi: text("name_hi").notNull() });
export const products = pgTable("products", {
  id: text("id").primaryKey(), name: text("name").notNull(), nameHi: text("name_hi").notNull(),
  description: text("description").notNull(), descriptionHi: text("description_hi").notNull(),
  category: text("category").notNull().references(() => categories.id), image: text("image").notNull(),
  unit: text("unit").notNull(), unitHi: text("unit_hi").notNull(), active: boolean("active").notNull().default(true),
  price: integer("price").notNull().default(0), salePrice: integer("sale_price"),
});
export const packages = pgTable("packages", {
  id: text("id").primaryKey(), name: text("name").notNull(), nameHi: text("name_hi").notNull(),
  target: text("target").notNull(), targetHi: text("target_hi").notNull(),
  priceMin: integer("price_min").notNull(), priceMax: integer("price_max").notNull(),
  features: jsonb("features").$type<string[]>().notNull().default([]), featuresHi: jsonb("features_hi").$type<string[]>().notNull().default([]),
  popular: boolean("popular").notNull().default(false), active: boolean("active").notNull().default(true),
  description: text("description").notNull().default(""), descriptionHi: text("description_hi").notNull().default(""),
  image: text("image").notNull().default("/images/aradhya-supplies.png"),
  businessTypes: jsonb("business_types").$type<string[]>().notNull().default([]),
  pricingMode: text("pricing_mode").notNull().default("range"), availability: text("availability").notNull().default("available"),
  availableFrom: text("available_from").notNull().default(""), availableUntil: text("available_until").notNull().default(""),
  discountType: text("discount_type").notNull().default("none"), discountValue: integer("discount_value").notNull().default(0),
  discountStartsAt: text("discount_starts_at").notNull().default(""), discountEndsAt: text("discount_ends_at").notNull().default(""),
  sortOrder: integer("sort_order").notNull().default(0), updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
export const packageItems = pgTable("package_items", {
  packageId: text("package_id").notNull().references(() => packages.id, { onDelete: "cascade" }),
  productId: text("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
  quantity: integer("quantity").notNull().default(1), unitPrice: integer("unit_price"), salePrice: integer("sale_price"), position: integer("position").notNull().default(0),
}, table => [primaryKey({ columns: [table.packageId, table.productId] }), index("package_items_product_idx").on(table.productId)]);
export const offers = pgTable("offers", {
  id: text("id").primaryKey(), name: text("name").notNull(), nameHi: text("name_hi").notNull(),
  description: text("description").notNull(), descriptionHi: text("description_hi").notNull(),
  image: text("image").notNull(), kind: text("kind").notNull().default("combo"),
  businessTypes: jsonb("business_types").$type<string[]>().notNull().default([]),
  discountType: text("discount_type").notNull().default("none"), discountValue: integer("discount_value").notNull().default(0),
  startsAt: text("starts_at").notNull(), endsAt: text("ends_at").notNull(), active: boolean("active").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0), updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
export const offerItems = pgTable("offer_items", {
  offerId: text("offer_id").notNull().references(() => offers.id, { onDelete: "cascade" }),
  productId: text("product_id").notNull().references(() => products.id, { onDelete: "cascade" }),
  quantity: integer("quantity").notNull().default(1), unitPrice: integer("unit_price"), salePrice: integer("sale_price"), position: integer("position").notNull().default(0),
}, table => [primaryKey({ columns: [table.offerId, table.productId] }), index("offer_items_product_idx").on(table.productId)]);
export const settings = pgTable("business_settings", {
  id: text("id").primaryKey().default("business"), companyName: text("company_name").notNull().default("Aradhya Enterprises"),
  phone: text("phone").notNull().default(""), whatsapp: text("whatsapp").notNull().default(""), email: text("email").notNull().default(""),
  address: text("address").notNull().default("Meerut, Uttar Pradesh, India"), addressHi: text("address_hi").notNull().default("मेरठ, उत्तर प्रदेश, भारत"),
  deliveryNote: text("delivery_note").notNull().default("Delivery availability confirmed with your quote."),
  deliveryNoteHi: text("delivery_note_hi").notNull().default("डिलीवरी की उपलब्धता आपके कोटेशन के साथ बताई जाएगी।"),
});
export const enquiries = pgTable("enquiries", {
  id: uuid("id").primaryKey().defaultRandom(), businessName: text("business_name").notNull(), contactName: text("contact_name").notNull(),
  phone: text("phone").notNull(), whatsapp: text("whatsapp").notNull().default(""), email: text("email").notNull().default(""),
  businessType: text("business_type").notNull(), capacity: text("capacity").notNull().default(""), budget: text("budget").notNull().default(""),
  bedCount: text("bed_count").notNull().default(""), dailyPatients: text("daily_patients").notNull().default(""),
  products: jsonb("products").$type<string[]>().notNull().default([]), deliveryDate: text("delivery_date").notNull().default(""),
  address: text("address").notNull(), notes: text("notes").notNull().default(""), source: text("source").notNull().default("website"),
  status: text("status").notNull().default("New"), language: text("language").notNull().default("en"),
  enquiryType: text("enquiry_type").notNull().default("general"),
  packageId: text("package_id").references(() => packages.id, { onDelete: "set null" }),
  offerId: text("offer_id").references(() => offers.id, { onDelete: "set null" }),
  selectionName: text("selection_name").notNull().default(""), selectionNameHi: text("selection_name_hi").notNull().default(""),
  selectionSnapshot: jsonb("selection_snapshot").$type<Record<string, unknown>>(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, table => [index("enquiries_type_idx").on(table.enquiryType)]);
export const customers = pgTable("customers", {
  id: uuid("id").primaryKey().defaultRandom(), enquiryId: uuid("enquiry_id").unique().references(() => enquiries.id, { onDelete: "set null" }),
  businessName: text("business_name").notNull(), contactName: text("contact_name").notNull(), phone: text("phone").notNull(),
  whatsapp: text("whatsapp").notNull().default(""), email: text("email").notNull().default(""), businessType: text("business_type").notNull(),
  address: text("address").notNull(), subscriptionStatus: text("subscription_status").notNull().default("Inactive"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
export const subscriptions = pgTable("subscriptions", {
  id: uuid("id").primaryKey().defaultRandom(), customerId: uuid("customer_id").notNull().references(() => customers.id, { onDelete: "cascade" }),
  packageId: text("package_id").references(() => packages.id, { onDelete: "set null" }), monthlyAmount: integer("monthly_amount").notNull(),
  status: text("status").notNull().default("Active"), nextDelivery: text("next_delivery").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
export const orders = pgTable("orders", {
  id: uuid("id").primaryKey().defaultRandom(), customerId: uuid("customer_id").notNull().references(() => customers.id, { onDelete: "cascade" }),
  subscriptionId: uuid("subscription_id").references(() => subscriptions.id, { onDelete: "set null" }),
  amount: integer("amount").notNull(), deliveryDate: text("delivery_date").notNull(), status: text("status").notNull().default("Pending"),
  notes: text("notes").notNull().default(""), createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
export const admins = pgTable("admins", {
  id: uuid("id").primaryKey().defaultRandom(), email: text("email").notNull().unique(), passwordHash: text("password_hash").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
export const activity = pgTable("catalog_activity", {
  id: uuid("id").primaryKey().defaultRandom(), resource: text("resource").notNull(), entityId: text("entity_id").notNull(),
  name: text("name").notNull(), nameHi: text("name_hi").notNull(), action: text("action").notNull(),
  changes: jsonb("changes").$type<string[]>().notNull().default([]), actor: text("actor").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
export const catalogMigrations = pgTable("catalog_migrations", { id: text("id").primaryKey(), appliedAt: timestamp("applied_at", { withTimezone: true }).notNull().defaultNow() });
export const media = pgTable("media", {
  id: uuid("id").primaryKey().defaultRandom(), mime: text("mime").notNull(), data: text("data").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
export const sessions = pgTable("admin_sessions", {
  tokenHash: text("token_hash").primaryKey(), adminId: uuid("admin_id").notNull().references(() => admins.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
});
