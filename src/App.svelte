<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import p5 from 'p5';
  import { Sketch } from './lib/sketch'; // la tua funzione p5

  let container: HTMLDivElement;
  let p5Instance: p5;

  onMount(() => {
    p5Instance = new p5(Sketch, container);
  });

  onDestroy(() => {
    p5Instance.remove();
  });
</script>

<div bind:this={container} style="width: 100%; height: 100%;"></div>
