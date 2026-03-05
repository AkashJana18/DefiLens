import { HeliusAssetsResult } from '../types/portfolio'

const HELIUS_URL = 'https://mainnet.helius-rpc.com'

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

  for (let page = 0; page < 15; page += 1) {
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
          limit: 1000,
          cursor,
          displayOptions: {
            showFungible: true,
            showNativeBalance: true,
          },
        },
      }),
    })

    if (!response.ok) {
      throw new Error(`Helius request failed: ${response.status}`)
    }

    const json = (await response.json()) as JsonRpcResponse<HeliusAssetsResult>
    if (json.error) {
      throw new Error(json.error.message)
    }

    if (!json.result) {
      break
    }

    items.push(...json.result.items)
    nativeBalance = json.result.nativeBalance ?? nativeBalance
    cursor = json.result.cursor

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
