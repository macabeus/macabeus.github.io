<script lang="ts" generics="T">
  import type { Snippet } from 'svelte'

  // A compact list with the dates in their own column, such as the events of a talk or the episodes of a show
  let { items, date, children }: {
    items: T[],
    date: (item: T) => string | undefined,
    children: Snippet<[T]>,
  } = $props()
</script>

<style>
  ul {
    list-style: none;
    padding: 0;
  }

  li {
    display: grid;
    grid-template-columns: 6.5em 1fr;
    column-gap: 0.75rem;
  }

  time {
    font-variant-numeric: tabular-nums;
    opacity: 0.8;
  }
</style>

<ul class="notes">
  <!-- The items are static content, so each one is its own key -->
  {#each items as item (item)}
    {@const itemDate = date(item)}
    <li>
      {#if itemDate}<time datetime={itemDate}>{itemDate}</time>{:else}<span></span>{/if}
      <div>{@render children(item)}</div>
    </li>
  {/each}
</ul>
