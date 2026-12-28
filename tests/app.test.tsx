// @vitest-environment jsdom
import React from 'react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { AppProvider } from '../AppContext';

beforeAll(() => {
  // jsdom lacks matchMedia, which the theme detection uses
  window.matchMedia ??= ((query: string) => ({
    matches: false, media: query, onchange: null,
    addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.className = '';
});

const renderApp = () =>
  render(
    <AppProvider>
      <App />
    </AppProvider>
  );

describe('Penko Plaza page', () => {
  it('renders every section', () => {
    renderApp();
    expect(screen.getByRole('heading', { level: 1 })).toBeTruthy();
    for (const id of ['products', 'privacy']) {
      expect(document.getElementById(id), id).toBeTruthy();
    }
    expect(screen.getByText("What's new")).toBeTruthy();
  });

  it('omits an empty roadmap and unreleased products', () => {
    renderApp();
    expect(document.getElementById('roadmap')).toBeNull();
    expect(document.querySelector('a[href$="#roadmap"]')).toBeNull();
    expect(screen.queryByText('Penko ERP')).toBeNull();
  });

  it.each(['Calc','Show','Paint','Thought','PDF','Forms'])('opens Penko %s under Office', async name=>{
    const user=userEvent.setup();
    renderApp();
    const directory=within(document.getElementById('products')!);
    await user.click(directory.getByRole('button',{name:'Penko '+name}));
    expect(directory.getByRole('heading',{name:'Penko '+name})).toBeTruthy();
    expect(directory.getByRole('link', { name: /Launch/ }).getAttribute('href')).toBe('https://'+name.toLowerCase()+'.penkosoftware.org/');
  });

  it('footer links to the Plaza privacy policy and to the paid apps', () => {
    renderApp();
    const footer = document.querySelector('footer')!;
    expect(within(footer).getByRole('link', { name: 'Privacy Policy' }).getAttribute('href')).toBe('./privacy.html');
    expect(within(footer).getByRole('link', { name: 'Penko Vox: Japanese' }).getAttribute('href')).toBe('./vox/');
    expect(within(footer).getByRole('link', { name: 'Paid apps' }).getAttribute('href')).toBe('./products/');
  });

  it('navbar marks Penko Plaza as the current section', () => {
    renderApp();
    const header = document.querySelector<HTMLElement>('.site-header')!;
    expect(header.querySelector('a[href*=donate]')).toBeNull();
    const sections = within(header).getAllByRole('navigation', { name: 'Site sections' })[0];
    expect(within(sections).getByRole('link', { name: 'Penko Plaza' }).getAttribute('aria-current')).toBe('page');
    expect(within(sections).getByRole('link', { name: 'Paid apps' }).getAttribute('href')).toBe('./products/');
  });

  it('removes fundraising links and keeps issue reporting available', () => {
    renderApp();
    expect(document.getElementById('donate')).toBeNull();
    expect(document.querySelector('a[href*="itch.io"]')).toBeNull();
    expect(screen.getByRole('link',{name:'Report bugs & ideas'}).getAttribute('href')).toMatch(/issues$/);
  });

  it('switching category selects that category’s first app', async () => {
    const user = userEvent.setup();
    renderApp();
    const explore = document.getElementById('products')!;
    await user.click(within(explore).getByRole('button', { name: /Learning games/ }));
    expect(within(explore).getByRole('heading', { level: 3, name: 'Penko Adventure' })).toBeTruthy();
    await user.click(within(explore).getByRole('button', { name: /Office Suite/ }));
    expect(within(explore).getByRole('heading', { level: 3, name: 'Penko Writer' })).toBeTruthy();
  });

  it.each([
    ['Reading & maths', 'Penko Reader', 'Penko Soroban'],
    ['Learning games', 'Penko Adventure', 'Penko Typing'],
  ])('lists both apps under %s', async (category, first, second) => {
    const user = userEvent.setup();
    renderApp();
    const directory = within(document.getElementById('products')!);
    await user.click(directory.getByRole('button', { name: new RegExp(category) }));
    for (const name of [first, second]) {
      expect(directory.getByRole('button', { name: new RegExp(name) })).toBeTruthy();
    }
  });

  it('opens Jr from Learning games with its own reading and creation tools', async () => {
    const user = userEvent.setup();
    renderApp();
    const directory = within(document.getElementById('products')!);
    await user.click(directory.getByRole('button', { name: /Learning games/ }));
    await user.click(directory.getByRole('button', { name: 'Penko Jr' }));
    expect(directory.getByRole('heading', { name: 'Penko Jr' })).toBeTruthy();
    expect(directory.getByText('Story creator')).toBeTruthy();
    expect(directory.getByRole('link', { name: /Launch/ }).getAttribute('href')).toBe('https://jr.penkosoftware.org/');
    expect(directory.getByRole('link', { name: /Code/ }).getAttribute('href')).toBe('https://github.com/NA-Ag/penko-jr');
  });

  it('features Writer, keeps roadmap apps out of the directory and opens Tune under Music', async()=>{
    const user=userEvent.setup();
    renderApp();
    const directory=within(document.getElementById('products')!);
    expect(directory.getByRole('heading',{name:'Penko Writer'})).toBeTruthy();
    expect(directory.queryByText(/Penko Note|Penko Slide/)).toBeNull();
    await user.click(directory.getByRole('button',{name:/Music/}));
    expect(directory.getByRole('heading',{name:'Penko Tune'})).toBeTruthy();
  });

  it('toggles dark mode and remembers it', async () => {
    const user = userEvent.setup();
    renderApp();
    const toggle = screen.getAllByRole('button', { name: 'Toggle dark mode' })[0];
    await user.click(toggle);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('penko-theme')).toBe('dark');
    await user.click(toggle);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('switches language, loading the translation on demand', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('button', { name: 'Language' }));
    await user.click(screen.getAllByRole('link', { name: '日本語' })[0]);
    await waitFor(() => expect(document.documentElement.lang).toBe('ja'));
    expect(localStorage.getItem('penko-language')).toBe('ja');
    // A feature label from the Japanese feature table is now shown
    expect(screen.getByText('DOCX 読み込み/書き出し')).toBeTruthy();
  });

  it('sandbox tabs work: abacus counts and typing test finishes', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('button', { name: 'Abacus' }));
    await user.click(screen.getByRole('button', { name: '5' }));
    const ones = screen.getAllByRole('button', { name: '1' });
    await user.click(ones[1]); // pushes up two lower beads
    expect(screen.getByText('7')).toBeTruthy();

    await user.click(screen.getByRole('button', { name: 'Type' }));
    await user.type(screen.getByRole('textbox', { name: 'Type' }), 'penko apps run offline');
    expect(screen.getByRole('status')).toBeTruthy();
  });

  it('reading options change text size and link underlines, and reset', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getAllByRole('button', { name: 'Reading options' })[0]);
    await user.click(screen.getByRole('button', { name: 'Larger text' }));
    expect(document.documentElement.style.fontSize).toBe('112.5%');
    await user.click(screen.getByRole('switch', { name: 'Underline links' }));
    expect(document.documentElement.classList.contains('a11y-underline')).toBe(true);
    expect(JSON.parse(localStorage.getItem('penko-reading')!)).toMatchObject({ size: 1, underline: true });
    await user.click(screen.getByRole('button', { name: 'Reset reading options' }));
    expect(document.documentElement.style.fontSize).toBe('100%');
    expect(document.documentElement.classList.contains('a11y-underline')).toBe(false);
  });

  it('language menu closes with Escape', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(screen.getByRole('button', { name: 'Language' }));
    expect(screen.getAllByRole('link', { name: 'Deutsch' }).length).toBeGreaterThan(0);
    await user.keyboard('{Escape}');
    expect(screen.queryAllByRole('link', { name: 'Deutsch' })).toHaveLength(0);
  });
});
