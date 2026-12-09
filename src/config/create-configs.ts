import type { TSESLint } from '@typescript-eslint/utils';

import { RULES_MAP } from '../rules/rules.map.js';

const RULES_SEVERITY_MAP = {
  problem: 'error',
  suggestion: 'warn',
};

export function createConfigs(plugin: TSESLint.FlatConfig.Plugin) {
  const pluginConfig = {
    plugins: {
      '@prismalyst': plugin,
    },
  };

  return {
    all: {
      ...pluginConfig,
      rules: {
        '@prismalyst/no-unsafe-raw-sql': [
          RULES_SEVERITY_MAP[RULES_MAP['no-unsafe-raw-sql'].meta.type],
          RULES_MAP['no-unsafe-raw-sql'].meta.defaultOptions[0],
        ],
        '@prismalyst/no-dynamic-raw-query': [
          RULES_SEVERITY_MAP[RULES_MAP['no-dynamic-raw-query'].meta.type],
          RULES_MAP['no-dynamic-raw-query'].meta.defaultOptions[0],
        ],
        '@prismalyst/no-unsafe-prisma-raw': [
          RULES_SEVERITY_MAP[RULES_MAP['no-unsafe-prisma-raw'].meta.type],
          RULES_MAP['no-unsafe-prisma-raw'].meta.defaultOptions[0],
        ],
        '@prismalyst/no-floating-prisma-promise': [
          RULES_SEVERITY_MAP[RULES_MAP['no-floating-prisma-promise'].meta.type],
          RULES_MAP['no-floating-prisma-promise'].meta.defaultOptions[0],
        ],
        '@prismalyst/require-where-delete-many': [
          RULES_SEVERITY_MAP[RULES_MAP['require-where-delete-many'].meta.type],
          RULES_MAP['require-where-delete-many'].meta.defaultOptions[0],
        ],
        '@prismalyst/require-where-update-many': [
          RULES_SEVERITY_MAP[RULES_MAP['require-where-update-many'].meta.type],
          RULES_MAP['require-where-update-many'].meta.defaultOptions[0],
        ],
        '@prismalyst/no-query-in-loop': [
          RULES_SEVERITY_MAP[RULES_MAP['no-query-in-loop'].meta.type],
          RULES_MAP['no-query-in-loop'].meta.defaultOptions[0],
        ],
        '@prismalyst/max-take': [
          RULES_SEVERITY_MAP[RULES_MAP['max-take'].meta.type],
          RULES_MAP['max-take'].meta.defaultOptions[0],
        ],
        '@prismalyst/no-deep-offset-pagination': [
          RULES_SEVERITY_MAP[RULES_MAP['no-deep-offset-pagination'].meta.type],
          RULES_MAP['no-deep-offset-pagination'].meta.defaultOptions[0],
        ],
        '@prismalyst/no-prisma-client-in-function': [
          RULES_SEVERITY_MAP[RULES_MAP['no-prisma-client-in-function'].meta.type],
          RULES_MAP['no-prisma-client-in-function'].meta.defaultOptions[0],
        ],
        '@prismalyst/no-disconnect-in-request-flow': [
          RULES_SEVERITY_MAP[RULES_MAP['no-disconnect-in-request-flow'].meta.type],
          RULES_MAP['no-disconnect-in-request-flow'].meta.defaultOptions[0],
        ],
        '@prismalyst/no-root-client-in-transaction': [
          RULES_SEVERITY_MAP[RULES_MAP['no-root-client-in-transaction'].meta.type],
          RULES_MAP['no-root-client-in-transaction'].meta.defaultOptions[0],
        ],
        '@prismalyst/no-unindexed-filter': [
          RULES_SEVERITY_MAP[RULES_MAP['no-unindexed-filter'].meta.type],
          RULES_MAP['no-unindexed-filter'].meta.defaultOptions[0],
        ],
        '@prismalyst/unstable-pagination': [
          RULES_SEVERITY_MAP[RULES_MAP['unstable-pagination'].meta.type],
          RULES_MAP['unstable-pagination'].meta.defaultOptions[0],
        ],
        '@prismalyst/warn-cascade-delete': [
          RULES_SEVERITY_MAP[RULES_MAP['warn-cascade-delete'].meta.type],
          RULES_MAP['warn-cascade-delete'].meta.defaultOptions[0],
        ],
        '@prismalyst/limit-relation-loading': [
          RULES_SEVERITY_MAP[RULES_MAP['limit-relation-loading'].meta.type],
          RULES_MAP['limit-relation-loading'].meta.defaultOptions[0],
        ],
      },
    },
  };
}
