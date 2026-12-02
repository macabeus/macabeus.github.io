<script lang="ts">
  import FilterableWorks from '#lib/components/FilterableWorks.svelte'
  import WorkList from '#lib/components/WorkList.svelte'
  import papers from '#lib/contents/papers.ts'
  import posts from '#lib/contents/posts.ts'
</script>

<article>
  <h1>Posts</h1>

  <FilterableWorks works={posts} />
</article>

<article>
  <h1>Papers</h1>

  <WorkList works={papers} />
</article>
