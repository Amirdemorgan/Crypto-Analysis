import { Injectable } from '@nestjs/common';
import { ProviderInterface } from '../../../application/interfaces/provider.interface';

@Injectable()
export class BinanceProvider implements ProviderInterface {
  readonly name = 'binance';

  async fetch(): Promise<unknown[]> {
    return [
      {
        symbol: 'BTC',
        signal: 'BUY',
        timeframe: 'H1',
        strength: 82,
      },
      {
        symbol: 'ETH',
        signal: 'SELL',
        timeframe: 'H4',
        strength: 65,
      },
    ];
  }
}
