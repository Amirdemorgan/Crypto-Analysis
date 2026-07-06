import { SignalEntity } from '../entities/signal.entity';
import { SignalType } from '../enums/signal-type.enum';

export class ConsensusService {
  calculate(signals: SignalEntity[]): {
    finalType: SignalType;
    score: number;
  } {
    if (!signals.length) {
      return {
        finalType: SignalType.NEUTRAL,
        score: 0,
      };
    }

    let score = 0;

    for (const signal of signals) {
      const weight = this.getProviderWeight(signal.providerName);

      if (signal.type === SignalType.BUY) {
        score += signal.strength * weight;
      }

      if (signal.type === SignalType.SELL) {
        score -= signal.strength * weight;
      }
    }

    const normalized = Math.max(-100, Math.min(100, score));

    return {
      finalType: this.toSignalType(normalized),
      score: normalized,
    };
  }

  private getProviderWeight(provider: string): number {
    switch (provider.toLowerCase()) {
      case 'binance':
        return 1.2;
      case 'coingecko':
        return 0.8;
      default:
        return 1;
    }
  }

  private toSignalType(score: number): SignalType {
    if (score > 10) return SignalType.BUY;
    if (score < -10) return SignalType.SELL;
    return SignalType.NEUTRAL;
  }
}
