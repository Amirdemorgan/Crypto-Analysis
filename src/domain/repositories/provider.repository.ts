import { ProviderEntity } from '../entities/provider.entity';

export abstract class ProviderRepository {
  abstract findByName(name: string): Promise<ProviderEntity | null>;
  abstract save(provider: ProviderEntity): Promise<void>;
}
