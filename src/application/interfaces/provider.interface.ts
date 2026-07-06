export interface ProviderInterface {
  name: string;
  fetch(): Promise<unknown[]>;
}
