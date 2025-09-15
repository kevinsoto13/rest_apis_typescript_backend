import { createDefaultPreset } from 'ts-jest';

const { transform } = createDefaultPreset();

export default {
  testEnvironment: 'node',
  transform,
  extensionsToTreatAsEsm: ['.ts'],
  globals: {
    'ts-jest': {
      useESM: true,
    },
  },
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
};