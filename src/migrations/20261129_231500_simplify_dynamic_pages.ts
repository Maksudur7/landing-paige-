import { MigrateDownArgs, MigrateUpArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`landing_page\` ADD COLUMN \`newsletter_section_side_image_alt\` text DEFAULT 'Editorial studio feature';`)
  await db.run(sql`ALTER TABLE \`landing_page\` ADD COLUMN \`about_section_panoramic_image_alt\` text DEFAULT 'Palm Springs architectural panorama';`)
  await db.run(sql`ALTER TABLE \`landing_page\` ADD COLUMN \`editorial_grid_section_empty_text\` text DEFAULT 'No published articles yet. Add posts in Payload CMS Admin to populate this grid.';`)

  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`posts_page_eyebrow\` text DEFAULT 'Editorial Archive & Reports';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`posts_page_heading\` text DEFAULT 'All Dispatches & Reports';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`posts_page_intro\` text DEFAULT 'Browse every published report, public-record briefing, and verified guide. Click any story to inspect its full narrative, linked exhibits, and structured fact table.';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`posts_page_empty_text\` text DEFAULT 'No published dispatches matched your filter. Try clearing the search or publish posts in Payload CMS Admin.';`)

  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`evidence_page_eyebrow\` text DEFAULT 'Primary Source Ledger';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`evidence_page_heading\` text DEFAULT 'Verified Evidence & Document Registry';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`evidence_page_intro\` text DEFAULT 'Every exhibit listed publicly below has passed source-provenance verification in Payload CMS. Items marked Pending Verification remain hidden until verified and properly redacted.';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`evidence_page_empty_text\` text DEFAULT 'No public exhibits are currently published. Upload and mark verified records in Payload CMS Admin.';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`evidence_page_submission_heading\` text DEFAULT 'Have Verified Public Records or a Clarification?';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`evidence_page_submission_description\` text DEFAULT 'Submit document references, official filings, or right-of-reply statements for editorial review.';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`evidence_page_submission_cta_label\` text DEFAULT '[ Go to Submission Form ]';`)

  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`contact_info_eyebrow\` text DEFAULT 'Public Contact & Verification';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`contact_info_directory_heading\` text DEFAULT 'Authorized Contact Directory';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`contact_info_form_heading\` text DEFAULT 'Send Verified Records or an Official Response';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`contact_info_map_url\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`contact_info_facebook_url\` text;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`contact_info_instagram_url\` text DEFAULT 'https://www.instagram.com/equityunionofficial';`)

  await db.run(sql`DROP TABLE IF EXISTS \`site_settings_about_page_highlights_table\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`about_page_eyebrow\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`about_page_heading\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`about_page_intro\`;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`about_page_eyebrow\` text DEFAULT 'About This Publication';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`about_page_heading\` text DEFAULT 'Editorial Standards, Design & Verification';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD COLUMN \`about_page_intro\` text DEFAULT 'Built on Payload CMS and Next.js.';`)

  await db.run(sql`CREATE TABLE IF NOT EXISTS \`site_settings_about_page_highlights_table\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`label\` text NOT NULL,
  	\`value\` text NOT NULL,
  	\`notes\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`site_settings\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );`)

  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`contact_info_instagram_url\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`contact_info_facebook_url\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`contact_info_map_url\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`contact_info_form_heading\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`contact_info_directory_heading\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`contact_info_eyebrow\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`evidence_page_submission_cta_label\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`evidence_page_submission_description\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`evidence_page_submission_heading\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`evidence_page_empty_text\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`evidence_page_intro\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`evidence_page_heading\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`evidence_page_eyebrow\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`posts_page_empty_text\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`posts_page_intro\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`posts_page_heading\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`posts_page_eyebrow\`;`)
  await db.run(sql`ALTER TABLE \`landing_page\` DROP COLUMN \`editorial_grid_section_empty_text\`;`)
  await db.run(sql`ALTER TABLE \`landing_page\` DROP COLUMN \`about_section_panoramic_image_alt\`;`)
  await db.run(sql`ALTER TABLE \`landing_page\` DROP COLUMN \`newsletter_section_side_image_alt\`;`)
}
