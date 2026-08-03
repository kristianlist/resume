<script lang="ts">
  import { Timeline } from 'flowbite-svelte';
  import type { Snippet } from 'svelte';

  let { children }: { children?: Snippet } = $props();
</script>

<Timeline order="vertical" class="border-s border-dashed border-gray-200 dark:border-gray-700">
  {@render children?.()}
</Timeline>
