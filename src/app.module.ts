import { Module } from '@nestjs/common';

import { PrismaModule } from './infrastructure/prisma/prisma.module';

import { BinanceProvider } from './infrastructure/providers/binance/binance.provider';
import { CoinGeckoProvider } from './infrastructure/providers/coingecko/coingecko.provider';
import { DefaultNormalizer } from './infrastructure/providers/normalizer/default-normalizer';
import { AuthController } from './presentation/controllers/auth.controller';
import { UserPrismaRepository } from './infrastructure/prisma/user.prisma.repository';
import { UserRepository } from './domain/repositories/user.repository';
import { RegisterUseCase } from './application/use-cases/register.usecase';
import { LoginUseCase } from './application/use-cases/login.usecase';
import { AuthJwtModule } from './infrastructure/auth/jwt.module';
import { JwtService } from '@nestjs/jwt';
import { FetchSignalsUseCase } from './application/use-cases/fetch-signals.usecase';
import { CalculateConsensusUseCase } from './application/use-cases/calculate-consensus.usecase';

import { SignalsController } from './presentation/controllers/signals.controller';

import { SignalRepository } from './domain/repositories/signal.repository';
import { SignalPrismaRepository } from './infrastructure/repositories/signal.prisma.repository';

import { ConsensusService } from './domain/services/consensus.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PrismaModule,
    AuthJwtModule,
  ],
  controllers: [SignalsController, AuthController],
  providers: [
    BinanceProvider,
    CoinGeckoProvider,
    DefaultNormalizer,
    JwtService,
    FetchSignalsUseCase,
    CalculateConsensusUseCase,
    RegisterUseCase,
    LoginUseCase,

    ConsensusService,

    {
      provide: SignalRepository,
      useClass: SignalPrismaRepository,
    },
    {
      provide: UserRepository,
      useClass: UserPrismaRepository,
    },
    {
      provide: 'SignalProvider',
      useClass: CoinGeckoProvider,
    },
  ],
})
export class AppModule {}
