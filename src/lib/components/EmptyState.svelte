<script lang="ts">
  import NoSearchResult from '#lib/svgs/NoSearchResult.svelte'
</script>

<style>
  figure {
    margin: 0;
    text-align: center;
  }

  figcaption {
    margin-top: 1rem;
    font-size: 1rem;
    color: var(--text-color);
  }
</style>

<figure>
  <NoSearchResult />

  <figcaption>No result. Try removing one of the enabled filters</figcaption>
</figure>
