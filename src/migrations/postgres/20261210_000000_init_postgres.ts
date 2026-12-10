import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor');
CREATE TYPE "public"."enum_posts_post_type" AS ENUM('feature', 'news', 'guide', 'editorial-standard', 'report', 'document-analysis', 'right-of-reply');
CREATE TYPE "public"."enum_posts_placement" AS ENUM('hero-lead', 'fresh-list', 'grid', 'archive-only');
CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
CREATE TYPE "public"."enum__posts_v_version_post_type" AS ENUM('feature', 'news', 'guide', 'editorial-standard', 'report', 'document-analysis', 'right-of-reply');
CREATE TYPE "public"."enum__posts_v_version_placement" AS ENUM('hero-lead', 'fresh-list', 'grid', 'archive-only');
CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
CREATE TYPE "public"."enum_evidence_documents_document_type" AS ENUM('public-record', 'regulatory-filing', 'legal-record', 'contract-record', 'methodology');
CREATE TYPE "public"."enum_evidence_documents_verification_status" AS ENUM('pending', 'verified', 'redacted-verified', 'archived');
CREATE TYPE "public"."enum_media_license_type" AS ENUM('public-domain', 'creative-commons', 'editorial-license', 'client-owned', 'pending');
CREATE TYPE "public"."enum_inquiries_inquiry_type" AS ENUM('documentation', 'right-of-reply', 'correction', 'general');
CREATE TYPE "public"."enum_inquiries_status" AS ENUM('new', 'under-review', 'responded', 'archived');
CREATE TABLE "users_sessions" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"created_at" timestamp(3) with time zone,
	"expires_at" timestamp(3) with time zone NOT NULL
);

CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar,
	"role" "enum_users_role" DEFAULT 'editor' NOT NULL,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"email" varchar NOT NULL,
	"reset_password_token" varchar,
	"reset_password_expiration" timestamp(3) with time zone,
	"salt" varchar,
	"hash" varchar,
	"reset_password_requested_at" timestamp(3) with time zone,
	"login_attempts" numeric DEFAULT 0,
	"lock_until" timestamp(3) with time zone
);

CREATE TABLE "posts_dynamic_details_table" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"field_label" varchar,
	"field_value" varchar,
	"field_notes" varchar,
	"highlight" boolean DEFAULT false
);

CREATE TABLE "posts" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar,
	"slug" varchar,
	"post_type" "enum_posts_post_type" DEFAULT 'feature',
	"placement" "enum_posts_placement" DEFAULT 'grid',
	"author_name" varchar DEFAULT 'Editorial Desk',
	"read_time_minutes" numeric DEFAULT 4,
	"featured_on_landing" boolean DEFAULT true,
	"published_at" timestamp(3) with time zone,
	"summary" varchar,
	"featured_image_id" integer,
	"fallback_image_path" varchar,
	"content" jsonb,
	"details_section_title" varchar DEFAULT 'Structured Breakdown & Key Facts',
	"details_section_description" varchar,
	"details_table_columns_column1_label" varchar DEFAULT 'Item / Field',
	"details_table_columns_column2_label" varchar DEFAULT 'Value / Details',
	"details_table_columns_column3_label" varchar DEFAULT 'Context / Reference',
	"verification_checklist_evidence_verified" boolean DEFAULT true,
	"verification_checklist_legal_review_completed" boolean DEFAULT true,
	"verification_checklist_reviewer_notes" varchar,
	"verification_checklist_last_reviewed_at" timestamp(3) with time zone,
	"seo_meta_title" varchar,
	"seo_meta_description" varchar,
	"seo_focus_keyword" varchar,
	"seo_keywords" varchar,
	"seo_canonical_url" varchar,
	"seo_no_index" boolean DEFAULT false,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"_status" "enum_posts_status" DEFAULT 'draft'
);

CREATE TABLE "posts_rels" (
	"id" serial PRIMARY KEY NOT NULL,
	"order" integer,
	"parent_id" integer NOT NULL,
	"path" varchar NOT NULL,
	"categories_id" integer,
	"evidence_documents_id" integer
);

CREATE TABLE "_posts_v_version_dynamic_details_table" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" serial PRIMARY KEY NOT NULL,
	"field_label" varchar,
	"field_value" varchar,
	"field_notes" varchar,
	"highlight" boolean DEFAULT false,
	"_uuid" varchar
);

