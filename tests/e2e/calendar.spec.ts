import { test, expect } from '@playwright/test';
import { readContent } from '../../scripts/read-content';

const content = readContent();
test.beforeEach(async ({ page, request }) => {
  await request.get('http://127.0.0.1:4178/__qa?version=current');
  await page.goto('./#/viagem');
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
});

test('calendário reúne os meses, mostra hospedagens e alterna para a lista', async ({ page }) => {
  const calendar = page.getByRole('region', { name: 'Calendário da viagem', exact: true });
  await expect(calendar.getByRole('heading', { name: 'janeiro de 2027' })).toBeVisible();
  await expect(calendar.locator('.calendar-day')).toHaveCount(31);
  await expect(calendar.getByRole('heading', { name: 'dezembro de 2026' })).toBeVisible();
  await expect(calendar.locator('.calendar-gap')).toHaveCount(0);
  await calendar.getByRole('button', { name: /24 de janeiro.*Tokyo/ }).click();
  const summary = page.getByRole('region', { name: 'Resumo do dia selecionado' });
  await expect(summary).toContainText('Hotel Monterey Hanzomon');
  await expect(summary.getByRole('link', { name: 'Ver programação do dia' })).toBeVisible();
  await page.getByRole('button', { name: 'Lista', exact: true }).click();
  await expect(page.locator('.trip-day')).toHaveCount(content.days.length);
  await page.getByRole('button', { name: 'Calendário', exact: true }).click();
  await expect(summary).toContainText('24 de janeiro');
  await page.reload();
  await expect(calendar.getByRole('button', { name: /24 de janeiro.*Tokyo/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
});

test('mostra propostas, reservas e trânsito sem inventar hospedagens', async ({ page }) => {
  const calendar = page.getByRole('region', { name: 'Calendário da viagem', exact: true });
  const summary = page.getByRole('region', { name: 'Resumo do dia selecionado' });
  await calendar.getByRole('button', { name: /18 de janeiro.*Tokyo/ }).click();
  await expect(summary).toContainText('Ueno Woo Hotel');
  await expect(summary.locator('.calendar-route .status')).toHaveText('Confirmado');
  await expect(summary.locator('.calendar-stay .status')).toHaveText('Confirmado');
  await expect(calendar.getByRole('heading', { name: 'dezembro de 2026' })).toBeVisible();
  await expect(calendar.locator('.calendar-day')).toHaveCount(31);
  await calendar.getByRole('button', { name: /30 de dezembro.*Noite em trânsito/ }).click();
  await expect(summary).toContainText('Noite em trânsito · sem pernoite em hotel');
  await expect(summary).not.toContainText('Hospedagem a definir');
  await summary.getByRole('link', { name: 'Ver programação do dia' }).click();
  await expect(page.getByLabel('Escolher dia')).toHaveValue('2026-12-30');
});

test('reabre calendário offline em subpasta, navega e cabe em 320 px', async ({
  page,
  context,
}, testInfo) => {
  await expect(page.getByRole('link', { name: 'Offline pronto', exact: true })).toBeVisible();
  await context.setOffline(true);
  await page.reload();
  const calendar = page.getByRole('region', { name: 'Calendário da viagem', exact: true });
  await calendar.getByRole('button', { name: /7 de janeiro.*Chengdu/ }).click();
  await expect(calendar.getByRole('button', { name: /7 de janeiro.*Chengdu/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(page.getByRole('region', { name: 'Resumo do dia selecionado' })).toContainText(
    'Chengdu',
  );
  await page.screenshot({ path: testInfo.outputPath('calendar.png'), fullPage: true });
  await page.setViewportSize({ width: 320, height: 720 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const dimensions = await calendar.locator('.calendar-day').first().boundingBox();
  expect(dimensions!.height).toBeGreaterThanOrEqual(44);
  await page.screenshot({ path: testInfo.outputPath('calendar-320.png'), fullPage: true });
  await page.getByRole('link', { name: 'Ver programação do dia' }).click();
  await expect(page.getByLabel('Escolher dia')).toHaveValue('2027-01-07');
});

test('link do dia prioriza resumo e mantém notas gerais recolhidas', async ({ page }) => {
  await page.goto('./#/viagem?mes=2026-12&dia=2026-12-31');
  const summary = page.getByRole('region', { name: 'Resumo do dia selecionado' });
  await expect(summary).toContainText('31 de dezembro');
  await expect(summary.getByRole('link', { name: 'Ver programação do dia' })).toHaveAttribute(
    'href',
    '#/hoje/2026-12-31',
  );
  expect(
    await summary.evaluate(
      (element) =>
        !!(
          element.compareDocumentPosition(document.querySelector('.calendar-month')!) &
          Node.DOCUMENT_POSITION_FOLLOWING
        ),
    ),
  ).toBe(true);
  await expect(summary.locator('.alternative-panel')).toHaveCount(0);
  const notes = page
    .locator('.itinerary-disclosure')
    .filter({ has: page.getByText('Notas gerais da viagem', { exact: true }) });
  await expect(notes).not.toHaveAttribute('open');
  await expect(notes.locator('p').first()).toBeHidden();
  await notes.locator('summary').click();
  await expect(notes.locator('p').first()).toBeVisible();
  await notes.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(notes.locator('p').first()).toBeHidden();

  const day = content.days.find((day) => day.alternativeId)!;
  const alternative = content.trip.alternatives.find((item) => item.id === day.alternativeId)!;
  await page
    .getByRole('button', { name: new RegExp(`${Number(day.date.slice(8))} de janeiro.*Chengdu`) })
    .click();
  await expect(summary.locator('.alternative-panel')).toHaveCount(1);
  await expect(summary.locator('.alternative-panel h2')).toHaveText(alternative.label);
  await expect(summary.locator('.alternative-panel')).toContainText(
    `${alternative.options.length} opções em avaliação`,
  );
  await expect(summary.locator('.alternative-option')).toHaveCount(alternative.options.length);
  await expect(page.locator('#alternativas')).not.toHaveAttribute('open');
});
