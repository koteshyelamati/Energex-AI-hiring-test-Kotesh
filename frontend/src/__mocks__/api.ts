export const apiBackend = {
  post: jest.fn(),
  get: jest.fn(),
  interceptors: { request: { use: jest.fn() } }
};

export const apiCache = {
  get: jest.fn()
};
