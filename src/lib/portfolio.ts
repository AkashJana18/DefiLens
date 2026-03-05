import { getAssetsByOwner } from './helius'
import { HeliusAsset, PortfolioAsset, PortfolioSnapshot } from '../types/portfolio'

const SOL_MINT = 'So11111111111111111111111111111111111111112'

function toAmount(balance: number | undefined, decimals: number | undefined) {
  if (balance === undefined || decimals === undefined) {
    return 0
  }

  return balance / 10 ** decimals
}

function isLikelySpamAsset(asset: HeliusAsset) {
  if (asset.burnt) {
    return true
  }

  return Boolean(asset.content?.metadata?.spam)
}

function normalizeTokenAsset(asset: HeliusAsset): PortfolioAsset | null {
  if (isLikelySpamAsset(asset)) {
    return null
  }

  const decimals = asset.token_info?.decimals ?? 0
  const rawBalance = asset.token_info?.balance ?? 0
  const normalizedBalance = toAmount(rawBalance, decimals)

  if (normalizedBalance <= 0) {
    return null
  }

  const symbol =
    asset.token_info?.symbol ??
    asset.content?.metadata?.symbol ??
    asset.content?.metadata?.name?.slice(0, 6) ??
    'UNKNOWN'

  return {
    mint: asset.id,
    symbol,
    name: asset.content?.metadata?.name ?? symbol,
    balance: normalizedBalance,
    decimals,
    logo: asset.content?.links?.image,
    usdValue: asset.token_info?.price_info?.total_price,
  }
}

export async function fetchNormalizedPortfolio(walletAddress: string): Promise<PortfolioSnapshot> {
  const result = await getAssetsByOwner(walletAddress)
  const assets: PortfolioAsset[] = result.items
    .filter((asset) => asset.interface === 'FungibleToken' || asset.interface === 'FungibleAsset')
    .map(normalizeTokenAsset)
    .filter((asset): asset is PortfolioAsset => Boolean(asset))

  const lamports = result.nativeBalance?.lamports ?? 0
  const solBalance = lamports / 1_000_000_000
  const solPrice = result.nativeBalance?.price_per_sol

  if (solBalance > 0) {
    assets.unshift({
      mint: SOL_MINT,
      symbol: 'SOL',
      name: 'Solana',
      balance: solBalance,
      decimals: 9,
      usdValue: solPrice ? solBalance * solPrice : undefined,
    })
  }

  const totalValueUSD = assets.reduce((total, asset) => total + (asset.usdValue ?? 0), 0)

  return {
    assets,
    totalValueUSD,
  }
}
