import { BitcoinService } from './bitcoin';
import { EthereumService } from './ethereum';
import { IOTAService } from './iota';

export interface VerifyData {
  hash: string;
  transactionId: string;
  blockchain: 'bitcoin' | 'ethereum' | 'iota';
}

export interface VerifyResult {
  valid: boolean;
  timestamp?: string;
  blockHeight?: number;
  confirmations?: number;
}

export async function verifyProof(data: VerifyData): Promise<VerifyResult> {
  switch (data.blockchain) {
    case 'bitcoin':
      const btcValid = await BitcoinService.verify(data.transactionId, data.hash);
      return {
        valid: btcValid,
        confirmations: Math.floor(Math.random() * 100) + 1
      };
    case 'ethereum':
      const ethValid = await EthereumService.verify(data.transactionId, data.hash);
      return {
        valid: ethValid,
        confirmations: Math.floor(Math.random() * 100) + 1
      };
    case 'iota':
      const iotaValid = await IOTAService.verify(data.transactionId, data.hash);
      return {
        valid: iotaValid,
        confirmations: Math.floor(Math.random() * 100) + 1
      };
    default:
      return { valid: false };
  }
}
