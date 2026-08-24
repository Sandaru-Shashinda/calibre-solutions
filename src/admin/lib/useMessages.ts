import { useCallback, useEffect, useState } from 'react'
import * as adminApi from './adminApi'
import { ApiRequestError } from '../../lib/apiClient'
import { useAdminAuth } from './authContext'
import type { MessageListPage, MessageListParams } from '../types'

interface UseMessagesResult {
  data: MessageListPage | null
  /** True while any fetch is in flight, including a background refresh. */
  loading: boolean
  error: string
  refresh: () => void
}

/**
 * Loads a page of the inbox and refetches whenever the filters change.
 *
 * The previous page stays on screen during a refetch — only the very first load
 * has nothing to show — so changing a filter or marking a message read doesn't
 * blank the list out and jump the scroll position.
 */
export function useMessages({ status, search, page }: MessageListParams): UseMessagesResult {
  const { handleExpiredSession } = useAdminAuth()

  const [data, setData] = useState<MessageListPage | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadToken, setReloadToken] = useState(0)

  const refresh = useCallback(() => setReloadToken((token) => token + 1), [])

  useEffect(() => {
    // Guards against a slow earlier request resolving after a newer one and
    // overwriting the fresher results.
    let active = true

    setLoading(true)

    adminApi
      .listMessages({ status, search, page })
      .then((result) => {
        if (!active) return
        setData(result)
        setError('')
      })
      .catch((caught: unknown) => {
        if (!active) return

        if (caught instanceof ApiRequestError && caught.isUnauthorized) {
          // The cookie expired mid-session; bounce to the login screen.
          handleExpiredSession()
          return
        }

        setError(
          caught instanceof ApiRequestError ? caught.message : 'Could not load messages.',
        )
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [status, search, page, reloadToken, handleExpiredSession])

  return { data, loading, error, refresh }
}
