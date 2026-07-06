import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SignalRepository } from '../../domain/repositories/signal.repository';
import { SignalEntity } from '../../domain/entities/signal.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class SignalPrismaRepository implements SignalRepository {
  constructor(private readonly prisma: PrismaService) {}

  async save(signal: SignalEntity): Promise<void> {
    await this.prisma.signal.create({
      data: {
        id: signal.id ?? randomUUID(),
        assetSymbol: signal.assetSymbol,
        providerName: signal.providerName,
        type: signal.type,
        timeframe: signal.timeframe,
        strength: signal.strength,
        rawData: signal.rawData as any,
        createdAt: signal.createdAt,
      },
    });
  }

  async saveMany(signals: SignalEntity[]): Promise<void> {
    await this.prisma.signal.createMany({
      data: signals.map((s) => ({
        id: s.id ?? randomUUID(),
        assetSymbol: s.assetSymbol,
        providerName: s.providerName,
        type: s.type,
        timeframe: s.timeframe,
        strength: s.strength,
        rawData: s.rawData as any,
        createdAt: s.createdAt,
      })),
    });
  }

  async findLatestByAsset(assetSymbol: string): Promise<SignalEntity[]> {
    const signals = await this.prisma.signal.findMany({
      where: { assetSymbol },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    return signals.map(
      (s) =>
        new SignalEntity(
          s.id,
          s.assetSymbol,
          s.providerName,
          s.type as any,
          s.timeframe as any,
          s.strength,
          s.rawData,
          s.createdAt,
        ),
    );
  }
}
