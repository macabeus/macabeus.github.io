<script lang="ts">
  import type { Snippet } from 'svelte'

  let { pressed = $bindable(false), children }: { pressed?: boolean, children: Snippet } = $props()
</script>

<style>
  /* The .chip shape, like the topics under each work, so a filter and the tag it matches look the same */
  button {
    cursor: pointer;
    transition: all 0.2s ease-out;
  }

  button:hover {
    border-color: var(--link-color);
  }

  button:focus-visible {
    outline: 2px solid var(--link-color);
    outline-offset: 1px;
  }

  button[aria-pressed='true'] {
    border-color: var(--link-color);
    background-color: var(--link-color);
    color: #fff;
  }
</style>

<button class="chip" aria-pressed={pressed} onclick={() => { pressed = !pressed }}>
  {@render children()}
</button>
