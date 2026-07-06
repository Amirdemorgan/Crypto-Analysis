import { SignalEntity } from '../../domain/entities/signal.entity';

export interface SignalProvider {
  readonly name: string;

  fetchSignals(): Promise<SignalEntity[]>;
}
