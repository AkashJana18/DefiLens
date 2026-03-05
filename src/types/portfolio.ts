export type PortfolioAsset = {
  mint: string
  symbol: string
  name: string
  balance: number
  decimals: number
  logo?: string
  usdValue?: number
}

export type PortfolioSnapshot = {
  assets: PortfolioAsset[]
  totalValueUSD: number
}

export type HeliusAsset = {
  id: string
  interface?: string
  burnt?: boolean
  content?: {
    metadata?: {
      name?: string
      symbol?: string
      spam?: boolean
    }
    links?: {
      image?: string
    }
  }
  token_info?: {
    balance?: number
    decimals?: number
    symbol?: string
    price_info?: {
      total_price?: number
    }
  }
}

export type HeliusAssetsResult = {
  items: HeliusAsset[]
  cursor?: string
  nativeBalance?: {
    lamports?: number
    price_per_sol?: number
  }
}
