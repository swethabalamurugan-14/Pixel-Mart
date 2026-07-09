/**
 * useAssets — fetches assets from the real backend API
 *
 * Params (all optional):
 *   { category, sort, search, maxPrice, minRating, page, limit }
 *
 * Returns:
 *   { assets, total, loading, error, refetch }
 */
import { useState, useEffect, useCallback } from 'react'
import api from '../lib/api'

export function useAssets(params = {}) {
  const [assets,  setAssets]  = useState([])
  const [total,   setTotal]   = useState(0)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  const fetchAssets = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      // Build query string from params
      const query = new URLSearchParams()
      if (params.category && params.category !== 'All') query.set('category', params.category)
      if (params.sort)      query.set('sort',      params.sort)
      if (params.search)    query.set('search',    params.search)
      if (params.maxPrice)  query.set('maxPrice',  params.maxPrice)
      if (params.minRating) query.set('minRating', params.minRating)
      if (params.page)      query.set('page',      params.page)
      if (params.limit)     query.set('limit',     params.limit)

      const data = await api.get(`/assets?${query.toString()}`)
      setAssets(data.assets)
      setTotal(data.total)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    params.category, params.sort, params.search,
    params.maxPrice, params.minRating, params.page, params.limit
  ])

  useEffect(() => { fetchAssets() }, [fetchAssets])

  return { assets, total, loading, error, refetch: fetchAssets }
}
