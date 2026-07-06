import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProviderRepository } from '../../domain/repositories/provider.repository';
import { ProviderEntity } from '../../domain/entities/provider.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class ProviderPrismaRepository implements ProviderRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByName(name: string): Promise<ProviderEntity | null> {
    const provider = await this.prisma.provider.findUnique({
      where: { name },
    });

    if (!provider) return null;

    return new ProviderEntity(
      provider.id,
      provider.name,
      provider.weight,
      provider.isActive,
      provider.createdAt,
      provider.updatedAt,
    );
  }

  async save(provider: ProviderEntity): Promise<void> {
    await this.prisma.provider.upsert({
      where: { name: provider.name },
      update: {
        weight: provider.weight,
        isActive: provider.isActive,
        updatedAt: new Date(),
      },
      create: {
        id: provider.id ?? randomUUID(),
        name: provider.name,
        weight: provider.weight,
        isActive: provider.isActive,
      },
    });
  }
}
