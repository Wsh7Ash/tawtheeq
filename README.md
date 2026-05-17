# Tawtheeq - Blockchain Document Notarization for Freelancers

## Overview

Tawtheeq is an open-source desktop application that generates SHA-256 hashes of files and anchors them to public blockchains (Bitcoin OP_RETURN, Ethereum, or IOTA Tangle) for immutable proof-of-existence. It provides court-admissible timestamping for freelancers in Jordan and KSA.

## Problem Statement

Freelancers in Jordan and KSA need to timestamp deliverables, contracts, and creative work for IP protection. Centralized notarization is slow and expensive. Court-admissible timestamping is lacking.

## Solution

A desktop application that:
- Generates SHA-256 hashes of files
- Anchors hashes to public blockchains
- Provides immutable proof-of-existence
- Integrates with UAE's DFSA/KSA sandbox guidelines
- Simple drag-and-drop interface like Dropbox

## Tech Stack

### Desktop App (Electron + React)
- **Electron 28** - Desktop framework
- **React 18** with TypeScript - UI
- **TailwindCSS** - Styling
- **shadcn/ui** - UI components

### Blockchain Integration
- **Bitcoin** - OP_RETURN anchoring
- **Ethereum** - Smart contract timestamping
- **IOTA** - Tangle anchoring
- **Web3.js** / **Ethers.js** - Blockchain interaction

### Backend Services
- **Node.js** - Backend server
- **Express** - API framework
- **SQLite** - Local database
- **IPFS** - Optional file storage

### Security
- **crypto** (Node.js) - SHA-256 hashing
- **Web3** - Blockchain transactions
- **Keytar** - Secure key storage

## Installation

### Prerequisites
- Node.js 18+
- npm or yarn
- Git

### Development Setup

```bash
cd tawtheeq
npm install
npm run dev
```

### Production Build

```bash
npm run build
npm run package
```

## Project Structure

```
tawtheeq/
├── src/
│   ├── main/
│   │   ├── index.ts
│   │   ├── ipc/
│   │   │   ├── blockchain.ts
│   │   │   ├── files.ts
│   │   │   └── database.ts
│   │   └── services/
│   │       ├── bitcoin.ts
│   │       ├── ethereum.ts
│   │       └── iota.ts
│   ├── renderer/
│   │   ├── App.tsx
│   │   ├── components/
│   │   │   ├── FileDropZone.tsx
│   │   │   ├── BlockchainSelector.tsx
│   │   │   ├── CertificateViewer.tsx
│   │   │   └── HistoryList.tsx
│   │   └── lib/
│   │       └── api.ts
│   └── shared/
│       └── types.ts
├── database/
│   └── schema.sql
├── contracts/
│   └── Timestamp.sol
├── package.json
└── README.md
```

## Features

### Supported Blockchains
- **Bitcoin** - OP_RETURN (80 bytes max)
- **Ethereum** - Smart contract events
- **IOTA** - Tangle transactions

### File Types Supported
- Documents (PDF, DOC, DOCX)
- Images (PNG, JPG, SVG)
- Code files (JS, TS, PY, etc.)
- Archives (ZIP, TAR)
- Any file type

### Proof Generation
- SHA-256 hash
- Blockchain transaction ID
- Timestamp
- Merkle proof (for batch operations)
- Verifiable certificate

## API Documentation

### Hash File

**POST** `/api/hash`

```json
{
  "filePath": "/path/to/file.pdf"
}
```

**Response:**

```json
{
  "hash": "a1b2c3d4...",
  "fileSize": 1024,
  "fileName": "file.pdf"
}
```

### Anchor to Blockchain

**POST** `/api/anchor`

```json
{
  "hash": "a1b2c3d4...",
  "blockchain": "bitcoin",
  "metadata": {
    "fileName": "file.pdf",
    "description": "Contract deliverable"
  }
}
```

**Response:**

```json
{
  "transactionId": "tx123...",
  "blockchain": "bitcoin",
  "timestamp": "2024-01-15T10:30:00Z",
  "blockHeight": 789123
}
```

### Verify Proof

**POST** `/api/verify`

```json
{
  "hash": "a1b2c3d4...",
  "transactionId": "tx123...",
  "blockchain": "bitcoin"
}
```

**Response:**

```json
{
  "valid": true,
  "timestamp": "2024-01-15T10:30:00Z",
  "blockHeight": 789123,
  "confirmations": 100
}
```

## Contributing

### For Blockchain Developers
- Add support for additional blockchains
- Optimize transaction costs
- Implement batch anchoring
- Add Layer 2 solutions

### For Cryptographers
- Audit the hashing scheme
- Implement advanced cryptographic proofs
- Add zero-knowledge proofs
- Implement threshold signatures

### For UI/UX Designers
- Improve the drag-and-drop experience
- Design better certificate visualization
- Create mobile companion app
- Add accessibility features

## License

MIT License - See LICENSE file for details

## Target Countries

- **UAE** - DMCC crypto hub
- **KSA** - Regulatory sandbox
- **Jordan** - Freelancer community

## Roadmap

- [ ] Mobile app (React Native)
- [ ] Batch file processing
- [ ] Smart contract templates
- [ ] Integration with freelance platforms
- [ ] Legal verification service
- [ ] Multi-signature support

## Security Considerations

- Private keys stored securely using keytar
- Files never leave local machine (optional IPFS)
- Hash-only anchoring (no file content on blockchain)
- Transaction cost optimization
- Backup and recovery options

## Contact

- GitHub: https://github.com/Wsh7Ash/tawtheeq
- Issues: https://github.com/Wsh7Ash/tawtheeq/issues

## Acknowledgments

- Bitcoin, Ethereum, and IOTA communities
- Open-source blockchain developers
- Freelancer communities in MENA region
