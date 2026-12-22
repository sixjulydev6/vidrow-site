import * as migration_20261222_091408_initial from './20261222_091408_initial.ts';

export const migrations = [
  {
    up: migration_20261222_091408_initial.up,
    down: migration_20261222_091408_initial.down,
    name: '20261222_091408_initial'
  },
];
