import { SignalType } from '../enums/signal-type.enum';
import { Timeframe } from '../enums/timeframe.enum';

export class SignalEntity {
  constructor(
    public readonly id: string,
    public readonly assetSymbol: string,
    public readonly providerName: string,
    public readonly type: SignalType,
    public readonly timeframe: Timeframe,
    public readonly strength: number,
    public readonly rawData: unknown,
    public readonly createdAt: Date = new Date(),
  ) {}

  isBuy(): boolean {
    return this.type === SignalType.BUY;
  }

  isSell(): boolean {
    return this.type === SignalType.SELL;
  }

  isNeutral(): boolean {
    return this.type === SignalType.NEUTRAL;
  }

  isValidStrength(): boolean {
    return this.strength >= 0 && this.strength <= 100;
  }
}
