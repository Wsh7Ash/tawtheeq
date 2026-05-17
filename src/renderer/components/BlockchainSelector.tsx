interface BlockchainSelectorProps {
  selected: 'bitcoin' | 'ethereum' | 'iota'
  onSelect: (blockchain: 'bitcoin' | 'ethereum' | 'iota') => void
}

const blockchains = [
  { id: 'bitcoin', name: 'Bitcoin', icon: '₿', color: 'orange', description: 'OP_RETURN anchoring' },
  { id: 'ethereum', name: 'Ethereum', icon: 'Ξ', color: 'blue', description: 'Smart contract events' },
  { id: 'iota', name: 'IOTA', icon: 'ι', color: 'teal', description: 'Tangle transactions' },
]

export default function BlockchainSelector({ selected, onSelect }: BlockchainSelectorProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold mb-4">Select Blockchain</h3>
      <div className="grid grid-cols-3 gap-4">
        {blockchains.map((blockchain) => (
          <button
            key={blockchain.id}
            onClick={() => onSelect(blockchain.id as any)}
            className={`p-6 rounded-lg border-2 transition-all ${
              selected === blockchain.id
                ? 'border-purple-600 bg-purple-50'
                : 'border-gray-200 hover:border-purple-300'
            }`}
          >
            <div className="text-center">
              <div className={`text-4xl mb-2 ${blockchain.color === 'orange' ? 'text-orange-500' : blockchain.color === 'blue' ? 'text-blue-500' : 'text-teal-500'}`}>
                {blockchain.icon}
              </div>
              <p className="font-semibold text-gray-900">{blockchain.name}</p>
              <p className="text-sm text-gray-600 mt-1">{blockchain.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
