<script lang="ts">
  import FilterableWorks from '#lib/components/FilterableWorks.svelte'
  import talks from '#lib/contents/talks.ts'
</script>

<article>
  <h1>Talks</h1>

  <FilterableWorks works={talks} />
</article>
