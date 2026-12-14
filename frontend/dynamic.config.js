self.__dynamic$config = {
  prefix: '/service/',
  encoding: 'xor',
  mode: 'production',
  logLevel: 0,
  bare: {
    version: 2,
    path: '/bare/',   // Change this to a full URL of a public/external Bare server if needed, e.g. 'https://bare.example.com/'
  },
  tab: {
    title: 'Service',
    icon: null,
    ua: null,
  },
  assets: {
    prefix: '/dynamic/',
    files: {
      handler: 'dynamic.handler.js',
      client: 'dynamic.client.js',
      worker: 'dynamic.worker.js',
      config: 'dynamic.config.js',
      inject: null,
    }
  },
  block: []
};
