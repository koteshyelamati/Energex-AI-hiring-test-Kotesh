export default class Redis {
  private store: Record<string, string> = {};

  async get(key: string) {
    return this.store[key] || null;
  }

  async set(key: string, value: string) {
    this.store[key] = value;
    return "OK";
  }
}