CREATE TABLE "_posts_v" (
	"id" serial PRIMARY KEY NOT NULL,
	"parent_id" integer,
	"version_title" varchar,
	"version_slug" varchar,
	"version_post_type" "enum__posts_v_version_post_type" DEFAULT 'feature',
	"version_placement" "enum__posts_v_version_placement" DEFAULT 'grid',
	"version_author_name" varchar DEFAULT 'Editorial Desk',
	"version_read_time_minutes" numeric DEFAULT 4,
	"version_featured_on_landing" boolean DEFAULT true,
	"version_published_at" timestamp(3) with time zone,
	"version_summary" varchar,
	"version_featured_image_id" integer,
	"version_fallback_image_path" varchar,
	"version_content" jsonb,
	"version_details_section_title" varchar DEFAULT 'Structured Breakdown & Key Facts',
	"version_details_section_description" varchar,
	"version_details_table_columns_column1_label" varchar DEFAULT 'Item / Field',
	"version_details_table_columns_column2_label" varchar DEFAULT 'Value / Details',
	"version_details_table_columns_column3_label" varchar DEFAULT 'Context / Reference',
	"version_verification_checklist_evidence_verified" boolean DEFAULT true,
	"version_verification_checklist_legal_review_completed" boolean DEFAULT true,
	"version_verification_checklist_reviewer_notes" varchar,
	"version_verification_checklist_last_reviewed_at" timestamp(3) with time zone,
	"version_seo_meta_title" varchar,
	"version_seo_meta_description" varchar,
	"version_seo_focus_keyword" varchar,
	"version_seo_keywords" varchar,
	"version_seo_canonical_url" varchar,
	"version_seo_no_index" boolean DEFAULT false,
	"version_updated_at" timestamp(3) with time zone,
	"version_created_at" timestamp(3) with time zone,
	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"latest" boolean
);

CREATE TABLE "_posts_v_rels" (
	"id" serial PRIMARY KEY NOT NULL,
	"order" integer,
	"parent_id" integer NOT NULL,
	"path" varchar NOT NULL,
	"categories_id" integer,
	"evidence_documents_id" integer
);

CREATE TABLE "evidence_documents" (
	"id" serial PRIMARY KEY NOT NULL,
	"document_code" varchar NOT NULL,
	"title" varchar NOT NULL,
	"document_type" "enum_evidence_documents_document_type" DEFAULT 'public-record' NOT NULL,
	"record_date" timestamp(3) with time zone,
	"source_reference" varchar NOT NULL,
	"verification_status" "enum_evidence_documents_verification_status" DEFAULT 'pending' NOT NULL,
	"summary" varchar NOT NULL,
	"verification_notes" varchar,
	"document_file_id" integer,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "document_files" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar NOT NULL,
	"redaction_applied" boolean DEFAULT true,
	"_objectkey" varchar,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"url" varchar,
	"thumbnail_u_r_l" varchar,
	"filename" varchar,
	"mime_type" varchar,
	"filesize" numeric,
	"width" numeric,
	"height" numeric,
	"focal_x" numeric,
	"focal_y" numeric
);

CREATE TABLE "categories" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar NOT NULL,
	"slug" varchar NOT NULL,
	"description" varchar,
	"seo_meta_title" varchar,
	"seo_meta_description" varchar,
	"seo_keywords" varchar,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "media" (
	"id" serial PRIMARY KEY NOT NULL,
	"alt" varchar NOT NULL,
	"caption" varchar,
	"source_attribution" varchar,
	"license_type" "enum_media_license_type" DEFAULT 'pending' NOT NULL,
	"permission_reference" varchar,
	"_objectkey" varchar,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"url" varchar,
	"thumbnail_u_r_l" varchar,
	"filename" varchar,
	"mime_type" varchar,
	"filesize" numeric,
	"width" numeric,
	"height" numeric,
	"focal_x" numeric,
	"focal_y" numeric,
	"sizes_card_url" varchar,
	"sizes_card_width" numeric,
	"sizes_card_height" numeric,
	"sizes_card_mime_type" varchar,
	"sizes_card_filesize" numeric,
	"sizes_card_filename" varchar,
	"sizes_hero_url" varchar,
	"sizes_hero_width" numeric,
	"sizes_hero_height" numeric,
	"sizes_hero_mime_type" varchar,
	"sizes_hero_filesize" numeric,
	"sizes_hero_filename" varchar
);

