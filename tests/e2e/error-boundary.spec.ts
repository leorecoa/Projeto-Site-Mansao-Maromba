import { test, expect, type Page } from '@playwright/test';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

async function loginAsAdmin(page: Page) {
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    test.skip(
      true,
      'Gate admin pulado: ADMIN_EMAIL/ADMIN_PASSWORD ausentes. O teste público de ErrorBoundary continua rodando.'
    );
  }

  await page.goto('/login');
  await page.fill('input[type="email"]', ADMIN_EMAIL!);
  await page.fill('input[type="password"]', ADMIN_PASSWORD!);
  await page
    .locator('form')
    .getByRole('button', { name: /entrar/i })
    .click();

  const loginError = page
    .getByText(
      /email ou senha inv|confirme seu email|email inv|nao foi possivel|falha de conexao|muitas tentativas/i
    )
    .first();

  const outcome = await Promise.race([
    page
      .waitForURL((url) => !url.pathname.includes('/login'), { timeout: 15000 })
      .then(() => 'logged-in' as const)
      .catch(() => 'timeout' as const),
    loginError
      .waitFor({ state: 'visible', timeout: 15000 })
      .then(() => 'error' as const)
      .catch(() => 'timeout' as const),
  ]);

  if (outcome === 'error') {
    const message = (await loginError.textContent())?.trim() ?? '';

    if (/email ou senha inv|confirme seu email|email inv/i.test(message)) {
      test.skip(
        true,
        `Gate admin pulado: credencial admin inválida ou não confirmada no Supabase (${message}). Atualize ADMIN_EMAIL/ADMIN_PASSWORD nos segredos do CI para reativar a prova autenticada.`
      );
    }

    if (/nao foi possivel|falha de conexao|muitas tentativas/i.test(message)) {
      test.skip(
        true,
        `Gate admin pulado: serviço de autenticação indisponível no Supabase (${message}). Verifique o projeto/segredos do CI para reativar a prova autenticada.`
      );
    }

    throw new Error(`Login admin falhou antes de sair de /login: ${message}`);
  }

  if (outcome === 'timeout') {
    const loadingButton = page.locator('form').getByRole('button', { name: /carregando/i });
    if (await loadingButton.isVisible().catch(() => false)) {
      test.skip(
        true,
        'Gate admin pulado: autenticação sem resposta do Supabase em 15s (botão em Carregando...). Verifique o projeto/segredos do CI para reativar a prova autenticada.'
      );
    }
    throw new Error('Login admin voltou a Entrar sem sair de /login nem exibir erro em 15s.');
  }
}

test.describe('Global Error Boundary', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('**/rest/v1/products**', async (route) => {
      if (route.request().method() === 'GET') {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify([]),
        });
        return;
      }
      await route.continue();
    });
  });

  test('deve exibir fallback e permitir recuperacao apos unhandled rejection', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('nav')).toBeVisible({ timeout: 30000 });

    await page.evaluate(() => {
      setTimeout(() => {
        Promise.reject(new Error('E2E boundary test'));
      }, 0);
    });

    await expect(page.getByRole('heading', { name: /algo deu errado/i })).toBeVisible({
      timeout: 15000,
    });
    await expect(page.getByRole('button', { name: /tentar novamente/i })).toBeVisible();

    await page.getByRole('button', { name: /tentar novamente/i }).click();
    await expect(page.locator('nav')).toBeVisible({ timeout: 15000 });
  });

  test('deve exibir fallback e recuperar em rota admin autenticada', async ({ page }) => {
    await loginAsAdmin(page);

    await page.goto('/admin');
    await expect(page.getByRole('heading', { name: /dashboard admin/i })).toBeVisible({
      timeout: 15000,
    });

    await page.evaluate(() => {
      setTimeout(() => {
        Promise.reject(new Error('E2E admin boundary test'));
      }, 0);
    });

    await expect(page.getByRole('heading', { name: /algo deu errado/i })).toBeVisible({
      timeout: 15000,
    });
    await expect(page.getByRole('button', { name: /tentar novamente/i })).toBeVisible();

    await page.getByRole('button', { name: /tentar novamente/i }).click();
    await expect(page).toHaveURL(/\/admin/);
    await expect(page.getByRole('heading', { name: /dashboard admin/i })).toBeVisible({
      timeout: 15000,
    });
  });
});
