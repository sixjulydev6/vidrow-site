import * as migration_20261222_091408_initial from './20261222_091408_initial.ts';
import * as migration_20261223_072659_cms_pages from './20261223_072659_cms_pages.ts';
import * as migration_20261223_084312_media_storage from './20261223_084312_media_storage.ts';
import * as migration_20261223_112150_deep_dives from './20261223_112150_deep_dives.ts';

export const migrations = [
  {
    up: migration_20261222_091408_initial.up,
    down: migration_20261222_091408_initial.down,
    name: '20261222_091408_initial',
  },
  {
    up: migration_20261223_072659_cms_pages.up,
    down: migration_20261223_072659_cms_pages.down,
    name: '20261223_072659_cms_pages',
  },
  {
    up: migration_20261223_084312_media_storage.up,
    down: migration_20261223_084312_media_storage.down,
    name: '20261223_084312_media_storage',
  },
  {
    up: migration_20261223_112150_deep_dives.up,
    down: migration_20261223_112150_deep_dives.down,
    name: '20261223_112150_deep_dives'
  },
];
