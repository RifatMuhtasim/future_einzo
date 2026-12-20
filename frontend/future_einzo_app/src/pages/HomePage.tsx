import { useQuery } from '@tanstack/react-query'

import { apiClient } from '../api/client'

export function HomePage() {
  const backend = useQuery({
    queryKey: ['backendStatus'],
    queryFn: async () => {
      const { data } = await apiClient.get<string>('/')
      return data
    },
    retry: false,
  })

  return (
    <section>
      <h2 className="text-xl font-semibold">Future Einzo</h2>
      <p className="mt-1 text-sm text-slate-500">
        Offline-first education app. Placeholder shell — no real UI yet.
      </p>

      <div className="mt-4 rounded border p-3 text-sm">
        <p className="font-medium">Backend</p>
        <p className="text-slate-500">{import.meta.env.VITE_API_BASE_URL}</p>
        {backend.isPending && <p className="mt-1 text-slate-400">Checking…</p>}
        {backend.isError && <p className="mt-1 text-red-600">Unreachable</p>}
        {backend.isSuccess && <p className="mt-1 text-teal-700">{backend.data}</p>}
      </div>
    </section>
  )
}
