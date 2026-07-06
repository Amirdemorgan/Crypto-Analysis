import { AssetEntity } from '../entities/asset.entity';

export abstract class AssetRepository {
  abstract findBySymbol(symbol: string): Promise<AssetEntity | null>;
  abstract save(asset: AssetEntity): Promise<void>;
}
