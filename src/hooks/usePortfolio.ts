import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchNormalizedPortfolio } from '#src/lib/portfolio'
import { usePortfolioStore } from '#src/store/portfolioStore'

export function usePortfolio(walletAddress: string | null, shouldFetch: boolean) {
  const setPortfolio = usePortfolioStore((state) => state.setPortfolio)
  const setLoading = usePortfolioStore((state) => state.setLoading)
  const clearPortfolio = usePortfolioStore((state) => state.clearPortfolio)

  const query = useQuery({
    queryKey: ['portfolio', walletAddress],
    queryFn: () => fetchNormalizedPortfolio(walletAddress!),
    enabled: Boolean(walletAddress && shouldFetch),
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchOnMount: false,
    retry: false,
  })

  useEffect(() => {
    setLoading(query.isLoading || query.isFetching)
  }, [query.isLoading, query.isFetching, setLoading])

  useEffect(() => {
    if (!walletAddress || !shouldFetch) {
      clearPortfolio()
      return
    }

    if (query.data) {
      setPortfolio(query.data.assets, query.data.totalValueUSD)
    }
  }, [walletAddress, shouldFetch, query.data, setPortfolio, clearPortfolio])

  useEffect(() => {
    if (query.isError) {
      clearPortfolio()
    }
  }, [query.isError, clearPortfolio])

  return query
}
