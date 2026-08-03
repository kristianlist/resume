<script lang="ts">
  import { Spring } from 'svelte/motion';

  const coordinates = new Spring({ x: 0, y: 0 }, { stiffness: 0.1, damping: 0.5 });

  const onmousemove = (event: MouseEvent) => {
    coordinates.target = { x: event.x, y: event.y };
  };
</script>

<svelte:window {onmousemove} />

<div
  class="fixed top-0 left-0 -z-10 h-full w-full bg-[radial-gradient(circle_at_var(--mouse-x,_0px)_var(--mouse-y,_0px),color-mix(in_oklab,var(--color-primary-100)_90%,transparent),color-mix(in_oklab,var(--color-primary-100)_99%,transparent)_20%)] dark:bg-[radial-gradient(circle_at_var(--mouse-x,_0px)_var(--mouse-y,_0px),color-mix(in_oklab,var(--color-primary-950)_90%,transparent),color-mix(in_oklab,var(--color-primary-950)_99%,transparent)_20%)]"
  style:--mouse-x={`${coordinates.current.x}px`}
  style:--mouse-y={`${coordinates.current.y}px`}
></div>
