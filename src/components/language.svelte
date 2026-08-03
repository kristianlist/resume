<script lang="ts">
  import { Dropdown, DropdownItem, ToolbarButton } from 'flowbite-svelte';
  import { GlobeOutline } from 'flowbite-svelte-icons';
  import Icon from '@iconify/svelte';
  import { getTolgee, getTranslate } from '@tolgee/svelte';

  const { t } = getTranslate();
  const tolgee = getTolgee(['language']);
  const locales = tolgee.value.getInitialOptions().availableLanguages ?? [];

  let dropdownOpen = $state(false);

  function handleLanguageChange(lang: string) {
    $tolgee.changeLanguage(lang);
    dropdownOpen = false;
  }
</script>

<ToolbarButton size="lg" name="Change language">
  <GlobeOutline class="h-5 w-5" />
</ToolbarButton>
<Dropdown simple bind:isOpen={dropdownOpen}>
  {#each locales as lang (lang)}
    <DropdownItem
      onclick={() => handleLanguageChange(lang)}
      class="flex flex-row items-center justify-between gap-2 px-4 py-2"
    >
      <Icon icon="circle-flags:{lang}" />
      <span>
        {$t(`language.${lang}`)}
      </span>
    </DropdownItem>
  {/each}
</Dropdown>
