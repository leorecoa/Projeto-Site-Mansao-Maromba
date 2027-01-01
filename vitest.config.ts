import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  test: {
    globals: true,
    environment: 'happy-dom',
    setupFiles: './tests/vitest.setup.ts',
    exclude: ['**/node_modules/**', '**/e2e/**', '**/*.spec.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      // Cobertura medida nos módulos com testes unitários dedicados.
      // O restante da interface é coberto pelos gates E2E do CI.
      include: [
        'components/checkout/CustomerForm.tsx',
        'hooks/useDocumentMask.ts',
        'lib/validations.ts',
        'store/useCart.ts',
        'store/useToast.ts',
        'utils/logger.ts',
        'utils/validations.ts',
      ],
      thresholds: {
        lines: 70,
        statements: 70,
        functions: 70,
        branches: 50,
      },
      exclude: [
        'node_modules/**',
        '**/*.config.{js,ts}',
        '**/*.d.ts',
        '**/types/**',
        '**/mocks/**',
        '**/tests/setup.ts',
      ],
    },
  },
});
