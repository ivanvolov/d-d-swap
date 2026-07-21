export interface Token {
  symbol: string
  name: string
  address: string
  decimals: number
  chainId: number
  logoUrl: string
}

const ETH_ADDRESS = '0x0000000000000000000000000000000000000000'

export const POPULAR_TOKENS: Token[] = [
  {
    symbol: 'ETH',
    name: 'Ethereum',
    address: ETH_ADDRESS,
    decimals: 18,
    chainId: 1,
    logoUrl: 'https://token-icons.s3.amazonaws.com/eth.png',
  },
  {
    symbol: 'USDC',
    name: 'USD Coin',
    address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    decimals: 6,
    chainId: 1,
    logoUrl: 'https://token-icons.s3.amazonaws.com/0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48.png',
  },
  {
    symbol: 'USDT',
    name: 'Tether',
    address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    decimals: 6,
    chainId: 1,
    logoUrl: 'https://token-icons.s3.amazonaws.com/0xdac17f958d2ee523a2206206994597c13d831ec7.png',
  },
  {
    symbol: 'WBTC',
    name: 'Wrapped Bitcoin',
    address: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
    decimals: 8,
    chainId: 1,
    logoUrl: 'https://token-icons.s3.amazonaws.com/0x2260fac5e5542a773aa44fbcfedf7c193bc2c599.png',
  },
  {
    symbol: 'DAI',
    name: 'Dai Stablecoin',
    address: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
    decimals: 18,
    chainId: 1,
    logoUrl: 'https://token-icons.s3.amazonaws.com/0x6b175474e89094c44da98b954eedeac495271d0f.png',
  },
  {
    symbol: 'WETH',
    name: 'Wrapped Ether',
    address: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
    decimals: 18,
    chainId: 1,
    logoUrl: 'https://token-icons.s3.amazonaws.com/eth.png',
  },
  {
    symbol: 'UNI',
    name: 'Uniswap',
    address: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984',
    decimals: 18,
    chainId: 1,
    logoUrl: 'https://token-icons.s3.amazonaws.com/0x1f9840a85d5af5bf1d1762f925bdaddc4201f984.png',
  },
  {
    symbol: 'LINK',
    name: 'Chainlink',
    address: '0x514910771AF9Ca656af840dff83E8264EcF986CA',
    decimals: 18,
    chainId: 1,
    logoUrl: 'https://token-icons.s3.amazonaws.com/0x514910771af9ca656af840dff83e8264ecf986ca.png',
  },
  // --- Base (chainId 8453) ---
  {
    symbol: 'ETH',
    name: 'Ethereum',
    address: ETH_ADDRESS,
    decimals: 18,
    chainId: 8453,
    logoUrl: 'https://token-icons.s3.amazonaws.com/eth.png',
  },
  {
    symbol: 'USDC',
    name: 'USD Coin',
    address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
    decimals: 6,
    chainId: 8453,
    logoUrl: 'https://token-icons.s3.amazonaws.com/0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48.png',
  },
  {
    symbol: 'WETH',
    name: 'Wrapped Ether',
    address: '0x4200000000000000000000000000000000000006',
    decimals: 18,
    chainId: 8453,
    logoUrl: 'https://token-icons.s3.amazonaws.com/eth.png',
  },
  {
    symbol: 'DAI',
    name: 'Dai Stablecoin',
    address: '0x50c5725949A6F0c72E6C4a641F24049A917DB0Cb',
    decimals: 18,
    chainId: 8453,
    logoUrl: 'https://token-icons.s3.amazonaws.com/0x6b175474e89094c44da98b954eedeac495271d0f.png',
  },
  // --- Arbitrum (chainId 42161) ---
  {
    symbol: 'ETH',
    name: 'Ethereum',
    address: ETH_ADDRESS,
    decimals: 18,
    chainId: 42161,
    logoUrl: 'https://token-icons.s3.amazonaws.com/eth.png',
  },
  {
    symbol: 'USDC',
    name: 'USD Coin',
    address: '0xaf88d065e77c8cC2239327C5EDb3A432268e5831',
    decimals: 6,
    chainId: 42161,
    logoUrl: 'https://token-icons.s3.amazonaws.com/0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48.png',
  },
  {
    symbol: 'WETH',
    name: 'Wrapped Ether',
    address: '0x82aF49447D8a07e3bd95BD0d56f35241523fBab1',
    decimals: 18,
    chainId: 42161,
    logoUrl: 'https://token-icons.s3.amazonaws.com/eth.png',
  },
  {
    symbol: 'DAI',
    name: 'Dai Stablecoin',
    address: '0xDA10009cBd5D07dd0CeCc66161FC93D7c9000da1',
    decimals: 18,
    chainId: 42161,
    logoUrl: 'https://token-icons.s3.amazonaws.com/0x6b175474e89094c44da98b954eedeac495271d0f.png',
  },
  // --- Optimism (chainId 10) ---
  {
    symbol: 'ETH',
    name: 'Ethereum',
    address: ETH_ADDRESS,
    decimals: 18,
    chainId: 10,
    logoUrl: 'https://token-icons.s3.amazonaws.com/eth.png',
  },
  {
    symbol: 'USDC',
    name: 'USD Coin',
    address: '0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85',
    decimals: 6,
    chainId: 10,
    logoUrl: 'https://token-icons.s3.amazonaws.com/0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48.png',
  },
  {
    symbol: 'WETH',
    name: 'Wrapped Ether',
    address: '0x4200000000000000000000000000000000000006',
    decimals: 18,
    chainId: 10,
    logoUrl: 'https://token-icons.s3.amazonaws.com/eth.png',
  },
  {
    symbol: 'DAI',
    name: 'Dai Stablecoin',
    address: '0xDA10009cBd5D07dd0CeCc66161FC93D7c9000da1',
    decimals: 18,
    chainId: 10,
    logoUrl: 'https://token-icons.s3.amazonaws.com/0x6b175474e89094c44da98b954eedeac495271d0f.png',
  },
  // --- Polygon (chainId 137) ---
  {
    symbol: 'POL',
    name: 'Polygon',
    address: ETH_ADDRESS,
    decimals: 18,
    chainId: 137,
    logoUrl: 'https://token-icons.s3.amazonaws.com/0x0d500b1d8e8ef31e21c99d1db9a6444d3adf1270.png',
  },
  {
    symbol: 'USDC',
    name: 'USD Coin',
    address: '0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359',
    decimals: 6,
    chainId: 137,
    logoUrl: 'https://token-icons.s3.amazonaws.com/0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48.png',
  },
  {
    symbol: 'WETH',
    name: 'Wrapped Ether',
    address: '0x7ceB23fD6bC0adD59E62ac25578270cFf1b9f619',
    decimals: 18,
    chainId: 137,
    logoUrl: 'https://token-icons.s3.amazonaws.com/eth.png',
  },
  {
    symbol: 'DAI',
    name: 'Dai Stablecoin',
    address: '0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063',
    decimals: 18,
    chainId: 137,
    logoUrl: 'https://token-icons.s3.amazonaws.com/0x6b175474e89094c44da98b954eedeac495271d0f.png',
  },
]

