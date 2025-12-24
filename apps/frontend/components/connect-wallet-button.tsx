'use client'

import dynamic from 'next/dynamic'

const ConnectWalletButtonInner = dynamic(
  () => import('./connect-wallet-button-inner').then((mod) => mod.ConnectWalletButtonInner),
  {
    ssr: false,
    loading: () => (
      <button className="flex h-10 items-center rounded-xl bg-foreground text-background font-bold px-4 opacity-50">
        Connect Wallet
      </button>
    )
  }
)

export function ConnectWalletButton() {
  return <ConnectWalletButtonInner />
}
