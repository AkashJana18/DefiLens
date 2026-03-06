import { HeliusAssetsResult } from '#src/types/portfolio'

const HELIUS_URL = 'https://mainnet.helius-rpc.com'
const FILE_TAG = '[src/lib/helius.ts]'
const PAGE_LIMITS = [200, 100, 50, 25] as const

type JsonRpcResponse<T> = {
  result?: T
  error?: {
    code: number
    message: string
  }
}

function getHeliusApiKey() {
  const key = process.env.EXPO_PUBLIC_HELIUS_API_KEY
  if (!key) {
    throw new Error('Missing EXPO_PUBLIC_HELIUS_API_KEY')
  }
  return key
}

export async function getAssetsByOwner(ownerAddress: string): Promise<HeliusAssetsResult> {
  const apiKey = getHeliusApiKey()

  let cursor: string | undefined
  const items = []
  let nativeBalance: HeliusAssetsResult['nativeBalance']
  let preferredLimit: number = PAGE_LIMITS[0]

  for (let page = 0; page < 15; page += 1) {
    const limitsForPage = [preferredLimit, ...PAGE_LIMITS.filter((value) => value !== preferredLimit)]
    let pageResult: HeliusAssetsResult | undefined

    for (const limit of limitsForPage) {
      console.log(`${FILE_TAG} RPC request getAssetsByOwner`, {
        ownerAddress,
        page: page + 1,
        limit,
        hasCursor: Boolean(cursor),
      })

      const response = await fetch(`${HELIUS_URL}/?api-key=${apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          jsonrpc: '2.0',
          id: `defilens-${page}`,
          method: 'getAssetsByOwner',
          params: {
            ownerAddress,
            page: page + 1,
            limit,
            cursor,
            displayOptions: {
              showFungible: true,
              showNativeBalance: true,
            },
          },
        }),
      })

      console.log(`${FILE_TAG} RPC response getAssetsByOwner`, {
        page: page + 1,
        limit,
        status: response.status,
      })

      if (!response.ok) {
        throw new Error(`Helius request failed: ${response.status}`)
      }

      const json = (await response.json()) as JsonRpcResponse<HeliusAssetsResult>
      if (json.error) {
        console.log(`${FILE_TAG} RPC error getAssetsByOwner`, {
          page: page + 1,
          limit,
          code: json.error.code,
          message: json.error.message,
        })

        if (/response is too big/i.test(json.error.message)) {
          continue
        }

        throw new Error(json.error.message)
      }

      pageResult = json.result
      preferredLimit = limit
      break
    }

    if (!pageResult) {
      throw new Error('Helius RPC error: Response is too big for supported page limits.')
    }

    items.push(...pageResult.items)
    nativeBalance = pageResult.nativeBalance ?? nativeBalance
    cursor = pageResult.cursor

    console.log(`${FILE_TAG} RPC page merged`, {
      page: page + 1,
      fetched: pageResult.items.length,
      totalItems: items.length,
      hasNextCursor: Boolean(cursor),
    })

    if (!cursor) {
      break
    }
  }

  return {
    items,
    cursor,
    nativeBalance,
  }
}
