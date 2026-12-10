import * as migration_20261125_184241_init_schema from './20261125_184241_init_schema';
import * as migration_20261129_231500_simplify_dynamic_pages from './20261129_231500_simplify_dynamic_pages';
import * as migration_20261130_003000_add_comprehensive_seo from './20261130_003000_add_comprehensive_seo';
import * as migration_20261130_005000_make_seo_sections_100pct_dynamic from './20261130_005000_make_seo_sections_100pct_dynamic';

export const migrations = [
  {
    up: migration_20261125_184241_init_schema.up,
    down: migration_20261125_184241_init_schema.down,
    name: '20261125_184241_init_schema'
  },
  {
    up: migration_20261129_231500_simplify_dynamic_pages.up,
    down: migration_20261129_231500_simplify_dynamic_pages.down,
    name: '20261129_231500_simplify_dynamic_pages'
  },
  {
    up: migration_20261130_003000_add_comprehensive_seo.up,
    down: migration_20261130_003000_add_comprehensive_seo.down,
    name: '20261130_003000_add_comprehensive_seo'
  },
  {
    up: migration_20261130_005000_make_seo_sections_100pct_dynamic.up,
    down: migration_20261130_005000_make_seo_sections_100pct_dynamic.down,
    name: '20261130_005000_make_seo_sections_100pct_dynamic'
  },
];
