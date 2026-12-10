import * as migration_20261210_000000_init_postgres from './20261210_000000_init_postgres'

export const pgMigrations = [
  {
    up: migration_20261210_000000_init_postgres.up,
    down: migration_20261210_000000_init_postgres.down,
    name: '20261210_000000_init_postgres',
  },
]
