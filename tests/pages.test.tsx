// @vitest-environment jsdom
import React from 'react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { AppProvider } from '../AppContext';
import SitePage, { PageId } from '../pages/SitePage';
import { docs } from '../i18n/docs/en';
import { CUENTAS_WEB_URL, VOX_CREDITS } from '../constants';
import { loadLocale } from '../i18n';
import { loadDocs } from '../i18n/docs';
import userEvent from '@testing-library/user-event';

beforeAll(() => {
  window.matchMedia ??= ((query: string) => ({
    matches: false, media: query, onchange: null,
    addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
});

afterEach(() => {
  cleanup();
  delete document.documentElement.dataset.root;
  delete document.documentElement.dataset.lang;
  delete document.documentElement.dataset.page;
});

// Render a standalone page the way its HTML file does: data-root tells links how to reach the site root
const renderPage = (page: PageId, root: string) => {
  document.documentElement.dataset.root = root;
  return render(<AppProvider><SitePage page={page} /></AppProvider>);
};

describe('studio pages', () => {
  it('paid apps hub lists Vox and a teaser that names no unreleased product', () => {
    renderPage('products', '../');
    expect(screen.getByRole('heading', { level: 1, name: 'Paid apps' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Penko Vox: Japanese' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: docs.products.teaserTitle })).toBeTruthy();
    expect(document.body.textContent).not.toMatch(/Penko Math/);
    expect(screen.getByRole('link', { name: /Learn more/ }).getAttribute('href')).toBe('../vox/');
  });

  it('Vox page has the Steam button, requirements for both platforms, and links to its documents', () => {
    renderPage('vox', '../');
    expect(screen.getByRole('heading', { level: 1, name: 'Penko Vox: Japanese' })).toBeTruthy();
    expect(screen.getAllByRole('link', { name: /Get it on Steam/ })[0].getAttribute('href')).toMatch(/store\.steampowered\.com/);
    expect(screen.getByRole('heading', { name: 'Windows' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'SteamOS + Linux' })).toBeTruthy();
    for (const [name, href] of [['Guide', '../vox/guide/'], ['Privacy', '../vox/privacy/'], ['Terms (EULA)', '../vox/terms/'], ['Press kit', '../vox/press/']]) {
      const support = document.getElementById('support')!;
      expect(within(support).getByRole('link', { name }).getAttribute('href')).toBe(href);
    }
  });

  it('Vox language table: audio in Japanese only; interface and subtitles in every language', () => {
    renderPage('vox', '../');
    const table = screen.getByRole('columnheader', { name: 'Audio' }).closest('table')!;
    for (const row of within(table).getAllByRole('row').slice(1)) {
      const [iface, audio, subtitles] = within(row).getAllByRole('cell');
      const isJapanese = within(row).getByRole('rowheader').getAttribute('lang') === 'ja';
      expect(within(iface).queryByLabelText('✓')).not.toBeNull();
      expect(within(subtitles).queryByLabelText('✓')).not.toBeNull();
      expect(within(audio).queryByLabelText('✓') !== null).toBe(isJapanese);
    }
  });

  it.each([
    ['vox-privacy', docs.voxPrivacy],
    ['vox-terms', docs.voxTerms],
    ['plaza-privacy', docs.plazaPrivacy],
  ] as const)('%s shows every section and the last-updated date', (page, doc) => {
    renderPage(page, page === 'plaza-privacy' ? './' : '../../');
    expect(screen.getByRole('heading', { level: 1, name: doc.title })).toBeTruthy();
    for (const section of doc.sections) {
      expect(screen.getByRole('heading', { level: 2, name: section.title })).toBeTruthy();
    }
    expect(screen.getByText(new RegExp(docs.common.updatedDate))).toBeTruthy();
  });

  it('Plaza privacy policy is about Plaza only', () => {
    renderPage('plaza-privacy', './');
    const text = document.querySelector('main')!.textContent!;
    expect(text).not.toMatch(/saveData\.json|microphone/i);
  });

  it('guide renders every section with a table of contents', () => {
    renderPage('vox-guide', '../../');
    for (const section of docs.voxGuide.sections) {
      expect(screen.getByRole('link', { name: section.title }).getAttribute('href')).toBe(`#${section.id}`);
    }
  });

  it('volunteer page marks its section, opens Penko Cuentas Claras and points feedback to the in-app form', () => {
    renderPage('volunteer', '../');
    expect(screen.getByRole('heading', { level: 1, name: docs.volunteer.title })).toBeTruthy();
    const sections = screen.getAllByRole('navigation', { name: 'Site sections' })[0];
    expect(within(sections).getByRole('link', { name: 'Volunteer' }).getAttribute('aria-current')).toBe('page');
    expect(within(sections).getByRole('link', { name: 'Paid apps' }).getAttribute('href')).toBe('../products/');
    expect(screen.getByRole('link', { name: new RegExp(docs.volunteer.cuentasOpen) }).getAttribute('href')).toBe(CUENTAS_WEB_URL);
    expect(screen.getByText(docs.volunteer.feedbackBody)).toBeTruthy();
    for (const step of docs.volunteer.how) expect(screen.getByText(step)).toBeTruthy();
    expect(screen.getByText("Ajustes → Escríbenos")).toBeTruthy();
    expect(screen.getByText("Settings → Write to us")).toBeTruthy();
    // No email address in the feedback box: reports come through the app's form (spam protection)
    const feedback = screen.getByRole('heading', { name: docs.volunteer.feedbackTitle }).closest('section');
    expect(feedback?.textContent).not.toContain('@');
  });

  it('paid pages mark Paid apps as the current section and link back to Penko Plaza', () => {
    renderPage('vox-guide', '../../');
    const sections = screen.getAllByRole('navigation', { name: 'Site sections' })[0];
    expect(within(sections).getByRole('link', { name: 'Paid apps' }).getAttribute('aria-current')).toBe('page');
    expect(within(sections).getByRole('link', { name: 'Penko Plaza' }).getAttribute('href')).toBe('../../');
  });

  it('breadcrumbs link each level up to the paid apps hub', () => {
    renderPage('vox-terms', '../../');
    const trail = screen.getByRole('navigation', { name: 'Breadcrumb' });
    expect(within(trail).getByRole('link', { name: 'Paid apps' }).getAttribute('href')).toBe('../../products/');
    expect(within(trail).getByRole('link', { name: 'Penko Vox: Japanese' }).getAttribute('href')).toBe('../../vox/');
    expect(within(trail).getByText('Terms (EULA)').getAttribute('aria-current')).toBe('page');
  });

  it('on a localized page, links and the language picker stay language-aware', async () => {
    document.documentElement.dataset.lang = 'es';
    document.documentElement.dataset.page = 'vox-guide';
    const { ui: es } = await loadLocale('es');
    await loadDocs('es');
    renderPage('vox-guide', '../../../');
    await userEvent.setup().click(screen.getAllByRole('button', { name: es.navLanguage })[0]);
    const trail = screen.getByRole('navigation', { name: es.navBreadcrumb });
    expect(within(trail).getAllByRole('link')[0].getAttribute('href')).toBe('../../../es/products/');
    // Picking a language points at this same page in that language
    expect(screen.getAllByRole('link', { name: '日本語' })[0].getAttribute('href')).toBe('../../../ja/vox/guide/');
    expect(screen.getAllByRole('link', { name: 'English' })[0].getAttribute('href')).toBe('../../../vox/guide/');
  });

  it('credits page lists every component with its licence and the required JMdict notice', () => {
    renderPage('vox-credits', '../../');
    for (const item of VOX_CREDITS) {
      const row = screen.getByRole('link', { name: item.name }).closest('tr')!;
      expect(within(row).getByText(item.licence)).toBeTruthy();
    }
    expect(screen.getByText(/property of the Electronic Dictionary Research and Development Group/)).toBeTruthy();
    expect(screen.getByRole('link', { name: 'https://www.edrdg.org/edrdg/licence.html' })).toBeTruthy();
  });

  it('press kit offers the logo downloads', () => {
    renderPage('vox-press', '../../');
    expect(screen.getByRole('link', { name: /App icon/ }).hasAttribute('download')).toBe(true);
    expect(screen.getByRole('link', { name: /Capsule art/ }).hasAttribute('download')).toBe(true);
  });
});

it('links to the main Vox sections and keeps the trailer inactive during gallery browsing', async () => {
  const user = userEvent.setup();
  renderPage('vox', '../');
  const header = document.querySelector('header')!;
  for (const id of ['features','requirements','faq','support']) {
    expect(header.querySelector('a[href="#'+id+'"]')).toBeTruthy();
    expect(document.querySelectorAll('#'+id)).toHaveLength(1);
  }
  const gallery = within(document.getElementById('media')!);
  expect(gallery.getByRole('button',{name:docs.vox.media.playTrailer})).toBeTruthy();
  await user.click(gallery.getByRole('button',{name:docs.vox.media.next}));
  expect(gallery.queryByRole('button',{name:docs.vox.media.playTrailer})).toBeNull();
  expect(document.querySelector('#media img[src*="-full.jpg"]')).toBeTruthy();
  await user.click(gallery.getByRole('button',{name:docs.vox.media.previous}));
  expect(gallery.getByRole('button',{name:docs.vox.media.playTrailer})).toBeTruthy();
  expect(document.querySelector('video')).toBeNull();
});

it('each app has its own page with its links, its picture and the way back', async () => {
  const { APP_SLUGS, TAGLINES } = await import('../i18n/taglines');
  for (const slug of APP_SLUGS) {
    renderPage(`app-${slug}`, '../../');
    const main = within(document.querySelector('main')!);
    expect(main.getByText(TAGLINES[slug].en)).toBeTruthy();
    expect(main.getByRole('link', { name: 'Launch App' }).getAttribute('href')).toBe(`https://${slug}.penkosoftware.org/`);
    expect(main.getByRole('link', { name: 'Code' }).getAttribute('href')).toBe(`https://github.com/NA-Ag/penko-${slug}`);
    expect(document.querySelector('main img[src*=shots]')!.getAttribute('src')).toBe(`../../shots/${slug}.webp`);
    expect(within(main.getByRole('navigation', { name: 'Breadcrumb' })).getByRole('link', { name: 'Apps' }).getAttribute('href')).toBe('../../apps/');
    cleanup();
  }
});

it('the list of apps links every app page', async () => {
  const { APP_SLUGS } = await import('../i18n/taglines');
  renderPage('apps', '../');
  for (const slug of APP_SLUGS) expect(document.querySelector(`main a[href="../apps/${slug}/"]`)).toBeTruthy();
});
