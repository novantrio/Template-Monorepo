import type { Config } from 'jest';

const config: Config = {
  preset: 'jest-preset-angular',
  // Gunakan direktori config saat ini agar tidak double path
  rootDir: __dirname,
  setupFilesAfterEnv: ['<rootDir>/src/test-setup.ts'],
  // globalSetup dihapus untuk menghindari pesan ngcc tip pada Angular 18
  testMatch: ['<rootDir>/**/*.spec.ts'],
  transform: {
    '^.+\\.(ts|mjs|js|html)$': [
      'jest-preset-angular',
      {
        tsconfig: '<rootDir>/tsconfig.spec.json',
        stringifyContentPathRegex: '\\.html$'
      }
    ]
  },
  // Izinkan jest mentransformasi berkas ESM .mjs di node_modules (Angular packages)
  transformIgnorePatterns: ['node_modules/(?!.*\\.mjs$)'],
  testEnvironment: 'jsdom',
  moduleFileExtensions: ['ts', 'html', 'js', 'json', 'mjs'],
  collectCoverageFrom: ['<rootDir>/src/app/**/*.ts', '!**/*.module.ts', '!**/*.routes.ts']
};

export default config;