import { FileText, Calendar, Shield } from 'lucide-react'

// Mock history data
const mockHistory = [
  {
    id: 1,
    fileName: 'contract_deliverable.pdf',
    hash: 'a1b2c3d4e5f6...',
    blockchain: 'bitcoin',
    transactionId: 'tx123abc456...',
    timestamp: '2024-01-15T10:30:00Z',
    fileSize: 245760
  },
  {
    id: 2,
    fileName: 'design_mockup.png',
    hash: 'f6e5d4c3b2a1...',
    blockchain: 'ethereum',
    transactionId: '0x789xyz012...',
    timestamp: '2024-01-14T15:45:00Z',
    fileSize: 1048576
  },
]

export default function HistoryList() {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-lg font-semibold mb-4">Notarization History</h3>
      
      {mockHistory.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <Shield className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p>No documents notarized yet</p>
        </div>
      ) : (
        <div className="space-y-4">
          {mockHistory.map((record) => (
            <div
              key={record.id}
              className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <FileText className="w-5 h-5 text-purple-600 mt-1" />
                  <div>
                    <p className="font-medium text-gray-900">{record.fileName}</p>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                      <span className="flex items-center space-x-1">
                        <Shield className="w-4 h-4" />
                        <span>{record.blockchain.toUpperCase()}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(record.timestamp).toLocaleDateString()}</span>
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1 font-mono">
                      TX: {record.transactionId.slice(0, 12)}...
                    </p>
                  </div>
                </div>
                <button className="px-3 py-1 text-sm bg-purple-600 text-white rounded hover:bg-purple-700">
                  Verify
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
