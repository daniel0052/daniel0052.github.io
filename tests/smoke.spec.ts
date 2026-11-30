import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { projects } from '../src/data/projects';
import { email } from '../src/data/contacts';
import { experience, education } from '../src/data/experience';

const rev = (s: string) => s.split('').reverse().join('');
const address = `${rev(email.user)}@${rev(email.domain)}`;

test.describe('US-01 Hero', () => {
  // US-01.AC-1
  test('nome, título e CTAs visíveis acima da dobra', async ({ page }) => {
    await page.goto('/');
    const vh = page.viewportSize()!.height;
    for (const loc of [
      page.getByRole('heading', { level: 1 }),
      page.getByRole('link', { name: /Ver projetos/ }),
      page.locator('.hero').getByRole('link', { name: 'Contato', exact: true }),
    ]) {
      await expect(loc).toBeVisible();
      const box = (await loc.boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual(vh);
    }
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Daniel Farias Lima');
  });

  // US-01.AC-2
  test('animação de entrada sem layout shift', async ({ page }) => {
    await page.goto('/');
    await page.waitForTimeout(1300);
    const cls = await page.evaluate(() => new Promise<number>((resolve) => {
      let total = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries() as any[]) if (!e.hadRecentInput) total += e.value;
      }).observe({ type: 'layout-shift', buffered: true });
      setTimeout(() => resolve(total), 200);
    }));
    expect(cls).toBeLessThan(0.1);
  });

  // US-01.AC-3
  test('sem animação com prefers-reduced-motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const anim = await page.locator('.hero .line > span').first().evaluate((el) => getComputedStyle(el).animationName);
    expect(anim).toBe('none');
  });

  // US-01.AC-4
  test('CTA "Ver projetos" leva a #projects', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /Ver projetos/ }).click();
    await expect(page).toHaveURL(/#projects$/);
    await expect(page.locator('#projects h2')).toBeInViewport();
  });
});

test.describe('US-02 Sobre e habilidades', () => {
  // US-02.AC-1, US-02.AC-3
  test('bio e habilidades em texto', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#about p').first()).not.toBeEmpty();
    const items = page.locator('#skills li');
    expect(await items.count()).toBeGreaterThan(0);
    for (const t of await items.allInnerTexts()) expect(t.trim().length).toBeGreaterThan(0);
  });

  // US-02.AC-2
  test('itens aparecem ao rolar', async ({ page }) => {
    await page.goto('/');
    const list = page.locator('#skills .stagger').first();
    await list.scrollIntoViewIfNeeded();
    await expect(list).toHaveClass(/is-visible/);
    await expect(list.locator('li').first()).toHaveCSS('opacity', '1');
  });
});

test.describe('US-03 Projetos', () => {
  // US-03.AC-1, US-03.AC-2, US-03.AC-4
  test('um card por projeto, com links só quando existem', async ({ page }) => {
    await page.goto('/');
    const cards = page.locator('[data-project]');
    await expect(cards).toHaveCount(projects.length);
    for (const [i, p] of projects.entries()) {
      const card = cards.nth(i);
      await expect(card.locator('img')).toHaveAttribute('alt', p.imageAlt);
      await expect(card.locator('h3')).toHaveText(p.title);
      await expect(card.getByRole('link', { name: /^Demo/ })).toHaveCount(p.demo ? 1 : 0);
      await expect(card.getByRole('link', { name: /^Código/ })).toHaveCount(p.repo ? 1 : 0);
    }
  });
});

test.describe('US-03/US-04 links externos', () => {
  // US-03.AC-3, US-04.AC-2, NFR-SEC-03
  test('todo link externo abre em nova aba com noopener', async ({ page }) => {
    await page.goto('/');
    const ext = page.locator('a[href^="http"], a[href^="mailto:"]');
    expect(await ext.count()).toBeGreaterThan(0);
    for (const a of await ext.all()) {
      await expect(a).toHaveAttribute('target', '_blank');
      await expect(a).toHaveAttribute('rel', /noopener/);
      await expect(a).toHaveAttribute('rel', /noreferrer/);
    }
  });
});