CREATE TABLE "subscribers" (
	"id" serial PRIMARY KEY NOT NULL,
	"email" varchar NOT NULL,
	"consent_accepted" boolean DEFAULT true NOT NULL,
	"source" varchar DEFAULT 'landing-newsletter',
	"subscribed_at" timestamp(3) with time zone,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "inquiries" (
	"id" serial PRIMARY KEY NOT NULL,
	"inquiry_type" "enum_inquiries_inquiry_type" DEFAULT 'general' NOT NULL,
	"name" varchar NOT NULL,
	"email" varchar NOT NULL,
	"organization" varchar,
	"subject" varchar NOT NULL,
	"message" varchar NOT NULL,
	"status" "enum_inquiries_status" DEFAULT 'new' NOT NULL,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "payload_kv" (
	"id" serial PRIMARY KEY NOT NULL,
	"key" varchar NOT NULL,
	"data" jsonb NOT NULL
);

CREATE TABLE "payload_locked_documents" (
	"id" serial PRIMARY KEY NOT NULL,
	"global_slug" varchar,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "payload_locked_documents_rels" (
	"id" serial PRIMARY KEY NOT NULL,
	"order" integer,
	"parent_id" integer NOT NULL,
	"path" varchar NOT NULL,
	"users_id" integer,
	"posts_id" integer,
	"evidence_documents_id" integer,
	"document_files_id" integer,
	"categories_id" integer,
	"media_id" integer,
	"subscribers_id" integer,
	"inquiries_id" integer
);

CREATE TABLE "payload_preferences" (
	"id" serial PRIMARY KEY NOT NULL,
	"key" varchar,
	"value" jsonb,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "payload_preferences_rels" (
	"id" serial PRIMARY KEY NOT NULL,
	"order" integer,
	"parent_id" integer NOT NULL,
	"path" varchar NOT NULL,
	"users_id" integer
);

CREATE TABLE "payload_migrations" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar,
	"batch" numeric,
	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
);

CREATE TABLE "landing_page_market_expertise_section_highlights" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"label" varchar NOT NULL,
	"value" varchar NOT NULL,
	"detail" varchar
);

CREATE TABLE "landing_page_market_expertise_section_cities_and_neighborhoods" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"city" varchar NOT NULL,
	"neighborhoods" varchar NOT NULL
);

CREATE TABLE "landing_page_market_expertise_section_specialties" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"title" varchar NOT NULL,
	"description" varchar NOT NULL
);

CREATE TABLE "landing_page_faq_section_items" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"question" varchar NOT NULL,
	"answer" varchar NOT NULL
);

