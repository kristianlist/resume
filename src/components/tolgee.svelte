<script lang="ts">
  import type { Snippet } from 'svelte';
  import { TolgeeProvider, Tolgee, DevTools, FormatSimple, BackendFetch } from '@tolgee/svelte';

  let { children }: { children?: Snippet } = $props();

  // v7 generates `fallback?: undefined` from its untyped `export let fallback = undefined`,
  // but any interpolatable value is rendered (their own tests pass a string).
  const fallback = 'Loading...' as unknown as undefined;

  const tolgee = Tolgee()
    .use(DevTools())
    .use(FormatSimple())
    .use(BackendFetch({ prefix: 'https://cdn.tolg.ee/e8c7f3c8a509199f3f6cc2351d3c7f48' }))
    .init({
      language: 'da',

      // for development
      apiUrl: import.meta.env.VITE_TOLGEE_API_URL,
      apiKey: import.meta.env.VITE_TOLGEE_API_KEY,
      availableLanguages: ['da', 'en'],
      // for production
      staticData: {}
    });
</script>

<TolgeeProvider {tolgee} {fallback}>
  {@render children?.()}
</TolgeeProvider>
