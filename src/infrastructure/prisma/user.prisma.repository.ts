import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { UserRepository } from '../../domain/repositories/user.repository';
import { UserEntity } from '../../domain/entities/user.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class UserPrismaRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) return null;

    return new UserEntity(
      user.id,
      user.email,
      user.password,
      user.role as any,
      user.createdAt,
      user.updatedAt,
    );
  }

  async save(user: UserEntity): Promise<void> {
    await this.prisma.user.upsert({
      where: { email: user.email },
      update: {
        password: user.password,
        role: user.role,
        updatedAt: new Date(),
      },
      create: {
        id: user.id ?? randomUUID(),
        email: user.email,
        password: user.password,
        role: user.role,
      },
    });
  }
}
