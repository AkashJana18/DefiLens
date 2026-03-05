import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchNormalizedPortfolio } from '../lib/portfolio'
import { usePortfolioStore } from '../store/portfolioStore'

export function usePortfolio(walletAddress: string | null) {
  const setPortfolio = usePortfolioStore((state) => state.setPortfolio)
  const setLoading = usePortfolioStore((state) => state.setLoading)
  const clearPortfolio = usePortfolioStore((state) => state.clearPortfolio)

  const query = useQuery({
    queryKey: ['portfolio', walletAddress],
    queryFn: () => fetchNormalizedPortfolio(walletAddress!),
    enabled: Boolean(walletAddress),
  })

  useEffect(() => {
    setLoading(query.isLoading || query.isFetching)
  }, [query.isLoading, query.isFetching, setLoading])

  useEffect(() => {
    if (!walletAddress) {
      clearPortfolio()
      return
    }

    if (query.data) {
      setPortfolio(query.data.assets, query.data.totalValueUSD)
    }
  }, [walletAddress, query.data, setPortfolio, clearPortfolio])

  useEffect(() => {
    if (query.isError) {
      clearPortfolio()
    }
  }, [query.isError, clearPortfolio])

  return query
}
