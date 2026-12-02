import { createContext } from 'svelte'
import type { SubjectId } from '#lib/types.ts'

/** Set by a subject page, so the works on it don't link back to the page itself. A getter, to follow navigation between subjects */
export const [getCurrentSubject, setCurrentSubject, hasCurrentSubject] = createContext<() => SubjectId>()
