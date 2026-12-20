import { useQuery } from '@tanstack/react-query'

import { pageApi } from '../../api/endpoints'

/** The public (unauthenticated) page of one school; shared by the home, login
 * and signup screens so they all show the same school identity. */
export function useSchoolPage(slug: string) {
  return useQuery({
    queryKey: ['public-page', slug],
    queryFn: () => pageApi.getPublic(slug),
    retry: false,
    staleTime: 60_000,
  })
}
