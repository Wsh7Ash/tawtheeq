import { useState } from 'react'
import FileDropZone from './components/FileDropZone'
import BlockchainSelector from './components/BlockchainSelector'
import CertificateViewer from './components/CertificateViewer'
import HistoryList from './components/HistoryList'
import { Hash, Shield, Clock } from 'lucide-react'

function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [hashResult, setHashResult] = useState<any>(null)
  const [anchorResult, setAnchorResult] = useState<any>(null)
  const [selectedBlockchain, setSelectedBlockchain] = useState<'bitcoin' | 'ethereum' | 'iota'>('bitcoin')
  const [showHistory, setShowHistory] = useState(false)

  const handleFileSelect = (file: File) => {
    setSelectedFile(file)
    setHashResult(null)
    setAnchorResult(null)
  }

  const handleHash = async () => {
    if (!selectedFile) return
    
    // Hash the file (in production, this would use the main process)
    const hash = await hashFile(selectedFile)
    setHashResult(hash)
  }

  const handleAnchor = async () => {
    if (!hashResult) return
    
    // Anchor to blockchain (in production, this would use the main process)
    const result = await anchorToBlockchain({
      hash: hashResult.hash,
      blockchain: selectedBlockchain,
      metadata: {
        fileName: selectedFile.name,
        description: 'Document notarization'
      }
    })
    setAnchorResult(result)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Tawtheeq</h1>
                <p className="text-sm text-gray-600">Blockchain Document Notarization</p>
              </div>
            </div>
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
            >
              <Clock className="w-5 h-5" />
              <span>{showHistory ? 'New' : 'History'}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {showHistory ? (
          <HistoryList />
        ) : (
          <div className="space-y-6">
            <FileDropZone onFileSelect={handleFileSelect} selectedFile={selectedFile} />
            
            {selectedFile && (
              <>
                <div className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-lg font-semibold mb-4">Hash File</h3>
                  <button
                    onClick={handleHash}
                    className="flex items-center space-x-2 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    <Hash className="w-5 h-5" />
                    <span>Generate SHA-256 Hash</span>
                  </button>
                  
                  {hashResult && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600">Hash:</p>
                      <p className="font-mono text-sm break-all">{hashResult.hash}</p>
                      <p className="text-sm text-gray-600 mt-2">File Size: {hashResult.fileSize} bytes</p>
                    </div>
                  )}
                </div>

                {hashResult && (
                  <>
                    <BlockchainSelector
                      selected={selectedBlockchain}
                      onSelect={setSelectedBlockchain}
                    />
                    
                    <div className="bg-white rounded-xl shadow-lg p-6">
                      <h3 className="text-lg font-semibold mb-4">Anchor to Blockchain</h3>
                      <button
                        onClick={handleAnchor}
                        className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <Shield className="w-5 h-5" />
                        <span>Anchor to {selectedBlockchain.toUpperCase()}</span>
                      </button>
                      
                      {anchorResult && (
                        <CertificateViewer result={anchorResult} />
                      )}
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

// Mock functions (in production, these would use IPC)
async function hashFile(file: File): Promise<any> {
  const buffer = await file.arrayBuffer()
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
  
  return {
    hash: hashHex,
    fileSize: file.size,
    fileName: file.name,
    algorithm: 'SHA-256'
  }
}

async function anchorToBlockchain(data: any): Promise<any> {
  // Simulate blockchain anchoring
  return {
    transactionId: Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
    blockchain: data.blockchain,
    timestamp: new Date().toISOString(),
    blockHeight: Math.floor(Math.random() * 1000000),
    cost: data.blockchain === 'bitcoin' ? 0.00001 : data.blockchain === 'ethereum' ? 0.001 : 0
  }
}

export default App
