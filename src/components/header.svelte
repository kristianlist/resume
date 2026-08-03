<script lang="ts">
  import { DarkMode, NavHamburger, Navbar } from 'flowbite-svelte';
  import { prefersReducedMotion } from 'svelte/motion';
  import { slide } from 'svelte/transition';
  import Language from './language.svelte';
  import { getTranslate } from '@tolgee/svelte';

  const { t } = getTranslate();

  // flowbite-svelte v1's internal navbar open/close state toggles itself shut again
  // within the same click (NavUl never opens), so the mobile menu is controlled here.
  // Passing onclick to NavHamburger replaces its internal toggle.
  let menuOpen = $state(false);
  let headerElement: HTMLElement | undefined;

  const links = $derived([
    { title: $t('about'), hash: '#about' },
    { title: $t('experience'), hash: '#experience' },
    { title: $t('education'), hash: '#education' }
  ]);
</script>

<svelte:document
  onclick={(event) => {
    if (menuOpen && headerElement && !headerElement.contains(event.target as Node)) {
      menuOpen = false;
    }
  }}
  onkeydown={(event) => {
    if (menuOpen && event.key === 'Escape') {
      menuOpen = false;
    }
  }}
/>

<header bind:this={headerElement} class="fixed top-0 right-0 left-0 flex justify-end p-4">
  <Navbar class="z-20 w-fit">
    <Language />
    <DarkMode />
    <NavHamburger onclick={() => (menuOpen = !menuOpen)} />
    {#if menuOpen}
      <div
        class="absolute top-full right-0 left-0 z-50 w-full md:hidden"
        transition:slide={{ duration: prefersReducedMotion.current ? 0 : 200 }}
      >
        <ul
          class="mt-0 flex flex-col divide-gray-100 rounded-lg border border-gray-100 bg-white p-4 text-gray-700 shadow-lg dark:border-gray-700 dark:bg-gray-800 dark:text-gray-400"
        >
          {#each links as link (link.hash)}
            <li>
              <a
                href={link.hash}
                onclick={() => (menuOpen = false)}
                class="block rounded-sm py-2 ps-3 pe-4 hover:bg-gray-100 dark:hover:bg-gray-700 dark:hover:text-white"
              >
                {link.title}
              </a>
            </li>
          {/each}
        </ul>
      </div>
    {/if}
  </Navbar>
</header>
