'use client'

import { useWeb3 } from '../contexts/Web3Context'

export default function Web3Info() {
  const { account, chainId, isConnected } = useWeb3()

  if (!isConnected) {
    return (
      <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Web3 Information</h3>
        <p className="text-gray-600 dark:text-gray-400">
          Connect your wallet to view Web3 information
        </p>
      </div>
    )
  }

  return (
    <div className="p-6 bg-gray-100 dark:bg-gray-800 rounded-lg">
      <h3 className="text-lg font-semibold mb-4">Web3 Information</h3>
      <div className="space-y-3">
        <div>
          <span className="font-medium">Account:</span>
          <p className="text-sm text-gray-600 dark:text-gray-400 font-mono">
            {account}
          </p>
        </div>
        <div>
          <span className="font-medium">Chain ID:</span>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {chainId}
          </p>
        </div>
        <div>
          <span className="font-medium">Network:</span>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {chainId === 1 ? 'Ethereum Mainnet' : 
             chainId === 5 ? 'Goerli Testnet' :
             chainId === 11155111 ? 'Sepolia Testnet' :
             chainId === 137 ? 'Polygon' :
             chainId === 56 ? 'BSC' :
             'Unknown Network'}
          </p>
        </div>
      </div>
    </div>
  )
}
