<script lang="ts">
  import type { Snippet } from 'svelte'

  let { pressed = $bindable(false), children }: { pressed?: boolean, children: Snippet } = $props()
</script>

<style>
  button {
    outline: none;

    border-radius: 2px;
    padding: 1px 3px;

    font-size: 0.9rem;

    transition: all 0.2s ease-out;

    border: 1px solid rgba(191, 191, 191, 0.5);
    background-color: transparent;

    cursor: pointer;
  }

  button:hover {
    filter: brightness(120%);
  }

  button[aria-pressed='true'] {
    background-color: rgba(191, 191, 191, 0.5);
  }
</style>

<button aria-pressed={pressed} onclick={() => { pressed = !pressed }}>
  {@render children()}
</button>
