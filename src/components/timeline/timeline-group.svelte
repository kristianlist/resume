<script lang="ts">
  import { Heading } from 'flowbite-svelte';
  import type { Snippet } from 'svelte';

  let { title, children }: { title: string; children?: Snippet } = $props();
</script>

<div>
  <Heading tag="h3" class="mb-2 text-2xl font-bold text-secondary-400 dark:text-secondary-400">
    {title}
  </Heading>
  {@render children?.()}
</div>
