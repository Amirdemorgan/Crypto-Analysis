import { Injectable } from '@nestjs/common';
import { SignalEntity } from '../../../domain/entities/signal.entity';
import { Timeframe } from '../../../domain/enums/timeframe.enum';
import { randomUUID } from 'crypto';
import { SignalType } from 'src/domain/enums/signal-type.enum';

@Injectable()
export class DefaultNormalizer {
  normalize(provider: string, data: unknown[]): SignalEntity[] {
    return data.map((item: any) => {
      let type = SignalType.NEUTRAL;

      if (item.signal === 'BUY' || item.trend === 'bullish') {
        type = SignalType.BUY;
      }

      if (item.signal === 'SELL' || item.trend === 'bearish') {
        type = SignalType.SELL;
      }

      return new SignalEntity(
        randomUUID(),
        item.symbol || item.coin,
        provider,
        type,
        this.mapTimeframe(item.Timeframe),
        item.strength || item.score || 50,
        item,
      );
    });
  }

  private mapTimeframe(tf: string): Timeframe {
    switch (tf) {
      case 'M15':
        return Timeframe.M15;
      case 'H4':
        return Timeframe.H4;
      case 'D1':
        return Timeframe.D1;
      default:
        return Timeframe.H1;
    }
  }
}
