import { createContext, useContext } from 'react'

// Well-known address (Vitalik) used as dummy swapper for quote requests
export const DEMO_WALLET = '0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045' as const

// Fake balances for demo mode
export const DEMO_BALANCES: Record<string, string> = {
  '0x0000000000000000000000000000000000000000': '4.2069',      // ETH
  '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48': '10,000.00',  // USDC
  '0xdAC17F958D2ee523a2206206994597C13D831ec7': '5,000.00',    // USDT
  '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599': '0.1500',      // WBTC
  '0x6B175474E89094C44Da98b954EedeAC495271d0F': '7,500.00',    // DAI
  '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2': '2.5000',      // WETH
  '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984': '150.0000',    // UNI
  '0x514910771AF9Ca656af840dff83E8264EcF986CA': '75.0000',      // LINK
}

interface DemoContextValue {
  isDemoMode: boolean
  demoAddress: string
  toggleDemo: () => void
}

export const DemoContext = createContext<DemoContextValue>({
  isDemoMode: false,
  demoAddress: DEMO_WALLET,
  toggleDemo: () => {},
})

export const useDemo = () => useContext(DemoContext)
