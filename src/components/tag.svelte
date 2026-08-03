<script lang="ts">
  let { title }: { title: string } = $props();
</script>

<span
  class="rounded-xl bg-accent-500 px-3 py-0.5 text-primary-50 dark:bg-accent-300 dark:text-primary-950"
>
  {title}
</span>
