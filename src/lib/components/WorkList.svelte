<script lang="ts">
  import WorkCell from '#lib/components/WorkCell.svelte'
  import type { Paper, Post, Talk } from '#lib/types.ts'

  let { works }: { works: Array<Post | Paper | Talk> } = $props()
</script>

<style>
  div {
    display: flex;
    flex-direction: column;
    gap: 2.5rem;
  }
</style>

<div>
  {#each works as work (work.title)}
    <WorkCell {work} />
  {/each}
</div>
