'use client'

import { useState, useCallback } from 'react'
import { useAccount, useWalletClient } from 'wagmi'
import { OpenSeaSDK, Chain } from 'opensea-js'
import { ethers } from 'ethers'

declare global {
  interface Window {
    ethereum?: any
  }
}

interface OrderData {
  orderId: string
  price: number
  priceBase: number
  priceUSD: number
  standard: string
  expirationTime: number | null
  paymentToken: string
  maker: string
}

interface BuyNFTParams {
  contractAddress: string
  tokenId: string
  orderData?: OrderData | null
}

export function useBuyNFT() {
  const { address, isConnected } = useAccount()
  const { data: walletClient } = useWalletClient()
  const [isLoading, setIsLoading] = useState(false)
  const [isConfirming, setIsConfirming] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [txHash, setTxHash] = useState<`0x${string}` | null>(null)

  const buyNFT = useCallback(async ({ contractAddress, tokenId, orderData }: BuyNFTParams) => {
    if (!isConnected || !address || !walletClient) {
      setError('Wallet not connected')
      return { success: false, error: 'Wallet not connected' }
    }

    setIsLoading(true)
    setIsConfirming(false)
    setIsSuccess(false)
    setError(null)
    setTxHash(null)

    try {
      // Check if the order is from Element Market (not OpenSea/Seaport)
      const standard = orderData?.standard?.toLowerCase() || ''
      const isElementOrder = standard.includes('element')
      const isSeaportOrder = standard.includes('seaport') || standard.includes('opensea')

      console.log('Order standard:', orderData?.standard, 'isElement:', isElementOrder, 'isSeaport:', isSeaportOrder)
      console.log('Order ID:', orderData?.orderId)

      // For Element Market orders, redirect to Element
      if (isElementOrder && !isSeaportOrder) {
        const elementUrl = `https://element.market/assets/polygon/${contractAddress}/${tokenId}`
        window.open(elementUrl, '_blank')
        setIsLoading(false)
        return { success: true, redirected: true, message: 'Redirected to Element Market' }
      }

      // Get the provider from window.ethereum (MetaMask or other injected wallet)
      if (!window.ethereum) {
        throw new Error('No wallet provider found. Please install MetaMask.')
      }

      // Create ethers provider and signer from the injected wallet
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()

      console.log('Signer address:', await signer.getAddress())

      // For OpenSea/Seaport orders, use OpenSea SDK with the SIGNER (not provider)
      // The SDK needs a signer to execute transactions
      const openseaSDK = new OpenSeaSDK(signer as any, {
        chain: Chain.Polygon,
        apiKey: process.env.NEXT_PUBLIC_OPENSEA_API_KEY,
      })

      let orderToFulfill

      // If we have an order ID (hash) from Element's data, try to get the order directly
      if (orderData?.orderId && isSeaportOrder) {
        console.log('Fetching order by hash:', orderData.orderId)
        try {
          const order = await openseaSDK.api.getOrder({
            orderHash: orderData.orderId,
            side: 'ask', // listing (sell order)
          })
          console.log('Order fetched by hash:', order)
          if (order) {
            orderToFulfill = order
          }
        } catch (orderErr) {
          console.log('Could not fetch order by hash, trying getNFTListings...', orderErr)
        }
      }

      // Fallback: try fetching listings by contract/tokenId
      if (!orderToFulfill) {
        console.log('Fetching OpenSea listings for:', contractAddress, tokenId)
        const { listings } = await openseaSDK.api.getNFTListings(
          contractAddress,
          tokenId,
          10,
          undefined,
        )
        console.log('OpenSea listings found:', listings?.length || 0, listings)

        if (listings && listings.length > 0) {
          orderToFulfill = listings[0]
        }
      }

      if (!orderToFulfill) {
        throw new Error('No active listings found for this NFT on OpenSea')
      }

      console.log('Order to fulfill:', orderToFulfill)
      setIsConfirming(true)

      // Fulfill the order
      const transactionHash = await openseaSDK.fulfillOrder({
        order: orderToFulfill,
        accountAddress: address,
      })

      setTxHash(transactionHash as `0x${string}`)
      setIsSuccess(true)
      return { success: true, hash: transactionHash }

    } catch (err: any) {
      console.error('Buy NFT error:', err)
      const errorMessage = err?.message || 'Transaction failed'
      setError(errorMessage)
      return { success: false, error: errorMessage }
    } finally {
      setIsLoading(false)
      setIsConfirming(false)
    }
  }, [address, isConnected, walletClient])

  const reset = useCallback(() => {
    setIsLoading(false)
    setIsConfirming(false)
    setIsSuccess(false)
    setError(null)
    setTxHash(null)
  }, [])

  return {
    buyNFT,
    isLoading,
    isConfirming,
    isSuccess,
    error,
    txHash,
    reset
  }
}
