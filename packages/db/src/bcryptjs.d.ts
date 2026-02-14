declare module "bcryptjs" {
  interface BcryptJsApi {
    hash(data: string, saltOrRounds: number): Promise<string>;
    compare(data: string, encrypted: string): Promise<boolean>;
  }

  const bcrypt: BcryptJsApi;
  export default bcrypt;
}
