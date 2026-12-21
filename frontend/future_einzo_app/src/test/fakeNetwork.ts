import { AxiosError, type InternalAxiosRequestConfig } from 'axios'

import { apiClient } from '../api/client'

export type Reply =
  | { status: number; data?: unknown; headers?: Record<string, string> }
  | 'network-error'

/** Replaces only the network under the real client: its token storage,
 * Authorization header and 401 handling all run for real. Every request is
 * recorded; `reply` decides the answer. */
export function fakeNetwork(reply: (config: InternalAxiosRequestConfig) => Reply) {
  const seen: InternalAxiosRequestConfig[] = []
  apiClient.defaults.adapter = async (config) => {
    seen.push(config)
    const answer = reply(config)
    if (answer === 'network-error') throw new AxiosError('Network Error', 'ERR_NETWORK', config)
    const response = {
      data: answer.data,
      status: answer.status,
      statusText: String(answer.status),
      headers: answer.headers ?? {},
      config,
    }
    if (answer.status >= 400) {
      throw new AxiosError(`HTTP ${answer.status}`, 'ERR_BAD_RESPONSE', config, undefined, response)
    }
    return response
  }
  return seen
}

/** The JSON body a request carried. */
export const bodyOf = (config: InternalAxiosRequestConfig): Record<string, unknown> =>
  JSON.parse(String(config.data))

export const path = (config: InternalAxiosRequestConfig) => config.url ?? ''
