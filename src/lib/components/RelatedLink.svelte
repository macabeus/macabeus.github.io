<script lang="ts">
  import { resolve } from '$app/paths'
  import { relatedSummary } from '#lib/catalog.ts'
  import subjects from '#lib/contents/subjects.ts'
  import { getCurrentSubject, hasCurrentSubject } from '#lib/currentSubject.ts'
  import type { SubjectId } from '#lib/types.ts'

  // e.g. "More on Fluent: 1 talk · 2 projects", leading to the subject's page
  let { subject, self, prefix = 'More on' }: {
    subject: SubjectId,
    /** The work this is shown next to, so it isn't counted */
    self?: object,
    prefix?: string,
  } = $props()

  // On the subject's own page, the link would point to the page itself
  const currentSubject = hasCurrentSubject() ? getCurrentSubject() : undefined

  const summary = $derived(relatedSummary(subject, self))
</script>

{#if currentSubject?.() !== subject && summary}
  <p class="notes">
    {prefix} <a href={resolve('/subjects/[id]', { id: subject })}>{subjects[subject].title}</a>: {summary}
  </p>
{/if}
