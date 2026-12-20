import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

import { tenantApi } from '../api/endpoints'

/** Which school owns the address in the browser's bar? Asked once per load.
 * `null` means "nobody": this is the shared portal host, so the school comes
 * from the URL path instead. */
export function useHostSchool() {
  return useQuery({
    queryKey: ['host-school', window.location.host],
    queryFn: async () => {
      try {
        return (await tenantApi.resolve(window.location.host)).school
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 404) return null
        throw error
      }
    },
    staleTime: Infinity,
    retry: 1,
  })
}
