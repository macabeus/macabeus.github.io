import { error } from '@sveltejs/kit'
import subjects from '#lib/contents/subjects.ts'
import type { SubjectId } from '#lib/types.ts'
import type { EntryGenerator, PageLoad } from './$types'

const isSubjectId = (id: string): id is SubjectId => Object.hasOwn(subjects, id)

// Prerender every subject, including any that no page links to yet
export const entries: EntryGenerator = () => Object.keys(subjects).map(id => ({ id }))

export const load: PageLoad = ({ params }) => {
  if (!isSubjectId(params.id)) {
    error(404, 'Subject not found')
  }

  return { id: params.id }
}