CREATE TABLE "landing_page" (
	"id" serial PRIMARY KEY NOT NULL,
	"hero_headline_line1" varchar DEFAULT 'Read Beyond' NOT NULL,
	"hero_headline_line2" varchar DEFAULT 'the Headlines' NOT NULL,
	"hero_hero_image_id" integer,
	"hero_mini_feature_image_id" integer,
	"hero_mini_feature_text" varchar DEFAULT 'Your daily briefing on Palm Springs architecture, verified records, and modern real estate stories.' NOT NULL,
	"hero_mini_feature_link_label" varchar DEFAULT '[ Read the Latest ]',
	"hero_mini_feature_link_href" varchar DEFAULT '/posts',
	"hero_quote_block_text" varchar DEFAULT 'Clear facts, clean design, and verified details. End of story.' NOT NULL,
	"featured_row_section_section_title" varchar DEFAULT 'Fresh Off the Press' NOT NULL,
	"featured_row_section_max_items" numeric DEFAULT 2,
	"newsletter_section_heading" varchar DEFAULT 'Join the Dispatch' NOT NULL,
	"newsletter_section_subheading" varchar DEFAULT 'Get verified briefs, local market breakdowns, and new editorial dispatches straight to your inbox.' NOT NULL,
	"newsletter_section_email_label" varchar DEFAULT 'Email *',
	"newsletter_section_checkbox_label" varchar DEFAULT 'Yes, subscribe me to your newsletter. *',
	"newsletter_section_button_label" varchar DEFAULT '[ Submit ]',
	"newsletter_section_side_image_id" integer,
	"newsletter_section_side_image_alt" varchar DEFAULT 'Editorial studio feature',
	"about_section_heading" varchar DEFAULT 'Journalism Unboxed' NOT NULL,
	"about_section_body" varchar DEFAULT 'Independent reporting and public-record documentation focused on Palm Springs real estate transparency, verified exhibits, and reader clarity.' NOT NULL,
	"about_section_cta_label" varchar DEFAULT '[ View Evidence Registry ]',
	"about_section_cta_href" varchar DEFAULT '/evidence',
	"about_section_panoramic_image_id" integer,
	"about_section_panoramic_image_alt" varchar DEFAULT 'Palm Springs architectural panorama',
	"editorial_grid_section_section_title" varchar DEFAULT 'Still Trending' NOT NULL,
	"editorial_grid_section_max_items" numeric DEFAULT 4,
	"editorial_grid_section_empty_text" varchar DEFAULT 'New editorial dispatches and market reports will appear here soon.',
	"editorial_grid_section_browse_all_label" varchar DEFAULT '[ Browse All Dispatches ]',
	"editorial_grid_section_browse_all_href" varchar DEFAULT '/posts',
	"market_expertise_section_enabled" boolean DEFAULT true,
	"market_expertise_section_eyebrow" varchar DEFAULT 'Will Cook Group · Equity Union Real Estate · CA DRE #01879277',
	"market_expertise_section_heading" varchar DEFAULT 'Greater Palm Springs Real Estate & Architectural Coverage',
	"market_expertise_section_intro" varchar DEFAULT 'Led by Associate Broker Will Cook with over 24 years of luxury brokerage experience across Palm Springs, Boston, and Miami Beach, the Will Cook Group at Equity Union Real Estate (460 S. Palm Canyon Drive, Palm Springs, CA 92262) represents discerning buyers and sellers across the Coachella Valley.',
	"market_expertise_section_areas_eyebrow" varchar DEFAULT 'Service Areas & Neighborhoods',
	"market_expertise_section_areas_heading" varchar DEFAULT 'Coachella Valley & Palm Springs Communities',
	"market_expertise_section_areas_primary_cta_label" varchar DEFAULT '[ Explore Market Guides ]',
	"market_expertise_section_areas_primary_cta_href" varchar DEFAULT '/posts',
	"market_expertise_section_areas_secondary_cta_label" varchar DEFAULT '[ Verify Public Records & DRE #01879277 ]',
	"market_expertise_section_areas_secondary_cta_href" varchar DEFAULT '/evidence',
	"market_expertise_section_specialties_eyebrow" varchar DEFAULT 'Brokerage & Property Focus',
	"market_expertise_section_specialties_heading" varchar DEFAULT 'Architectural, Luxury & Due Diligence Specialties',
	"market_expertise_section_specialties_cta_label" varchar DEFAULT '[ Contact & Inquiries ]',
	"market_expertise_section_specialties_cta_href" varchar DEFAULT '/contact',
	"faq_section_enabled" boolean DEFAULT true,
	"faq_section_eyebrow" varchar DEFAULT 'Frequently Asked Questions',
	"faq_section_heading" varchar DEFAULT 'Will Cook Group & Equity Union Real Estate FAQ',
	"faq_section_intro" varchar DEFAULT 'Direct answers to common searches regarding Will Cook Group, Equity Union Real Estate in Palm Springs, California DRE license #01879277, neighborhoods served, and property due diligence.',
	"seo_meta_title" varchar DEFAULT 'Will Cook Group — Equity Union Real Estate | Palm Springs Luxury & Mid-Century Modern | WillCookPalmSprings.com',
	"seo_meta_description" varchar DEFAULT 'Official Palm Springs hub for Will Cook Group at Equity Union Real Estate (CA DRE #01879277, 460 S. Palm Canyon Dr). Luxury estates, mid-century modern homes, Rancho Mirage, Palm Desert, Indian Wells & La Quinta market reports and verified records.',
	"seo_focus_keyword" varchar DEFAULT 'Will Cook Group Equity Union Real Estate',
	"seo_keywords" varchar DEFAULT 'Will Cook Group, Will Cook Group Equity Union Real Estate, Will Cook Palm Springs, Equity Union Real Estate Palm Springs, Will Cook Realtor, Will Cook Associate Broker, CA DRE 01879277, Palm Springs luxury real estate, Palm Springs mid-century modern homes, Coachella Valley real estate, Rancho Mirage homes for sale, Palm Desert homes, Indian Wells country club estates, La Quinta Cove real estate, Old Las Palmas, Vista Las Palmas, Twin Palms, The Movie Colony, Indian Canyons, William Krisel, Donald Wexler, Albert Frey, Alexander homes',
	"seo_og_image_id" integer,
	"updated_at" timestamp(3) with time zone,
	"created_at" timestamp(3) with time zone
);

CREATE TABLE "site_settings_seo_same_as_links" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"label" varchar NOT NULL,
	"url" varchar NOT NULL
);

CREATE TABLE "site_settings_navigation_links" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"label" varchar NOT NULL,
	"href" varchar NOT NULL
);

CREATE TABLE "site_settings_social_links" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"label" varchar NOT NULL,
	"href" varchar NOT NULL
);

CREATE TABLE "site_settings_legal_links" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"label" varchar NOT NULL,
	"href" varchar NOT NULL
);

