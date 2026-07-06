import { Injectable } from '@nestjs/common';
import { SignalRepository } from '../../domain/repositories/signal.repository';
import { ConsensusService } from '../../domain/services/consensus.service';

@Injectable()
export class CalculateConsensusUseCase {
  constructor(
    private readonly signalRepository: SignalRepository,
    private readonly consensusService: ConsensusService,
  ) {}

  async execute(assetSymbol: string, timeframe: string) {
    const signals = await this.signalRepository.findLatestByAsset(assetSymbol);

    // eslint-disable-next-line @typescript-eslint/no-unsafe-enum-comparison
    const filtered = signals.filter((s) => s.timeframe === timeframe);

    return this.consensusService.calculate(filtered);
  }
}
