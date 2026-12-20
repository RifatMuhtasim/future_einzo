import { useEffect } from 'react'

const PLATFORM = 'Future Einzo'

/** Sets the browser tab title, so a parent with two schools' tabs open can tell
 * them apart. Restores the platform title when the page unmounts. */
export function useDocumentTitle(title: string | null | undefined) {
  useEffect(() => {
    if (!title) return
    document.title = title
    return () => {
      document.title = PLATFORM
    }
  }, [title])
}
