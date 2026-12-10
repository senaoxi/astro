import { defineConfig } from 'limina';

export default defineConfig({
  scope: {
    checkers: {
      auto: {
        exclude: [
          'examples/**',
          'smoke/**',
          'triage/**',
          'temp/**',
          '**/fixtures/**',
          'packages/astro/performance/**',
          'packages/language-tools/astro-check/test/fixture/**',
          'packages/language-tools/language-server/test/fixture/**',
          'packages/language-tools/language-server/test/check/fixture/**',
          'packages/language-tools/language-server/test/check/fixture-references/**',
        ],
      },
      astro: {
        include: ['packages/astro/e2e/fixtures/actions-blog/tsconfig.json', 'packages/astro/components/tsconfig.json'],
      },
      tsc: {
        include: [
          'tsconfig.json',
          '.github/scripts/tsconfig.json',
          'scripts/tsconfig.json',
          'benchmark/tsconfig.json',
          'benchmark/packages/*/tsconfig.json',
          'packages/*/tsconfig.json',
          'packages/astro/test/types/tsconfig.json',
          'packages/integrations/*/tsconfig.json',
          'packages/renderers/*/tsconfig.json',
          'packages/markdown/*/tsconfig.json',
          'packages/language-tools/*/tsconfig.json',
          'packages/language-tools/language-server/test/tsconfig.json',
          'packages/astro/test/fixtures/before-hydration/tsconfig.json',
          'packages/astro/test/fixtures/multiple-jsx-renderers/tsconfig.json',
          'packages/integrations/sitemap/test/fixtures/static/tsconfig.json',
        ],
      },
    },
    source: {
      include: [
        '...',
        '.github/scripts/**/*.mjs',
        'eslint.config.js',
        'knip.js',
        'prettier.config.mjs',
        'scripts/**/*.js',
        'packages/astro/bin/astro.mjs',
        'packages/astro/playwright.config.js',
        'packages/astro/playwright.firefox.config.js',
        'packages/astro/package.json',
        'packages/astro/e2e/fixtures/actions-blog/astro.config.mjs',
        'packages/astro/e2e/fixtures/actions-blog/**/*.astro',
        'packages/astro/test/fixtures/before-hydration/deps.mjs',
        'packages/astro/test/fixtures/multiple-jsx-renderers/renderers/meow/index.mjs',
        'packages/astro/test/fixtures/multiple-jsx-renderers/renderers/woof/index.mjs',
        'packages/create-astro/create-astro.mjs',
        'packages/integrations/alpinejs/playwright.config.js',
        'packages/integrations/netlify/test/functions/cache-provider.test.js',
        'packages/integrations/sitemap/test/fixtures/static/deps.mjs',
        'packages/integrations/vercel/test/cache-provider.test.js',
        'packages/language-tools/astro-check/bin/astro-check.js',
        'packages/language-tools/language-server/bin/nodeServer.js',
        'packages/language-tools/language-server/package.json',
        'packages/language-tools/language-server/test/check/ts7-native-stub.cjs',
        'packages/language-tools/ts-plugin/.vscode-test.mjs',
        'packages/language-tools/vscode/.vscode-test.mjs',
        'packages/language-tools/vscode/scripts/*.mjs',
        'packages/language-tools/vscode/test/grammar/test.mjs',
        'packages/upgrade/upgrade.mjs',
      ],
      exclude: [
        'node_modules',
        'bower_components',
        'jspm_packages',
        '**/dist/**',
        '**/.astro/**',
        '**/.netlify/**',
        '**/.vercel/**',
        'examples/**',
        'smoke/**',
        'triage/**',
        'temp/**',
        '**/fixtures/*.ts',
        '**/fixtures/!(actions-blog)/**/*.ts',
        '**/fixtures/!(actions-blog)/**/*.tsx',
        '**/fixtures/!(actions-blog)/**/*.cts',
        '**/fixtures/!(actions-blog)/**/*.mts',
        '**/test/hosted/hosted-astro-project/**',
        'packages/astro/test/units/_temp-fixtures/**',
        'packages/astro/performance/**',
        'packages/language-tools/astro-check/test/fixture/**',
        'packages/language-tools/language-server/test/fixture/**',
        'packages/language-tools/language-server/test/check/fixture/**',
        'packages/language-tools/language-server/test/check/fixture-references/**',
        'benchmark/projects/**',
        'benchmark/results/**',
        'scripts/smoke/*-main/**',
        'scripts/memory/project/src/pages/**',
      ],
    },
  },
  source: {
    runtimeModules: ['...', 'vscode'],
  },
  pipelines: {
    'astro-pilot': [
      {
        type: 'command',
        command: 'pnpm',
        args: ['-C', 'packages/astro/e2e/fixtures/actions-blog', 'exec', 'astro', 'sync'],
      },
      'checker:build',
      'checker:typecheck',
      'graph:check',
      'source:check',
      'proof:check',
    ],
  },
  proof: {
    allowlist: [
      {
        file: 'packages/astro/test/units/build/config-hash.test.ts',
        reason:
          'Imports emitted dist/core/build/config-hash/input.d.ts which serializes non-exported vite/types/internal/esbuildOptions.js.',
      },
      {
        file: 'packages/astro/astro-jsx.d.ts',
        reason:
          'Published global JSX namespace declaration consumed by Astro projects rather than compiled by packages/astro/tsconfig.build.json.',
      },
      {
        file: 'packages/astro/client.d.ts',
        reason:
          'Published ambient client declaration importing emitted dist/* declarations and .astro components.',
      },
      {
        file: 'packages/astro/env.d.ts',
        reason:
          'Published .astro file ambient declaration importing emitted dist/types/public/context.js and referencing client.d.ts.',
      },
      {
        file: 'packages/astro/jsx-runtime.d.ts',
        reason:
          'Published JSX runtime declaration re-exporting emitted dist/jsx-runtime/index.js.',
      },
      {
        file: 'packages/astro/types.d.ts',
        reason:
          'Published public type entrypoint importing emitted dist/type-utils.js and dist/types/public/elements.js.',
      },
      {
        file: 'packages/astro/types/actions.d.ts',
        reason:
          'Published ambient virtual module declaration referenced by packages/astro/client.d.ts.',
      },
      {
        file: 'packages/astro/types/content.d.ts',
        reason:
          'Published ambient virtual module declaration referenced by packages/astro/client.d.ts.',
      },
      {
        file: 'packages/astro/types/env.d.ts',
        reason:
          'Published ambient virtual module declaration referenced by packages/astro/client.d.ts.',
      },
      {
        file: 'packages/astro/types/fonts.d.ts',
        reason:
          'Published ambient virtual module declaration importing emitted dist/assets/fonts/types.js.',
      },
      {
        file: 'packages/astro/types/transitions.d.ts',
        reason:
          'Published ambient virtual module declaration importing .astro component ClientRouter.astro.',
      },
      {
        file: 'packages/astro/templates/content/types.d.ts',
        reason:
          'Codegen template declaration interpolated with @@...@@ placeholders during astro sync.',
      },
      {
        file: 'packages/integrations/cloudflare/types.d.ts',
        reason:
          'Published ambient App.Locals declaration importing emitted dist/index.d.ts.',
      },
      {
        file: 'packages/integrations/markdoc/template/content-module-types.d.ts',
        reason:
          'Codegen template declaration injected into consumer projects by @astrojs/markdoc.',
      },
      {
        file: 'packages/integrations/mdx/template/content-module-types.d.ts',
        reason:
          'Codegen template declaration injected into consumer projects by @astrojs/mdx.',
      },
      {
        file: 'packages/language-tools/language-server/types/astro-jsx.d.ts',
        reason:
          'Fallback ambient JSX namespace declaration shipped by @astrojs/language-server for projects without astro/astro-jsx.',
      },
      {
        file: 'packages/language-tools/language-server/types/env.d.ts',
        reason:
          'Fallback ambient Astro/.md/.mdx declaration shipped by @astrojs/language-server for editor intellisense.',
      },
      {
        file: 'packages/language-tools/language-server/types/jsx-runtime-augment.d.ts',
        reason:
          'Fallback ambient module augmentation shipped by @astrojs/language-server for astro/jsx-runtime.',
      },
      {
        file: 'packages/language-tools/language-server/types/jsx-runtime-fallback.d.ts',
        reason:
          'Fallback ambient module declaration shipped by @astrojs/language-server referencing local astro-jsx.d.ts.',
      },
    ],
  },
});
