import { SignalEntity } from '../../domain/entities/signal.entity';

export interface SignalRepository {
  save(signal: SignalEntity): Promise<void>;

  saveMany(signals: SignalEntity[]): Promise<void>;

  findLatest(assetId: string): Promise<SignalEntity[]>;
}
