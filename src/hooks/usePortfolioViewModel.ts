import { useMemo } from 'react'
import { usePortfolio } from '#src/hooks/usePortfolio'
import { usePortfolioStore } from '#src/store/portfolioStore'
import { useWalletStore } from '#src/store/walletStore'
import { PortfolioAsset } from '#src/types/portfolio'

type HealthStatus = 'Good' | 'Risky' | 'Critical'

type ProtocolExposureItem = {
  protocol: 'Raydium' | 'Kamino' | 'Marginfi'
  valueUSD: number
  percentage: number
}

type LPPosition = {
  protocol: string
  pair: string
  valueUSD: number
  apy: number
  rewardsUSD: number
}

type InsightItem = {
  title: string
  detail: string
  tone: 'neutral' | 'positive' | 'warning'
  action?: string
}

function makeSeed(input: string) {
  let hash = 0
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0
  }
  return hash
}

function seededFloat(seed: number, offset: number) {
  const x = Math.sin(seed + offset) * 10000
  return x - Math.floor(x)
}

function formatActivityAmount(asset: PortfolioAsset) {
  const isUsdHeavy = (asset.usdValue ?? 0) > 10_000
  const prefix = isUsdHeavy ? 'Rebalanced' : 'Added'
  return `${prefix} ${asset.symbol}`
}

export function usePortfolioViewModel() {
  const walletAddress = useWalletStore((state) => state.walletAddress)
  const isConnected = useWalletStore((state) => state.isConnected)
  const assets = usePortfolioStore((state) => state.assets)
  const totalValueFromStore = usePortfolioStore((state) => state.totalValueUSD)
  const query = usePortfolio(walletAddress, isConnected)

  const model = useMemo(() => {
    const seed = makeSeed(walletAddress ?? 'defilens')
    const sortedAssets = [...assets].sort((a, b) => (b.usdValue ?? 0) - (a.usdValue ?? 0))
    const topHoldings = sortedAssets.slice(0, 4)
    const totalValueUSD = totalValueFromStore

    const change24hPct = Number((((seededFloat(seed, 1) * 8) - 2) * 1.2).toFixed(2))

    const sparklinePoints = Array.from({ length: 24 }, (_, index) => {
      const drift = 0.5 + seededFloat(seed, index + 2) * 0.8
      const wave = Math.sin(index / 3 + seededFloat(seed, 60)) * 0.35
      return Number((drift + wave).toFixed(4))
    })

    const topWeight = totalValueUSD > 0 ? (topHoldings[0]?.usdValue ?? 0) / totalValueUSD : 0
    const concentrationPenalty = Math.round(topWeight * 42)
    const diversificationPenalty = assets.length <= 2 ? 24 : assets.length <= 4 ? 12 : 0
    const healthScore = Math.max(0, Math.min(100, 90 - concentrationPenalty - diversificationPenalty))

    let healthStatus: HealthStatus = 'Good'
    if (healthScore < 45) {
      healthStatus = 'Critical'
    } else if (healthScore < 75) {
      healthStatus = 'Risky'
    }

    const protocolWeights = [
      0.3 + seededFloat(seed, 10) * 0.2,
      0.3 + seededFloat(seed, 11) * 0.2,
      0.2 + seededFloat(seed, 12) * 0.2,
    ]
    const weightSum = protocolWeights.reduce((sum, item) => sum + item, 0)

    const baseProtocolExposure: ProtocolExposureItem[] = [
      { protocol: 'Raydium', valueUSD: (totalValueUSD * protocolWeights[0]) / weightSum, percentage: 0 },
      { protocol: 'Kamino', valueUSD: (totalValueUSD * protocolWeights[1]) / weightSum, percentage: 0 },
      { protocol: 'Marginfi', valueUSD: (totalValueUSD * protocolWeights[2]) / weightSum, percentage: 0 },
    ]

    const protocolExposure: ProtocolExposureItem[] = baseProtocolExposure.map((item) => ({
      ...item,
      percentage: totalValueUSD > 0 ? Number(((item.valueUSD / totalValueUSD) * 100).toFixed(1)) : 0,
    }))

    const lpPositions: LPPosition[] = [
      {
        protocol: 'Raydium',
        pair: 'SOL-USDC',
        valueUSD: Number((totalValueUSD * 0.18).toFixed(2)),
        apy: Number((12 + seededFloat(seed, 20) * 6).toFixed(2)),
        rewardsUSD: Number((18 + seededFloat(seed, 21) * 52).toFixed(2)),
      },
      {
        protocol: 'Orca',
        pair: 'JUP-SOL',
        valueUSD: Number((totalValueUSD * 0.11).toFixed(2)),
        apy: Number((8 + seededFloat(seed, 22) * 5).toFixed(2)),
        rewardsUSD: Number((9 + seededFloat(seed, 23) * 38).toFixed(2)),
      },
    ]

    const recentActivity = topHoldings.length
      ? topHoldings.map((asset, index) => ({
          id: `${asset.mint}-${index}`,
          title: formatActivityAmount(asset),
          detail: `${(asset.usdValue ?? 0).toFixed(2)} USD`,
          time: `${index + 1}h ago`,
        }))
      : [
          { id: 'empty-0', title: 'No on-chain activity found', detail: 'Load a wallet to populate transactions', time: 'Now' },
        ]

    const opportunities = [
      {
        id: 'opp-1',
        title: 'SOL-USDC Concentrated LP',
        subtitle: 'Raydium CLMM',
        apy: Number((11 + seededFloat(seed, 30) * 8).toFixed(2)),
        cta: 'Stake',
      },
      {
        id: 'opp-2',
        title: 'Idle USDC Yield Route',
        subtitle: 'Kamino Earn Vault',
        apy: Number((7 + seededFloat(seed, 31) * 4).toFixed(2)),
        cta: 'Optimize',
      },
    ]

    const insights: InsightItem[] = [
      {
        title: 'Risk concentration',
        detail: topWeight > 0.55 ? 'Your largest asset exceeds 55% of portfolio value.' : 'Asset concentration is within moderate range.',
        tone: topWeight > 0.55 ? 'warning' : 'neutral',
        action: 'Rebalance',
      },
      {
        title: 'Idle capital detected',
        detail: 'Part of stablecoin balance appears unallocated to active yield strategies.',
        tone: 'positive',
        action: 'Deposit',
      },
      {
        title: 'Impermanent loss watch',
        detail: 'SOL-USDC LP volatility increased in the last 24h. Monitor hedge ratio.',
        tone: 'warning',
        action: 'Withdraw',
      },
    ]

    const alerts = [
      'Impermanent loss risk elevated on SOL-USDC pool.',
      'Leverage-sensitive positions may require collateral top-up.',
    ]

    const recommendedActions = ['Deposit', 'Rebalance', 'Withdraw']

    return {
      walletAddress,
      isConnected,
      totalValueUSD,
      change24hPct,
      sparklinePoints,
      healthScore,
      healthStatus,
      topHoldings,
      recentActivity,
      protocolExposure,
      lpPositions,
      opportunities,
      insights,
      alerts,
      recommendedActions,
      query,
      hasData: assets.length > 0,
    }
  }, [assets, isConnected, query, totalValueFromStore, walletAddress])

  return model
}
