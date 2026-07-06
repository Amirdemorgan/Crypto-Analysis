export class ProviderEntity {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly weight: number,
    public readonly isActive: boolean = true,
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt: Date = new Date(),
  ) {}

  isSame(name: string): boolean {
    return this.name.toLowerCase() === name.toLowerCase();
  }

  activate(): ProviderEntity {
    return new ProviderEntity(
      this.id,
      this.name,
      this.weight,
      true,
      this.createdAt,
      new Date(),
    );
  }

  deactivate(): ProviderEntity {
    return new ProviderEntity(
      this.id,
      this.name,
      this.weight,
      false,
      this.createdAt,
      new Date(),
    );
  }
}
