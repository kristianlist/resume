<script lang="ts">
  import { TimelineItem } from 'flowbite-svelte';
  import type { Snippet } from 'svelte';
  import Tag from '../tag.svelte';
  import { CalendarWeekSolid } from 'flowbite-svelte-icons';
  import { getTranslate, getTolgee } from '@tolgee/svelte';

  const { t } = getTranslate();
  const tolgee = getTolgee(['language']);
  const dateOptions: Intl.DateTimeFormatOptions = { month: 'short', year: 'numeric' };

  let {
    title,
    from,
    to = null,
    skills = [],
    children
  }: {
    title: string;
    from: Date;
    to?: Date | null;
    skills?: string[];
    children?: Snippet;
  } = $props();

  const language = $derived($tolgee.getLanguage());
  const _date = $derived(
    from.toLocaleString(language, dateOptions) +
      ' - ' +
      (to ? to.toLocaleString(language, dateOptions) : $t('now'))
  );
  const sortedSkills = $derived([...skills].sort());
</script>

<!-- title/date are type-required but {#if}-guarded upstream; empty strings render nothing.
     We render our own h3/time: flowbite reformats `date` through `new Date()` (breaks localized
     ranges) and indents its own h3/time relative to the v0 layout this site was styled for. -->
<TimelineItem title="" date="" isLast class="static">
  {#snippet orientationSlot()}
    <span
      class="absolute -start-3 flex h-6 w-6 items-center justify-center rounded-full bg-primary-200 dark:bg-primary-900"
    >
      <CalendarWeekSolid class="h-3 w-3 text-primary-600 dark:text-primary-400" />
    </span>
  {/snippet}
  <h3 class="mb-1 flex items-center text-lg font-semibold text-gray-900 dark:text-white">
    {title}
  </h3>
  <time
    class="mb-2 block text-sm leading-none font-normal text-gray-400 capitalize dark:text-gray-500"
  >
    {_date}
  </time>
  {@render children?.()}
  {#if sortedSkills.length}
    <div class="mt-2 flex flex-wrap gap-2 text-xs">
      {#each sortedSkills as skill (skill)}
        <Tag title={skill} />
      {/each}
    </div>
  {/if}
</TimelineItem>
