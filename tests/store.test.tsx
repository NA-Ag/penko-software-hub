// @vitest-environment jsdom
import React from 'react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { AppProvider } from '../AppContext';
import SitePage, { PageId } from '../pages/SitePage';
beforeAll(() => {
  window.matchMedia ??= ((query: string) => ({
    matches: false, media: query, onchange: null,
    addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
});
afterEach(() => { cleanup(); delete document.documentElement.dataset.root; });

const show = (page: PageId, root = '../') => {
  document.documentElement.dataset.root = root;
  return render(<AppProvider><SitePage page={page} /></AppProvider>);
};

describe('direct checkout', () => {
  it('shows no checkout, card or legal text on product and legal pages', () => {
    for (const page of ['vox', 'products', 'vox-terms', 'vox-privacy', 'plaza-privacy'] as const) {
      show(page);
      expect(document.body.textContent).not.toMatch(/itch\.io|Buy direct|Supporter Pack/);
      cleanup();
    }
  });

});
