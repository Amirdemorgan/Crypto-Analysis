export class UserEntity {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly password: string,
    public readonly role: 'USER' | 'ADMIN' = 'USER',
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt: Date = new Date(),
  ) {}

  isAdmin(): boolean {
    return this.role === 'ADMIN';
  }
}
