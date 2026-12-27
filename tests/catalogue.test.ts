import { expect, it } from 'vitest';
import { PRODUCTS } from '../constants';

it('lists the catalogue apps with their reviewed release stages', () => {
  const apps = PRODUCTS.filter(app => app.status !== 'coming-soon');
  expect(Object.fromEntries(apps.map(app => [app.id, app.status]))).toEqual({
    'penko-adventure': 'alpha', 'penko-writer': 'beta', 'penko-tune': 'beta',
    'penko-calc': 'beta', 'penko-show': 'beta', 'penko-thought': 'beta',
    'penko-paint': 'beta', 'penko-pdf': 'beta', 'penko-forms': 'beta',
    'penko-junior': 'beta', 'penko-typing': 'rc', 'penko-reader': 'beta', 'penko-soroban': 'rc',
  });
  for (const app of apps.filter(app => app.status === 'rc')) expect(app.version).toBeUndefined();
});
