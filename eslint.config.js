import { defineConfig } from 'eslint/config';
import js from '@eslint/js';
import ts from 'typescript-eslint';
import svelte from 'eslint-plugin-svelte';
import prettier from 'eslint-config-prettier';
import globals from 'globals';
import { loadConfig } from '@sveltejs/load-config';

// SvelteKit 3 keeps the Svelte config in the sveltekit() plugin in vite.config.ts.
const loadedSvelteConfig = await loadConfig('./', { traverse: false });
if (!loadedSvelteConfig || 'error' in loadedSvelteConfig) {
  throw new Error('Could not load the Svelte config from vite.config.ts', {
    cause: loadedSvelteConfig?.error
  });
}
const svelteConfig = loadedSvelteConfig.config;

export default defineConfig(
  { ignores: ['.svelte-kit/', 'dist/', 'build/'] },
  js.configs.recommended,
  ts.configs.recommended,
  svelte.configs.recommended,
  prettier,
  svelte.configs.prettier,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node }
    },
    rules: {
      // typescript-eslint recommends disabling no-undef on TS projects
      'no-undef': 'off'
    }
  },
  {
    files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        extraFileExtensions: ['.svelte'],
        parser: ts.parser,
        svelteConfig
      }
    },
    rules: {
      // Single-route static site: every <a href> is a hash fragment or an
      // external URL, which SvelteKit's resolve() does not apply to.
      'svelte/no-navigation-without-resolve': ['error', { ignoreLinks: true }]
    }
  }
);
