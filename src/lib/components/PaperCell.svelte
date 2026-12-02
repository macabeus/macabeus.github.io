<script lang="ts">
  import ExternalLink from '#lib/components/ExternalLink.svelte'
  import WorkCell from '#lib/components/WorkCell.svelte'
  import type { Paper } from '#lib/types.ts'

  let { paper }: { paper: Paper } = $props()
</script>

<WorkCell
  title={paper.title}
  link={paper.paperLink}
  date={paper.date}
  topics={paper.topics}
  tech={paper.tech}
  subject={paper.subject}
  self={paper}
>
  <p class="notes">
    At <ExternalLink href={paper.eventLink}>{paper.eventName}</ExternalLink>
  </p>
</WorkCell>