CREATE TABLE "site_settings" (
	"id" serial PRIMARY KEY NOT NULL,
	"brand_line1" varchar DEFAULT 'Will Cook' NOT NULL,
	"brand_line2" varchar DEFAULT 'Palm Springs' NOT NULL,
	"brand_logo_id" integer,
	"footer_logo_id" integer,
	"site_name" varchar DEFAULT 'WillCookPalmSprings.com — Verified Public Records & Editorial Reports' NOT NULL,
	"tagline" varchar DEFAULT 'Verified Palm Springs real estate records, documented reports, and public due diligence.' NOT NULL,
	"theme_accent_color" varchar DEFAULT '#A800A4',
	"theme_glow_core_color" varchar DEFAULT '#9B0092',
	"theme_glow_edge_color" varchar DEFAULT '#FF2AF2',
	"theme_submit_button_color" varchar DEFAULT '#7BFF1A',
	"theme_footer_color" varchar DEFAULT '#0C0C0C',
	"preferred_domain" varchar DEFAULT 'WillCookPalmSprings.com',
	"seo_default_meta_title" varchar DEFAULT 'Will Cook Group — Equity Union Real Estate | Palm Springs Luxury & Mid-Century Modern | WillCookPalmSprings.com',
	"seo_title_template" varchar DEFAULT '%s | Will Cook Group — Equity Union Real Estate',
	"seo_default_meta_description" varchar DEFAULT 'Will Cook Group at Equity Union Real Estate in Palm Springs, CA (DRE #01879277). Verified Palm Springs real estate records, mid-century modern homes, luxury estates, Rancho Mirage, Palm Desert, Indian Wells & La Quinta market briefings.',
	"seo_keywords" varchar DEFAULT 'Will Cook Group, Will Cook Group Equity Union Real Estate, Will Cook Palm Springs, Will Cook Real Estate, Will Cook Associate Broker, Equity Union Real Estate Palm Springs, California DRE 01879277, Palm Springs real estate, Greater Palm Springs homes for sale, Palm Springs mid-century modern homes, Coachella Valley luxury real estate, Rancho Mirage real estate, Palm Desert real estate, Indian Wells real estate, La Quinta real estate, Cathedral City real estate, Old Las Palmas, Vista Las Palmas, The Movie Colony, Twin Palms, Indian Canyons, Racquet Club Estates, Andreas Hills, 460 S Palm Canyon Drive Palm Springs, REAL Trends Top 1.5%, Palm Springs Life Top Realtor, WillCookPalmSprings.com',
	"seo_canonical_base_url" varchar DEFAULT 'https://www.willcookpalmsprings.com',
	"seo_og_image_id" integer,
	"seo_google_site_verification" varchar,
	"seo_bing_site_verification" varchar,
	"seo_organization_name" varchar DEFAULT 'Will Cook Group — Equity Union Real Estate',
	"seo_brokerage_name" varchar DEFAULT 'Equity Union Real Estate',
	"seo_principal_name" varchar DEFAULT 'Will Cook',
	"seo_principal_title" varchar DEFAULT 'Associate Broker & Team Leader',
	"seo_dre_license" varchar DEFAULT 'CA DRE #01879277',
	"seo_office_street_address" varchar DEFAULT '460 S. Palm Canyon Drive',
	"seo_office_locality" varchar DEFAULT 'Palm Springs',
	"seo_office_region" varchar DEFAULT 'CA',
	"seo_office_postal_code" varchar DEFAULT '92262',
	"seo_service_areas" varchar DEFAULT 'Palm Springs, Rancho Mirage, Palm Desert, Indian Wells, La Quinta, Cathedral City, Desert Hot Springs, Indio, Coachella Valley, Riverside County',
	"seo_specialties" varchar DEFAULT 'Luxury Estates, Mid-Century Modern Homes, Desert Modernism, Gated Communities, Golf Course Properties, Condominiums, Vacation & Second Homes, Investment Properties, Public Property & DRE Record Verification',
	"posts_page_eyebrow" varchar DEFAULT 'Editorial Archive & Reports',
	"posts_page_heading" varchar DEFAULT 'All Dispatches & Reports',
	"posts_page_intro" varchar DEFAULT 'Browse every published report, public-record briefing, and verified guide. Click any story to inspect its full narrative, linked exhibits, and structured fact table.',
	"posts_page_empty_text" varchar DEFAULT 'No published dispatches matched your filter. Try clearing the search or selecting another topic.',
	"evidence_page_eyebrow" varchar DEFAULT 'Primary Source Ledger',
	"evidence_page_heading" varchar DEFAULT 'Verified Evidence & Document Registry',
	"evidence_page_intro" varchar DEFAULT 'Every exhibit listed publicly below has passed source-provenance verification. Items marked Pending Verification remain hidden until verified and properly redacted.',
	"evidence_page_empty_text" varchar DEFAULT 'Verified public exhibits will be published here as they clear editorial review.',
	"evidence_page_submission_heading" varchar DEFAULT 'Have Verified Public Records or a Clarification?',
	"evidence_page_submission_description" varchar DEFAULT 'Submit document references, official filings, or right-of-reply statements for editorial review.',
	"evidence_page_submission_cta_label" varchar DEFAULT '[ Go to Submission Form ]',
	"contact_info_eyebrow" varchar DEFAULT 'Public Contact & Verification',
	"contact_info_section_heading" varchar DEFAULT 'Contact, Submissions & Right of Reply',
	"contact_info_section_description" varchar DEFAULT 'Send story leads, verified public records, press inquiries, or official right-of-reply responses.',
	"contact_info_directory_heading" varchar DEFAULT 'Authorized Contact Directory',
	"contact_info_form_heading" varchar DEFAULT 'Send Verified Records or an Official Response',
	"contact_info_authorized_contact_name" varchar DEFAULT 'Editorial & Standards Desk',
	"contact_info_public_email" varchar DEFAULT 'Pending verified business email',
	"contact_info_public_phone" varchar DEFAULT 'Pending authorized business line',
	"contact_info_business_address" varchar DEFAULT 'Palm Springs, California',
	"contact_info_map_url" varchar,
	"contact_info_facebook_url" varchar,
	"contact_info_instagram_url" varchar DEFAULT 'https://www.instagram.com/equityunionofficial',
	"contact_info_contact_source_note" varchar DEFAULT 'Only verified, publicly available, and authorized business contact details are published.',
	"copyright_text" varchar DEFAULT '© 2026 WillCookPalmSprings.com',
	"powered_by_text" varchar DEFAULT 'Will Cook Group · Equity Union Real Estate',
	"updated_at" timestamp(3) with time zone,
	"created_at" timestamp(3) with time zone
);

ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "posts_dynamic_details_table" ADD CONSTRAINT "posts_dynamic_details_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "posts" ADD CONSTRAINT "posts_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_evidence_documents_fk" FOREIGN KEY ("evidence_documents_id") REFERENCES "public"."evidence_documents"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "_posts_v_version_dynamic_details_table" ADD CONSTRAINT "_posts_v_version_dynamic_details_table_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_featured_image_id_media_id_fk" FOREIGN KEY ("version_featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_evidence_documents_fk" FOREIGN KEY ("evidence_documents_id") REFERENCES "public"."evidence_documents"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "evidence_documents" ADD CONSTRAINT "evidence_documents_document_file_id_document_files_id_fk" FOREIGN KEY ("document_file_id") REFERENCES "public"."document_files"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_evidence_documents_fk" FOREIGN KEY ("evidence_documents_id") REFERENCES "public"."evidence_documents"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_document_files_fk" FOREIGN KEY ("document_files_id") REFERENCES "public"."document_files"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_subscribers_fk" FOREIGN KEY ("subscribers_id") REFERENCES "public"."subscribers"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_inquiries_fk" FOREIGN KEY ("inquiries_id") REFERENCES "public"."inquiries"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "landing_page_market_expertise_section_highlights" ADD CONSTRAINT "landing_page_market_expertise_section_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."landing_page"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "landing_page_market_expertise_section_cities_and_neighborhoods" ADD CONSTRAINT "landing_page_market_expertise_section_cities_and_ne_9438edca_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."landing_page"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "landing_page_market_expertise_section_specialties" ADD CONSTRAINT "landing_page_market_expertise_section_specialties_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."landing_page"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "landing_page_faq_section_items" ADD CONSTRAINT "landing_page_faq_section_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."landing_page"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "landing_page" ADD CONSTRAINT "landing_page_hero_hero_image_id_media_id_fk" FOREIGN KEY ("hero_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "landing_page" ADD CONSTRAINT "landing_page_hero_mini_feature_image_id_media_id_fk" FOREIGN KEY ("hero_mini_feature_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "landing_page" ADD CONSTRAINT "landing_page_newsletter_section_side_image_id_media_id_fk" FOREIGN KEY ("newsletter_section_side_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "landing_page" ADD CONSTRAINT "landing_page_about_section_panoramic_image_id_media_id_fk" FOREIGN KEY ("about_section_panoramic_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "landing_page" ADD CONSTRAINT "landing_page_seo_og_image_id_media_id_fk" FOREIGN KEY ("seo_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "site_settings_seo_same_as_links" ADD CONSTRAINT "site_settings_seo_same_as_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "site_settings_navigation_links" ADD CONSTRAINT "site_settings_navigation_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "site_settings_social_links" ADD CONSTRAINT "site_settings_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "site_settings_legal_links" ADD CONSTRAINT "site_settings_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_brand_logo_id_media_id_fk" FOREIGN KEY ("brand_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_footer_logo_id_media_id_fk" FOREIGN KEY ("footer_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_seo_og_image_id_media_id_fk" FOREIGN KEY ("seo_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
CREATE INDEX "posts_dynamic_details_table_order_idx" ON "posts_dynamic_details_table" USING btree ("_order");
CREATE INDEX "posts_dynamic_details_table_parent_id_idx" ON "posts_dynamic_details_table" USING btree ("_parent_id");
CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
CREATE INDEX "posts_featured_image_idx" ON "posts" USING btree ("featured_image_id");
CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
CREATE INDEX "posts_rels_categories_id_idx" ON "posts_rels" USING btree ("categories_id");
CREATE INDEX "posts_rels_evidence_documents_id_idx" ON "posts_rels" USING btree ("evidence_documents_id");
CREATE INDEX "_posts_v_version_dynamic_details_table_order_idx" ON "_posts_v_version_dynamic_details_table" USING btree ("_order");
CREATE INDEX "_posts_v_version_dynamic_details_table_parent_id_idx" ON "_posts_v_version_dynamic_details_table" USING btree ("_parent_id");
CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
CREATE INDEX "_posts_v_version_version_featured_image_idx" ON "_posts_v" USING btree ("version_featured_image_id");
CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
CREATE INDEX "_posts_v_rels_categories_id_idx" ON "_posts_v_rels" USING btree ("categories_id");
CREATE INDEX "_posts_v_rels_evidence_documents_id_idx" ON "_posts_v_rels" USING btree ("evidence_documents_id");
CREATE UNIQUE INDEX "evidence_documents_document_code_idx" ON "evidence_documents" USING btree ("document_code");
CREATE INDEX "evidence_documents_document_file_idx" ON "evidence_documents" USING btree ("document_file_id");
CREATE INDEX "evidence_documents_updated_at_idx" ON "evidence_documents" USING btree ("updated_at");
CREATE INDEX "evidence_documents_created_at_idx" ON "evidence_documents" USING btree ("created_at");
CREATE INDEX "document_files_updated_at_idx" ON "document_files" USING btree ("updated_at");
CREATE INDEX "document_files_created_at_idx" ON "document_files" USING btree ("created_at");
CREATE UNIQUE INDEX "document_files_filename_idx" ON "document_files" USING btree ("filename");
CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
CREATE INDEX "media_sizes_hero_sizes_hero_filename_idx" ON "media" USING btree ("sizes_hero_filename");
CREATE UNIQUE INDEX "subscribers_email_idx" ON "subscribers" USING btree ("email");
CREATE INDEX "subscribers_updated_at_idx" ON "subscribers" USING btree ("updated_at");
CREATE INDEX "subscribers_created_at_idx" ON "subscribers" USING btree ("created_at");
CREATE INDEX "inquiries_updated_at_idx" ON "inquiries" USING btree ("updated_at");
CREATE INDEX "inquiries_created_at_idx" ON "inquiries" USING btree ("created_at");
CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
CREATE INDEX "payload_locked_documents_rels_evidence_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("evidence_documents_id");
CREATE INDEX "payload_locked_documents_rels_document_files_id_idx" ON "payload_locked_documents_rels" USING btree ("document_files_id");
CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
CREATE INDEX "payload_locked_documents_rels_subscribers_id_idx" ON "payload_locked_documents_rels" USING btree ("subscribers_id");
CREATE INDEX "payload_locked_documents_rels_inquiries_id_idx" ON "payload_locked_documents_rels" USING btree ("inquiries_id");
CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
CREATE INDEX "landing_page_market_expertise_section_highlights_order_idx" ON "landing_page_market_expertise_section_highlights" USING btree ("_order");
CREATE INDEX "landing_page_market_expertise_section_highlights_parent_id_idx" ON "landing_page_market_expertise_section_highlights" USING btree ("_parent_id");
CREATE INDEX "landing_page_market_expertise_section_cities_and_n_eb94de94_idx" ON "landing_page_market_expertise_section_cities_and_neighborhoods" USING btree ("_order");
CREATE INDEX "landing_page_market_expertise_section_cities_and_n_78786544_idx" ON "landing_page_market_expertise_section_cities_and_neighborhoods" USING btree ("_parent_id");
CREATE INDEX "landing_page_market_expertise_section_specialties_order_idx" ON "landing_page_market_expertise_section_specialties" USING btree ("_order");
CREATE INDEX "landing_page_market_expertise_section_specialties_parent_id_idx" ON "landing_page_market_expertise_section_specialties" USING btree ("_parent_id");
CREATE INDEX "landing_page_faq_section_items_order_idx" ON "landing_page_faq_section_items" USING btree ("_order");
CREATE INDEX "landing_page_faq_section_items_parent_id_idx" ON "landing_page_faq_section_items" USING btree ("_parent_id");
CREATE INDEX "landing_page_hero_hero_hero_image_idx" ON "landing_page" USING btree ("hero_hero_image_id");
CREATE INDEX "landing_page_hero_hero_mini_feature_image_idx" ON "landing_page" USING btree ("hero_mini_feature_image_id");
CREATE INDEX "landing_page_newsletter_section_newsletter_section_side__idx" ON "landing_page" USING btree ("newsletter_section_side_image_id");
CREATE INDEX "landing_page_about_section_about_section_panoramic_image_idx" ON "landing_page" USING btree ("about_section_panoramic_image_id");
CREATE INDEX "landing_page_seo_seo_og_image_idx" ON "landing_page" USING btree ("seo_og_image_id");
CREATE INDEX "site_settings_seo_same_as_links_order_idx" ON "site_settings_seo_same_as_links" USING btree ("_order");
CREATE INDEX "site_settings_seo_same_as_links_parent_id_idx" ON "site_settings_seo_same_as_links" USING btree ("_parent_id");
CREATE INDEX "site_settings_navigation_links_order_idx" ON "site_settings_navigation_links" USING btree ("_order");
CREATE INDEX "site_settings_navigation_links_parent_id_idx" ON "site_settings_navigation_links" USING btree ("_parent_id");
CREATE INDEX "site_settings_social_links_order_idx" ON "site_settings_social_links" USING btree ("_order");
CREATE INDEX "site_settings_social_links_parent_id_idx" ON "site_settings_social_links" USING btree ("_parent_id");
CREATE INDEX "site_settings_legal_links_order_idx" ON "site_settings_legal_links" USING btree ("_order");
CREATE INDEX "site_settings_legal_links_parent_id_idx" ON "site_settings_legal_links" USING btree ("_parent_id");
CREATE INDEX "site_settings_brand_logo_idx" ON "site_settings" USING btree ("brand_logo_id");
CREATE INDEX "site_settings_footer_logo_idx" ON "site_settings" USING btree ("footer_logo_id");
CREATE INDEX "site_settings_seo_seo_og_image_idx" ON "site_settings" USING btree ("seo_og_image_id");
`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
DROP TABLE "users_sessions" CASCADE;
DROP TABLE "users" CASCADE;
DROP TABLE "posts_dynamic_details_table" CASCADE;
DROP TABLE "posts" CASCADE;
DROP TABLE "posts_rels" CASCADE;
DROP TABLE "_posts_v_version_dynamic_details_table" CASCADE;
DROP TABLE "_posts_v" CASCADE;
DROP TABLE "_posts_v_rels" CASCADE;
DROP TABLE "evidence_documents" CASCADE;
DROP TABLE "document_files" CASCADE;
DROP TABLE "categories" CASCADE;
DROP TABLE "media" CASCADE;
DROP TABLE "subscribers" CASCADE;
DROP TABLE "inquiries" CASCADE;
DROP TABLE "payload_kv" CASCADE;
DROP TABLE "payload_locked_documents" CASCADE;
DROP TABLE "payload_locked_documents_rels" CASCADE;
DROP TABLE "payload_preferences" CASCADE;
DROP TABLE "payload_preferences_rels" CASCADE;
DROP TABLE "payload_migrations" CASCADE;
DROP TABLE "landing_page_market_expertise_section_highlights" CASCADE;
DROP TABLE "landing_page_market_expertise_section_cities_and_neighborhoods" CASCADE;
DROP TABLE "landing_page_market_expertise_section_specialties" CASCADE;
DROP TABLE "landing_page_faq_section_items" CASCADE;
DROP TABLE "landing_page" CASCADE;
DROP TABLE "site_settings_seo_same_as_links" CASCADE;
DROP TABLE "site_settings_navigation_links" CASCADE;
DROP TABLE "site_settings_social_links" CASCADE;
DROP TABLE "site_settings_legal_links" CASCADE;
DROP TABLE "site_settings" CASCADE;
DROP TYPE "public"."enum_users_role";
DROP TYPE "public"."enum_posts_post_type";
DROP TYPE "public"."enum_posts_placement";
DROP TYPE "public"."enum_posts_status";
DROP TYPE "public"."enum__posts_v_version_post_type";
DROP TYPE "public"."enum__posts_v_version_placement";
DROP TYPE "public"."enum__posts_v_version_status";
DROP TYPE "public"."enum_evidence_documents_document_type";
DROP TYPE "public"."enum_evidence_documents_verification_status";
DROP TYPE "public"."enum_media_license_type";
DROP TYPE "public"."enum_inquiries_inquiry_type";
DROP TYPE "public"."enum_inquiries_status";
`)
}
