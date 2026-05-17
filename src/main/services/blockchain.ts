import { BitcoinService } from './bitcoin';
import { EthereumService } from './ethereum';
import { IOTAService } from './iota';

export interface AnchorData {
  hash: string;
  blockchain: 'bitcoin' | 'ethereum' | 'iota';
  metadata?: {
    fileName: string;
    description: string;
  };
}

export interface AnchorResult {
  transactionId: string;
  blockchain: string;
  timestamp: string;
  blockHeight?: number;
  cost?: number;
}

export async function anchorToBlockchain(data: AnchorData): Promise<AnchorResult> {
  switch (data.blockchain) {
    case 'bitcoin':
      return await BitcoinService.anchor(data.hash, data.metadata);
    case 'ethereum':
      return await EthereumService.anchor(data.hash, data.metadata);
    case 'iota':
      return await IOTAService.anchor(data.hash, data.metadata);
    default:
      throw new Error(`Unsupported blockchain: ${data.blockchain}`);
  }
}
