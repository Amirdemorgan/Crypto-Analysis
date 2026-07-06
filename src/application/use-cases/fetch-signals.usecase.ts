import { Injectable } from '@nestjs/common';
import { ProviderInterface } from '../interfaces/provider.interface';
import { ProviderNormalizer } from '../interfaces/provider-normalizer.interface';

@Injectable()
export class FetchSignalsUseCase {
  constructor(
    private readonly provider: ProviderInterface,
    private readonly normalizer: ProviderNormalizer,
  ) {}

  execute() {
    return this.provider
      .fetch()
      .then((data) => this.normalizer.normalize(this.provider.name, data));
  }
}
