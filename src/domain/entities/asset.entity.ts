export class AssetEntity {
  constructor(
    public readonly id: string,
    public readonly symbol: string,
    public readonly name: string,
    public readonly isActive: boolean = true,
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt: Date = new Date(),
  ) {}

  isSameSymbol(symbol: string): boolean {
    return this.symbol.toUpperCase() === symbol.toUpperCase();
  }

  activate(): AssetEntity {
    return new AssetEntity(
      this.id,
      this.symbol,
      this.name,
      true,
      this.createdAt,
      new Date(),
    );
  }

  deactivate(): AssetEntity {
    return new AssetEntity(
      this.id,
      this.symbol,
      this.name,
      false,
      this.createdAt,
      new Date(),
    );
  }
}
