import { useAccount, useBalance, useReadContract } from 'wagmi'
import { erc20Abi } from 'viem'
import type { Token } from '../config/tokens'
import { useDemo, DEMO_BALANCES } from '../config/demo'

const ETH_ADDRESS = '0x0000000000000000000000000000000000000000'

export function useTokenBalance(token: Token | null) {
  const { address } = useAccount()
  const { isDemoMode } = useDemo()

  const isNative = !token || token.address === ETH_ADDRESS

  // Native ETH balance
  const { data: nativeBalance } = useBalance({
    address,
    query: { enabled: !!address && isNative && !isDemoMode },
  })

  // ERC20 balance
  const { data: erc20Balance } = useReadContract({
    address: token?.address as `0x${string}`,
    abi: erc20Abi,
    functionName: 'balanceOf',
    args: address ? [address] : undefined,
    query: { enabled: !!address && !isNative && !!token?.address && !isDemoMode },
  })

  if (!token) return null

  // Demo mode: return fake balances
  if (isDemoMode) {
    return DEMO_BALANCES[token.address] || '0'
  }

  if (!address) return null

  if (isNative) {
    if (!nativeBalance) return null
    return formatBalance(nativeBalance.value, nativeBalance.decimals)
  }

  if (erc20Balance === undefined) return null
  return formatBalance(erc20Balance, token.decimals)
}

function formatBalance(value: bigint, decimals: number): string {
  const num = Number(value) / 10 ** decimals
  if (num === 0) return '0'
  if (num < 0.0001) return '<0.0001'
  if (num < 1) return num.toFixed(6)
  if (num < 10000) return num.toFixed(4)
  return num.toLocaleString('en-US', { maximumFractionDigits: 2 })
}
