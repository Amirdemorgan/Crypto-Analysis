import { SignalEntity } from '../entities/signal.entity';

export abstract class SignalRepository {
  abstract save(signal: SignalEntity): Promise<void>;
  abstract saveMany(signals: SignalEntity[]): Promise<void>;
  abstract findLatestByAsset(assetSymbol: string): Promise<SignalEntity[]>;
}