export const CHAIN_NAMES: Record<number, string> = {
  1: 'Ethereum',
  8453: 'Base',
  42161: 'Arbitrum',
  10: 'Optimism',
  137: 'Polygon',
}

const BLOCK_EXPLORERS: Record<number, string> = {
  1: 'https://etherscan.io',
  8453: 'https://basescan.org',
  42161: 'https://arbiscan.io',
  10: 'https://optimistic.etherscan.io',
  137: 'https://polygonscan.com',
}

export function explorerTxUrl(chainId: number, txHash: string): string {
  const base = BLOCK_EXPLORERS[chainId] || BLOCK_EXPLORERS[1]
  return `${base}/tx/${txHash}`
}

export function formatTokenAmount(amount: string, decimals: number): string {
  const num = Number(amount) / 10 ** decimals
  if (num === 0) return '0'
  if (num < 0.0001) return '<0.0001'
  if (num < 1) return num.toFixed(6)
  if (num < 1000) return num.toFixed(4)
  return num.toLocaleString('en-US', { maximumFractionDigits: 2 })
}

export function parseTokenAmount(amount: string, decimals: number): string {
  const parts = amount.split('.')
  const whole = parts[0] || '0'
  const fraction = (parts[1] || '').padEnd(decimals, '0').slice(0, decimals)
  const raw = whole + fraction
  return raw.replace(/^0+/, '') || '0'
}
