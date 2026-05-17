import { CheckCircle, Download, Share2 } from 'lucide-react'

interface CertificateViewerProps {
  result: {
    transactionId: string
    blockchain: string
    timestamp: string
    blockHeight?: number
    cost?: number
  }
}

export default function CertificateViewer({ result }: CertificateViewerProps) {
  const handleDownload = () => {
    // Generate and download certificate
    const certificate = {
      document: 'Tawtheeq Notarization Certificate',
      transactionId: result.transactionId,
      blockchain: result.blockchain,
      timestamp: result.timestamp,
      blockHeight: result.blockHeight,
      verified: true
    }
    
    const blob = new Blob([JSON.stringify(certificate, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `certificate-${result.transactionId.slice(0, 8)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="mt-4 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border-2 border-green-200">
      <div className="flex items-center space-x-3 mb-4">
        <CheckCircle className="w-8 h-8 text-green-600" />
        <div>
          <h4 className="font-semibold text-green-900">Successfully Anchored!</h4>
          <p className="text-sm text-green-700">Your document is now immutably recorded on the blockchain</p>
        </div>
      </div>
      
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Transaction ID:</span>
          <span className="font-mono">{result.transactionId.slice(0, 16)}...</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Blockchain:</span>
          <span className="font-semibold">{result.blockchain.toUpperCase()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Timestamp:</span>
          <span>{new Date(result.timestamp).toLocaleString()}</span>
        </div>
        {result.blockHeight && (
          <div className="flex justify-between">
            <span className="text-gray-600">Block Height:</span>
            <span>{result.blockHeight.toLocaleString()}</span>
          </div>
        )}
        {result.cost !== undefined && (
          <div className="flex justify-between">
            <span className="text-gray-600">Cost:</span>
            <span>{result.cost} {result.blockchain === 'bitcoin' ? 'BTC' : result.blockchain === 'ethereum' ? 'ETH' : 'IOTA'}</span>
          </div>
        )}
      </div>
      
      <div className="flex space-x-3 mt-4">
        <button
          onClick={handleDownload}
          className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Download Certificate</span>
        </button>
        <button className="flex items-center space-x-2 px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors">
          <Share2 className="w-4 h-4" />
          <span>Share</span>
        </button>
      </div>
    </div>
  )
}
