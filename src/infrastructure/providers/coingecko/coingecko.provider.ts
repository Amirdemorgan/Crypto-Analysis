import { Injectable } from '@nestjs/common';
import { ProviderInterface } from '../../../application/interfaces/provider.interface';

@Injectable()
export class CoinGeckoProvider implements ProviderInterface {
  readonly name = 'coingecko';

  async fetch(): Promise<unknown[]> {
    return [
      {
        coin: 'BTC',
        trend: 'bullish',
        score: 75,
        timeframe: 'H1',
      },
      {
        coin: 'ETH',
        trend: 'bearish',
        score: 60,
        timeframe: 'H4',
      },
    ];
  }
}
