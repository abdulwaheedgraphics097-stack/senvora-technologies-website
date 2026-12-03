import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";

const id = () =>
  text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID());

const createdAt = () =>
  integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date());

const updatedAt = () =>
  integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date());

export const adminUsers = sqliteTable("admin_users", {
  id: id(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const adminSessions = sqliteTable("admin_sessions", {
  id: id(),
  userId: text("user_id")
    .notNull()
    .references(() => adminUsers.id, { onDelete: "cascade" }),
  tokenHash: text("token_hash").notNull().unique(),
  expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
  createdAt: createdAt(),
});

export const passwordResetTokens = sqliteTable("password_reset_tokens", {
  id: id(),
  userId: text("user_id")
    .notNull()
    .references(() => adminUsers.id, { onDelete: "cascade" }),
  tokenHash: text("token_hash").notNull().unique(),
  expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
  usedAt: integer("used_at", { mode: "timestamp_ms" }),
  createdAt: createdAt(),
});

export const services = sqliteTable("services", {
  id: id(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  shortDescription: text("short_description").notNull().default(""),
  description: text("description").notNull().default(""),
  features: text("features", { mode: "json" }).$type<string[]>().notNull().$defaultFn(() => []),
  icon: text("icon").notNull().default("Shield"),
  imageUrl: text("image_url"),
  displayOrder: integer("display_order").notNull().default(0),
  published: integer("published", { mode: "boolean" }).notNull().default(true),
  seoTitle: text("seo_title"),
  seoDescription: text("seo_description"),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const projectCategories = sqliteTable("project_categories", {
  id: id(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  displayOrder: integer("display_order").notNull().default(0),
  createdAt: createdAt(),
});

export const projects = sqliteTable("projects", {
  id: id(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  categoryId: text("category_id").references(() => projectCategories.id, {
    onDelete: "set null",
  }),
  shortDescription: text("short_description").notNull().default(""),
  overview: text("overview").notNull().default(""),
  clientIndustry: text("client_industry"),
  problemStatement: text("problem_statement").notNull().default(""),
  solution: text("solution").notNull().default(""),
  technologies: text("technologies", { mode: "json" }).$type<string[]>().notNull().$defaultFn(() => []),
  keyFeatures: text("key_features", { mode: "json" }).$type<string[]>().notNull().$defaultFn(() => []),
  outcome: text("outcome").notNull().default(""),
  coverImageUrl: text("cover_image_url"),
  videoUrl: text("video_url"),
  projectDate: text("project_date"),
  status: text("status", { enum: ["draft", "published"] }).notNull().default("draft"),
  featured: integer("featured", { mode: "boolean" }).notNull().default(false),
  seoTitle: text("seo_title"),
  seoDescription: text("seo_description"),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
});

export const projectImages = sqliteTable("project_images", {
  id: id(),
  projectId: text("project_id")
    .notNull()
    .references(() => projects.id, { onDelete: "cascade" }),
  imageUrl: text("image_url").notNull(),
  altText: text("alt_text").notNull().default(""),
  displayOrder: integer("display_order").notNull().default(0),
  createdAt: createdAt(),
});

export const inquiries = sqliteTable("inquiries", {
  id: id(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  subject: text("subject"),
  message: text("message").notNull(),
  status: text("status", { enum: ["new", "read", "replied"] }).notNull().default("new"),
  createdAt: createdAt(),
});

export const siteSettings = sqliteTable("site_settings", {
  id: integer("id").primaryKey().default(1),
  companyName: text("company_name").notNull().default("SENVORA Technologies"),
  tagline: text("tagline").notNull().default("Secure. Build. Innovate."),
  email: text("email").notNull().default("sajidtiger76@gmail.com"),
  phone: text("phone").notNull().default("03459180218"),
  whatsapp: text("whatsapp").default(""),
  address: text("address").default(""),
  socialLinks: text("social_links", { mode: "json" }).$type<Record<string, string>>().notNull().$defaultFn(() => ({})),
  seoDefaults: text("seo_defaults", { mode: "json" })
    .$type<{ title?: string; description?: string; ogImage?: string }>()
    .notNull()
    .$defaultFn(() => ({})),
  logoUrl: text("logo_url").default("https://res.cloudinary.com/aznpcrnw/image/upload/v1796318544/WhatsApp_Image_2026-12-03_at_10.15.32_PM.jpg"),
  faviconUrl: text("favicon_url").default("/logo.svg"),
  footerDescription: text("footer_description").notNull().default(
    "SENVORA Technologies delivers modern cybersecurity and software development solutions designed to help businesses operate securely, efficiently, and confidently in the digital world."
  ),
  updatedAt: updatedAt(),
});

export const pageContent = sqliteTable("page_content", {
  key: text("key").primaryKey(),
  value: text("value", { mode: "json" }).$type<Record<string, unknown>>().notNull().$defaultFn(() => ({})),
  updatedAt: updatedAt(),
});

export const projectCategoriesRelations = relations(projectCategories, ({ many }) => ({
  projects: many(projects),
}));

export const projectsRelations = relations(projects, ({ one, many }) => ({
  category: one(projectCategories, {
    fields: [projects.categoryId],
    references: [projectCategories.id],
  }),
  images: many(projectImages),
}));

export const projectImagesRelations = relations(projectImages, ({ one }) => ({
  project: one(projects, {
    fields: [projectImages.projectId],
    references: [projects.id],
  }),
}));

export const adminSessionsRelations = relations(adminSessions, ({ one }) => ({
  user: one(adminUsers, {
    fields: [adminSessions.userId],
    references: [adminUsers.id],
  }),
}));

export const passwordResetTokensRelations = relations(passwordResetTokens, ({ one }) => ({
  user: one(adminUsers, {
    fields: [passwordResetTokens.userId],
    references: [adminUsers.id],
  }),
}));
