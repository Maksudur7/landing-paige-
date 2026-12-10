import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`posts\` ADD COLUMN \`seo_meta_title\` text;`)
  await db.run(sql`ALTER TABLE \`posts\` ADD COLUMN \`seo_meta_description\` text;`)
  await db.run(sql`ALTER TABLE \`posts\` ADD COLUMN \`seo_focus_keyword\` text;`)
  await db.run(sql`ALTER TABLE \`posts\` ADD COLUMN \`seo_keywords\` text;`)
  await db.run(sql`ALTER TABLE \`posts\` ADD COLUMN \`seo_canonical_url\` text;`)
  await db.run(sql`ALTER TABLE \`posts\` ADD COLUMN \`seo_no_index\` integer DEFAULT false;`)

  await db.run(sql`ALTER TABLE \`_posts_v\` ADD COLUMN \`version_seo_meta_title\` text;`)
  await db.run(sql`ALTER TABLE \`_posts_v\` ADD COLUMN \`version_seo_meta_description\` text;`)
  await db.run(sql`ALTER TABLE \`_posts_v\` ADD COLUMN \`version_seo_focus_keyword\` text;`)
  await db.run(sql`ALTER TABLE \`_posts_v\` ADD COLUMN \`version_seo_keywords\` text;`)
  await db.run(sql`ALTER TABLE \`_posts_v\` ADD COLUMN \`version_seo_canonical_url\` text;`)
  await db.run(sql`ALTER TABLE \`_posts_v\` ADD COLUMN \`version_seo_no_index\` integer DEFAULT false;`)

  await db.run(sql`ALTER TABLE \`categories\` ADD COLUMN \`seo_meta_title\` text;`)
  await db.run(sql`ALTER TABLE \`categories\` ADD COLUMN \`seo_meta_description\` text;`)
  await db.run(sql`ALTER TABLE \`categories\` ADD COLUMN \`seo_keywords\` text;`)

  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`market_expertise_section_eyebrow\` text DEFAULT 'Will Cook Group · Equity Union Real Estate · CA DRE #01879277';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`market_expertise_section_heading\` text DEFAULT 'Greater Palm Springs Real Estate & Architectural Coverage';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`market_expertise_section_intro\` text DEFAULT 'Led by Associate Broker Will Cook with over 24 years of luxury brokerage experience across Palm Springs, Boston, and Miami Beach, the Will Cook Group at Equity Union Real Estate (460 S. Palm Canyon Drive, Palm Springs, CA 92262) represents discerning buyers and sellers across the Coachella Valley.';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`faq_section_eyebrow\` text DEFAULT 'Frequently Asked Questions';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`faq_section_heading\` text DEFAULT 'Will Cook Group & Equity Union Real Estate FAQ';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`faq_section_intro\` text DEFAULT 'Direct answers to common searches regarding Will Cook Group, Equity Union Real Estate in Palm Springs, California DRE license #01879277, neighborhoods served, and property due diligence.';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`seo_meta_title\` text DEFAULT 'Will Cook Group — Equity Union Real Estate | Palm Springs Luxury & Mid-Century Modern | WillCookPalmSprings.com';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`seo_meta_description\` text DEFAULT 'Official Palm Springs hub for Will Cook Group at Equity Union Real Estate (CA DRE #01879277, 460 S. Palm Canyon Dr). Luxury estates, mid-century modern homes, Rancho Mirage, Palm Desert, Indian Wells & La Quinta market reports and verified records.';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`seo_focus_keyword\` text DEFAULT 'Will Cook Group Equity Union Real Estate';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`seo_keywords\` text DEFAULT 'Will Cook Group, Will Cook Group Equity Union Real Estate, Will Cook Palm Springs, Equity Union Real Estate Palm Springs, Will Cook Realtor, Will Cook Associate Broker, CA DRE 01879277, Palm Springs luxury real estate, Palm Springs mid-century modern homes, Coachella Valley real estate, Rancho Mirage homes for sale, Palm Desert homes, Indian Wells country club estates, La Quinta Cove real estate, Old Las Palmas, Vista Las Palmas, Twin Palms, The Movie Colony, Indian Canyons, William Krisel, Donald Wexler, Albert Frey, Alexander homes';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`seo_og_image_id\` integer REFERENCES \`media\`(\`id\`) ON DELETE set null;`,
  )
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`landing_page_seo_seo_og_image_idx\` ON \`landing_page\` (\`seo_og_image_id\`);`,
  )

  await db.run(sql`CREATE TABLE IF NOT EXISTS \`landing_page_market_expertise_section_highlights\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`value\` text NOT NULL,
  	\`detail\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`landing_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );`)
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`landing_page_market_expertise_section_highlights_order_idx\` ON \`landing_page_market_expertise_section_highlights\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`landing_page_market_expertise_section_highlights_parent_id_idx\` ON \`landing_page_market_expertise_section_highlights\` (\`_parent_id\`);`,
  )

  await db.run(sql`CREATE TABLE IF NOT EXISTS \`landing_page_market_expertise_section_cities_and_neighborhoods\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`city\` text NOT NULL,
  	\`neighborhoods\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`landing_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );`)
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`landing_page_market_expertise_section_cities_and_neighborhoods_order_idx\` ON \`landing_page_market_expertise_section_cities_and_neighborhoods\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`landing_page_market_expertise_section_cities_and_neighborhoods_parent_id_idx\` ON \`landing_page_market_expertise_section_cities_and_neighborhoods\` (\`_parent_id\`);`,
  )

  await db.run(sql`CREATE TABLE IF NOT EXISTS \`landing_page_market_expertise_section_specialties\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text NOT NULL,
  	\`description\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`landing_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );`)
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`landing_page_market_expertise_section_specialties_order_idx\` ON \`landing_page_market_expertise_section_specialties\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`landing_page_market_expertise_section_specialties_parent_id_idx\` ON \`landing_page_market_expertise_section_specialties\` (\`_parent_id\`);`,
  )

  await db.run(sql`CREATE TABLE IF NOT EXISTS \`landing_page_faq_section_items\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`question\` text NOT NULL,
  	\`answer\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`landing_page\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );`)
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`landing_page_faq_section_items_order_idx\` ON \`landing_page_faq_section_items\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`landing_page_faq_section_items_parent_id_idx\` ON \`landing_page_faq_section_items\` (\`_parent_id\`);`,
  )

  await db.run(
    sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_default_meta_title\` text DEFAULT 'Will Cook Group — Equity Union Real Estate | Palm Springs Luxury & Mid-Century Modern | WillCookPalmSprings.com';`,
  )
  await db.run(
    sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_title_template\` text DEFAULT '%s | Will Cook Group — Equity Union Real Estate';`,
  )
  await db.run(
    sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_default_meta_description\` text DEFAULT 'Will Cook Group at Equity Union Real Estate in Palm Springs, CA (DRE #01879277). Verified Palm Springs real estate records, mid-century modern homes, luxury estates, Rancho Mirage, Palm Desert, Indian Wells & La Quinta market briefings.';`,
  )
  await db.run(
    sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_keywords\` text DEFAULT 'Will Cook Group, Will Cook Group Equity Union Real Estate, Will Cook Palm Springs, Will Cook Real Estate, Will Cook Associate Broker, Equity Union Real Estate Palm Springs, California DRE 01879277, Palm Springs real estate, Greater Palm Springs homes for sale, Palm Springs mid-century modern homes, Coachella Valley luxury real estate, Rancho Mirage real estate, Palm Desert real estate, Indian Wells real estate, La Quinta real estate, Cathedral City real estate, Old Las Palmas, Vista Las Palmas, The Movie Colony, Twin Palms, Indian Canyons, Racquet Club Estates, Andreas Hills, 460 S Palm Canyon Drive Palm Springs, REAL Trends Top 1.5%, Palm Springs Life Top Realtor, WillCookPalmSprings.com';`,
  )
  await db.run(
    sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_canonical_base_url\` text DEFAULT 'https://www.willcookpalmsprings.com';`,
  )
  await db.run(
    sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_og_image_id\` integer REFERENCES \`media\`(\`id\`) ON DELETE set null;`,
  )
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`site_settings_seo_seo_og_image_idx\` ON \`site_settings\` (\`seo_og_image_id\`);`,
  )
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_google_site_verification\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_bing_site_verification\` text;`)
  await db.run(
    sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_organization_name\` text DEFAULT 'Will Cook Group — Equity Union Real Estate';`,
  )
  await db.run(
    sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_brokerage_name\` text DEFAULT 'Equity Union Real Estate';`,
  )
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_principal_name\` text DEFAULT 'Will Cook';`)
  await db.run(
    sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_principal_title\` text DEFAULT 'Associate Broker & Team Leader';`,
  )
  await db.run(
    sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_dre_license\` text DEFAULT 'CA DRE #01879277';`,
  )
  await db.run(
    sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_office_street_address\` text DEFAULT '460 S. Palm Canyon Drive';`,
  )
  await db.run(
    sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_office_locality\` text DEFAULT 'Palm Springs';`,
  )
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_office_region\` text DEFAULT 'CA';`)
  await db.run(
    sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_office_postal_code\` text DEFAULT '92262';`,
  )
  await db.run(
    sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_service_areas\` text DEFAULT 'Palm Springs, Rancho Mirage, Palm Desert, Indian Wells, La Quinta, Cathedral City, Desert Hot Springs, Indio, Coachella Valley, Riverside County';`,
  )
  await db.run(
    sql`ALTER TABLE \`site_settings\` ADD COLUMN \`seo_specialties\` text DEFAULT 'Luxury Estates, Mid-Century Modern Homes, Desert Modernism, Gated Communities, Golf Course Properties, Condominiums, Vacation & Second Homes, Investment Properties, Public Property & DRE Record Verification';`,
  )

  await db.run(sql`CREATE TABLE IF NOT EXISTS \`site_settings_seo_same_as_links\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`url\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );`)
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`site_settings_seo_same_as_links_order_idx\` ON \`site_settings_seo_same_as_links\` (\`_order\`);`,
  )
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`site_settings_seo_same_as_links_parent_id_idx\` ON \`site_settings_seo_same_as_links\` (\`_parent_id\`);`,
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE IF EXISTS \`site_settings_seo_same_as_links\`;`)
  await db.run(sql`DROP INDEX IF EXISTS \`site_settings_seo_seo_og_image_idx\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_specialties\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_service_areas\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_office_postal_code\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_office_region\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_office_locality\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_office_street_address\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_dre_license\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_principal_title\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_principal_name\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_brokerage_name\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_organization_name\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_bing_site_verification\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_google_site_verification\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_og_image_id\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_canonical_base_url\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_keywords\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_default_meta_description\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_title_template\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`seo_default_meta_title\`;`)

  await db.run(sql`DROP TABLE IF EXISTS \`landing_page_faq_section_items\`;`)
  await db.run(sql`DROP TABLE IF EXISTS \`landing_page_market_expertise_section_specialties\`;`)
  await db.run(
    sql`DROP TABLE IF EXISTS \`landing_page_market_expertise_section_cities_and_neighborhoods\`;`,
  )
  await db.run(sql`DROP TABLE IF EXISTS \`landing_page_market_expertise_section_highlights\`;`)
  await db.run(sql`DROP INDEX IF EXISTS \`landing_page_seo_seo_og_image_idx\`;`)
  await db.run(sql`ALTER TABLE \`landing_page\` DROP COLUMN \`seo_og_image_id\`;`)
  await db.run(sql`ALTER TABLE \`landing_page\` DROP COLUMN \`seo_keywords\`;`)
  await db.run(sql`ALTER TABLE \`landing_page\` DROP COLUMN \`seo_focus_keyword\`;`)
  await db.run(sql`ALTER TABLE \`landing_page\` DROP COLUMN \`seo_meta_description\`;`)
  await db.run(sql`ALTER TABLE \`landing_page\` DROP COLUMN \`seo_meta_title\`;`)
  await db.run(sql`ALTER TABLE \`landing_page\` DROP COLUMN \`faq_section_intro\`;`)
  await db.run(sql`ALTER TABLE \`landing_page\` DROP COLUMN \`faq_section_heading\`;`)
  await db.run(sql`ALTER TABLE \`landing_page\` DROP COLUMN \`faq_section_eyebrow\`;`)
  await db.run(sql`ALTER TABLE \`landing_page\` DROP COLUMN \`market_expertise_section_intro\`;`)
  await db.run(sql`ALTER TABLE \`landing_page\` DROP COLUMN \`market_expertise_section_heading\`;`)
  await db.run(sql`ALTER TABLE \`landing_page\` DROP COLUMN \`market_expertise_section_eyebrow\`;`)

  await db.run(sql`ALTER TABLE \`categories\` DROP COLUMN \`seo_keywords\`;`)
  await db.run(sql`ALTER TABLE \`categories\` DROP COLUMN \`seo_meta_description\`;`)
  await db.run(sql`ALTER TABLE \`categories\` DROP COLUMN \`seo_meta_title\`;`)

  await db.run(sql`ALTER TABLE \`_posts_v\` DROP COLUMN \`version_seo_no_index\`;`)
  await db.run(sql`ALTER TABLE \`_posts_v\` DROP COLUMN \`version_seo_canonical_url\`;`)
  await db.run(sql`ALTER TABLE \`_posts_v\` DROP COLUMN \`version_seo_keywords\`;`)
  await db.run(sql`ALTER TABLE \`_posts_v\` DROP COLUMN \`version_seo_focus_keyword\`;`)
  await db.run(sql`ALTER TABLE \`_posts_v\` DROP COLUMN \`version_seo_meta_description\`;`)
  await db.run(sql`ALTER TABLE \`_posts_v\` DROP COLUMN \`version_seo_meta_title\`;`)

  await db.run(sql`ALTER TABLE \`posts\` DROP COLUMN \`seo_no_index\`;`)
  await db.run(sql`ALTER TABLE \`posts\` DROP COLUMN \`seo_canonical_url\`;`)
  await db.run(sql`ALTER TABLE \`posts\` DROP COLUMN \`seo_keywords\`;`)
  await db.run(sql`ALTER TABLE \`posts\` DROP COLUMN \`seo_focus_keyword\`;`)
  await db.run(sql`ALTER TABLE \`posts\` DROP COLUMN \`seo_meta_description\`;`)
  await db.run(sql`ALTER TABLE \`posts\` DROP COLUMN \`seo_meta_title\`;`)
}
