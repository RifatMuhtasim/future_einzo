import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

import { tenantApi } from '../api/endpoints'
import { rememberHostSlug } from './warmup'

/** Which school owns the address in the browser's bar? Asked once per load.
 * `null` means "nobody": this is the shared portal host, so the school comes
 * from the URL path instead. */
export function useHostSchool() {
  return useQuery({
    queryKey: ['host-school', window.location.host],
    queryFn: async () => {
      try {
        const school = (await tenantApi.resolve(window.location.host)).school
        rememberHostSlug(school.slug)
        return school
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) {
          rememberHostSlug(null)
          return null
        }
        throw error
      }
    },
    staleTime: Infinity,
    retry: 1,
  })
}
