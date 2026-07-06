import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AssetRepository } from '../../domain/repositories/asset.repository';
import { AssetEntity } from '../../domain/entities/asset.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class AssetPrismaRepository implements AssetRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findBySymbol(symbol: string): Promise<AssetEntity | null> {
    const asset = await this.prisma.asset.findUnique({
      where: { symbol },
    });

    if (!asset) return null;

    return new AssetEntity(
      asset.id,
      asset.symbol,
      asset.name,
      asset.isActive,
      asset.createdAt,
      asset.updatedAt,
    );
  }

  async save(asset: AssetEntity): Promise<void> {
    await this.prisma.asset.upsert({
      where: { symbol: asset.symbol },
      update: {
        name: asset.name,
        isActive: asset.isActive,
        updatedAt: new Date(),
      },
      create: {
        id: asset.id ?? randomUUID(),
        symbol: asset.symbol,
        name: asset.name,
        isActive: asset.isActive,
      },
    });
  }
}
