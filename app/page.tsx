import WalletButton from './components/WalletButton'
import Web3Info from './components/Web3Info'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Next.js DApp
          </h1>
          <WalletButton />
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Welcome to{' '}
            <span className="text-blue-600 dark:text-blue-400">Web3</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            A modern Next.js application with Ethereum integration using ethers.js
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <Web3Info />
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold mb-4">Features</h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-300">
              <li>✅ Wallet connection with MetaMask</li>
              <li>✅ Account and network information</li>
              <li>✅ TypeScript support</li>
              <li>✅ Modern UI with Tailwind CSS</li>
              <li>✅ Responsive design</li>
              <li>✅ Dark mode support</li>
            </ul>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold mb-3">Ethers.js</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Complete Ethereum library for interacting with the blockchain
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold mb-3">Next.js 14</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Latest Next.js with App Router for optimal performance
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <h3 className="text-lg font-semibold mb-3">TypeScript</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Full type safety for better development experience
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
