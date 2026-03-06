import { create } from 'zustand'
import { PortfolioAsset } from '#src/types/portfolio'

type PortfolioStore = {
  assets: PortfolioAsset[]
  totalValueUSD: number
  isLoading: boolean
  setPortfolio: (assets: PortfolioAsset[], totalValueUSD: number) => void
  setLoading: (isLoading: boolean) => void
  clearPortfolio: () => void
}

export const usePortfolioStore = create<PortfolioStore>((set) => ({
  assets: [],
  totalValueUSD: 0,
  isLoading: false,
  setPortfolio: (assets, totalValueUSD) =>
    set({
      assets,
      totalValueUSD,
    }),
  setLoading: (isLoading) => set({ isLoading }),
  clearPortfolio: () =>
    set({
      assets: [],
      totalValueUSD: 0,
      isLoading: false,
    }),
}))
