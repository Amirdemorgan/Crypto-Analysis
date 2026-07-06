import { Controller, Get, Query } from '@nestjs/common';
import { CalculateConsensusUseCase } from '../../application/use-cases/calculate-consensus.usecase';
import { FetchSignalsUseCase } from '../../application/use-cases/fetch-signals.usecase';

@Controller('signals')
export class SignalsController {
  constructor(
    private readonly calculateConsensus: CalculateConsensusUseCase,
    private readonly fetchSignals: FetchSignalsUseCase,
  ) {}

  @Get('fetch')
  async fetch() {
    return this.fetchSignals.execute();
  }

  @Get('consensus')
  async consensus(
    @Query('asset') asset: string,
    @Query('timeframe') timeframe: string,
  ) {
    return this.calculateConsensus.execute(asset, timeframe);
  }
}