test.describe('US-04 Contato', () => {
  // US-04.AC-1
  test('links de e-mail, LinkedIn e GitHub', async ({ page }) => {
    await page.goto('/');
    const c = page.locator('#contact');
    await expect(c.getByRole('link', { name: /E-mail/ })).toHaveAttribute('href', `mailto:${address}`);
    await expect(c.getByRole('link', { name: /LinkedIn/ })).toBeVisible();
    await expect(c.getByRole('link', { name: /GitHub/ })).toBeVisible();
  });

  // US-04.AC-3
  test('e-mail não aparece em texto puro no HTML gerado', async () => {
    const html = readFileSync('dist/index.html', 'utf8');
    expect(html).not.toContain(address);
  });

  // US-04.AC-4, NFR-SEC-05
  test('sem formulário e sem cookies', async ({ page, context }) => {
    await page.goto('/');
    await expect(page.locator('form, input, textarea')).toHaveCount(0);
    expect(await context.cookies()).toHaveLength(0);
    await expect(page.locator('[data-privacy]')).toBeVisible();
  });
});

test.describe('US-06 Experiência e formação', () => {
  // US-06.AC-1, US-06.AC-2, US-06.AC-4
  test('linha do tempo de experiência, do mais recente ao mais antigo', async ({ page }) => {
    await page.goto('/');
    const items = page.locator('#experience ol[data-experience] > li');
    await expect(items).toHaveCount(experience.length);
    const starts = await items.evaluateAll((lis) => lis.map((li) => li.querySelector('time')!.getAttribute('datetime')!));
    expect([...starts].sort().reverse()).toEqual(starts);
    for (const [i, e] of experience.entries()) {
      const li = items.nth(i);
      await expect(li).toContainText(e.role);
      await expect(li).toContainText(e.org);
      if (!e.end) await expect(li).toContainText('Atual');
    }
  });

  // US-06.AC-3
  test('formação com curso, instituição e período', async ({ page }) => {
    await page.goto('/');
    const items = page.locator('#experience ol[data-education] > li');
    await expect(items).toHaveCount(education.length);
    for (const [i, e] of education.entries()) {
      await expect(items.nth(i)).toContainText(e.course);
      await expect(items.nth(i)).toContainText(e.institution);
      await expect(items.nth(i).locator('time').first()).toHaveAttribute('datetime', e.start);
    }
  });

  // US-06.AC-5
  test('sem movimento com reduced-motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const li = page.locator('#experience ol > li').first();
    await li.scrollIntoViewIfNeeded();
    await expect(li).toHaveCSS('transform', 'none');
  });
});

test.describe('Conteúdo (docs/content.md)', () => {
  // C-HERO-5 (T-12)
  test('sem selo de disponibilidade nem menção a vagas', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('body')).not.toContainText(/Disponível|vaga/i);
  });
});

test.describe('US-05 Tema', () => {
  // US-05.AC-1
  for (const scheme of ['light', 'dark'] as const) {
    test(`segue prefers-color-scheme: ${scheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto('/');
      await expect(page.locator('html')).toHaveAttribute('data-theme', scheme);
    });
  }

  // US-05.AC-2, US-05.AC-3
  test('botão troca, salva e mantém o tema sem flash', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    await page.getByRole('button', { name: /Alternar tema/ }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('light');
    // Tema definido antes do primeiro paint: já presente no DOMContentLoaded.
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  });

  // US-05.AC-4, NFR-03
  for (const scheme of ['light', 'dark'] as const) {
    test(`acessibilidade (axe, contraste) no tema ${scheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
      await page.goto('/');
      await page.evaluate(() => document.querySelectorAll('.reveal, .stagger').forEach((e) => e.classList.add('is-visible')));
      // Espera os fades terminarem (axe mede contraste com a opacidade atual).
      await page.waitForFunction(() => document.getAnimations().length === 0);
      const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
      const serious = r.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    });
  }
});

test.describe('Fumaça geral', () => {
  // NFR-SEC-02, NFR-04
  test('CSP, SEO e sem erros no console', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('/');
    await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveAttribute('content', /script-src 'self'/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /^https:\/\/daniel0052\.github\.io\//);
    await page.waitForTimeout(500);
    expect(errors).toEqual([]);
  });

  test('âncoras internas existem', async ({ page }) => {
    await page.goto('/');
    for (const href of await page.locator('a[href^="#"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!))) {
      await expect(page.locator(href)).toHaveCount(1);
    }
  });

  test('sem rolagem horizontal', async ({ page }) => {
    await page.goto('/');
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over).toBeLessThanOrEqual(0);
  });

  test('404, robots e sitemap', async ({ request }) => {
    expect((await request.get('/robots.txt')).ok()).toBe(true);
    expect((await request.get('/sitemap-index.xml')).ok()).toBe(true);
    expect(readFileSync('dist/404.html', 'utf8')).toContain('404');
  });
});
