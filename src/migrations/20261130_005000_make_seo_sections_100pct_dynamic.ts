import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(
    sql`ALTER TABLE \`site_settings\` ADD COLUMN \`brand_logo_id\` integer REFERENCES \`media\`(\`id\`) ON DELETE set null;`,
  )
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`site_settings_brand_logo_idx\` ON \`site_settings\` (\`brand_logo_id\`);`,
  )
  await db.run(
    sql`ALTER TABLE \`site_settings\` ADD COLUMN \`footer_logo_id\` integer REFERENCES \`media\`(\`id\`) ON DELETE set null;`,
  )
  await db.run(
    sql`CREATE INDEX IF NOT EXISTS \`site_settings_footer_logo_idx\` ON \`site_settings\` (\`footer_logo_id\`);`,
  )

  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`editorial_grid_section_browse_all_label\` text DEFAULT '[ Browse All Dispatches ]';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`editorial_grid_section_browse_all_href\` text DEFAULT '/posts';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`market_expertise_section_enabled\` integer DEFAULT true;`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`market_expertise_section_areas_eyebrow\` text DEFAULT 'Service Areas & Neighborhoods';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`market_expertise_section_areas_heading\` text DEFAULT 'Coachella Valley & Palm Springs Communities';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`market_expertise_section_areas_primary_cta_label\` text DEFAULT '[ Explore Market Guides ]';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`market_expertise_section_areas_primary_cta_href\` text DEFAULT '/posts';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`market_expertise_section_areas_secondary_cta_label\` text DEFAULT '[ Verify Public Records & DRE #01879277 ]';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`market_expertise_section_areas_secondary_cta_href\` text DEFAULT '/evidence';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`market_expertise_section_specialties_eyebrow\` text DEFAULT 'Brokerage & Property Focus';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`market_expertise_section_specialties_heading\` text DEFAULT 'Architectural, Luxury & Due Diligence Specialties';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`market_expertise_section_specialties_cta_label\` text DEFAULT '[ Contact & Inquiries ]';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`market_expertise_section_specialties_cta_href\` text DEFAULT '/contact';`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` ADD COLUMN \`faq_section_enabled\` integer DEFAULT true;`,
  )
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`landing_page\` DROP COLUMN \`faq_section_enabled\`;`)
  await db.run(
    sql`ALTER TABLE \`landing_page\` DROP COLUMN \`market_expertise_section_specialties_cta_href\`;`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` DROP COLUMN \`market_expertise_section_specialties_cta_label\`;`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` DROP COLUMN \`market_expertise_section_specialties_heading\`;`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` DROP COLUMN \`market_expertise_section_specialties_eyebrow\`;`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` DROP COLUMN \`market_expertise_section_areas_secondary_cta_href\`;`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` DROP COLUMN \`market_expertise_section_areas_secondary_cta_label\`;`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` DROP COLUMN \`market_expertise_section_areas_primary_cta_href\`;`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` DROP COLUMN \`market_expertise_section_areas_primary_cta_label\`;`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` DROP COLUMN \`market_expertise_section_areas_heading\`;`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` DROP COLUMN \`market_expertise_section_areas_eyebrow\`;`,
  )
  await db.run(sql`ALTER TABLE \`landing_page\` DROP COLUMN \`market_expertise_section_enabled\`;`)
  await db.run(
    sql`ALTER TABLE \`landing_page\` DROP COLUMN \`editorial_grid_section_browse_all_href\`;`,
  )
  await db.run(
    sql`ALTER TABLE \`landing_page\` DROP COLUMN \`editorial_grid_section_browse_all_label\`;`,
  )

  await db.run(sql`DROP INDEX IF EXISTS \`site_settings_footer_logo_idx\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`footer_logo_id\`;`)
  await db.run(sql`DROP INDEX IF EXISTS \`site_settings_brand_logo_idx\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`brand_logo_id\`;`)
}
