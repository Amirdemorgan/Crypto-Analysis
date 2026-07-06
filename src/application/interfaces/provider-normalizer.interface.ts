import { SignalEntity } from '../../domain/entities/signal.entity';

export interface ProviderNormalizer {
  normalize(provider: string, data: unknown[]): SignalEntity[];
}
