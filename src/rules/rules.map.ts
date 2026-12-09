import { OptionsByRuleName } from '@prismalyst/core';

import { PrismalystRuleDocs } from '../types/rule-docs.type.js';

export const RULES_MAP = {
  'no-unsafe-raw-sql': {
    messageId: 'noUnsafeRawSQL',
    meta: {
      type: 'suggestion',
      docs: {
        description: 'Disallow unsafe raw SQL',
        recommended: true,
        requiresTypeChecking: true,
      },
      messages: {
        noUnsafeRawSQL:
          'Unsafe raw-query API requires explicit review, prefer TypedSQL or tagged templates',
      },
      schema: [
        {
          type: 'object',
          properties: {
            ignoredFiles: { type: 'array', items: { type: 'string' } },
          },
          additionalProperties: false,
        },
      ],
      defaultOptions: [{ ignoredFiles: [] }],
    },
  },
  'no-dynamic-raw-query': {
    messageId: 'noDynamicRawQuery',
    meta: {
      type: 'suggestion',
      docs: {
        description: 'Disallow dynamic raw query',
        recommended: true,
        requiresTypeChecking: true,
      },
      messages: {
        noDynamicRawQuery: 'Dynamic value is interpolated into unsafe raw SQL',
      },
      schema: [
        {
          type: 'object',
          properties: {
            ignoredFiles: { type: 'array', items: { type: 'string' } },
          },
          additionalProperties: false,
        },
      ],
      defaultOptions: [{ ignoredFiles: [] }],
    },
  },
  'no-unsafe-prisma-raw': {
    messageId: 'noUnsafePrismaRaw',
    meta: {
      type: 'suggestion',
      docs: {
        description: 'Disallow unsafe Prisma.raw()',
        recommended: true,
        requiresTypeChecking: true,
      },
      messages: {
        noUnsafePrismaRaw: 'Dynamic value passed to Prisma.raw() can enable SQL injection',
      },
      schema: [
        {
          type: 'object',
          properties: {
            ignoredFiles: { type: 'array', items: { type: 'string' } },
          },
          additionalProperties: false,
        },
      ],
      defaultOptions: [{ ignoredFiles: [] }],
    },
  },
  'no-floating-prisma-promise': {
    messageId: 'noFloatingPrismaPromise',
    meta: {
      type: 'problem',
      docs: {
        description: 'Disallow floating Prisma promises',
        recommended: true,
        requiresTypeChecking: true,
      },
      messages: {
        noFloatingPrismaPromise: 'Prisma query promise must be awaited or returned',
      },
      schema: [
        {
          type: 'object',
          properties: {
            ignoredFiles: { type: 'array', items: { type: 'string' } },
          },
          additionalProperties: false,
        },
      ],
      defaultOptions: [{ ignoredFiles: [] }],
    },
  },
  'require-where-delete-many': {
    messageId: 'requireWhereDeleteMany',
    meta: {
      type: 'problem',
      docs: {
        description: 'Require "where" for deleteMany',
        recommended: true,
        requiresTypeChecking: true,
      },
      messages: {
        requireWhereDeleteMany: 'deleteMany() without "where" deletes every record',
      },
      schema: [
        {
          type: 'object',
          properties: {
            ignoredFiles: { type: 'array', items: { type: 'string' } },
          },
          additionalProperties: false,
        },
      ],
      defaultOptions: [{ ignoredFiles: [] }],
    },
  },
  'require-where-update-many': {
    messageId: 'requireWhereUpdateMany',
    meta: {
      type: 'problem',
      docs: {
        description: 'Require "where" for updateMany',
        recommended: true,
        requiresTypeChecking: true,
      },
      messages: {
        requireWhereUpdateMany: 'updateMany() without "where" updates every record',
      },
      schema: [
        {
          type: 'object',
          properties: {
            ignoredFiles: { type: 'array', items: { type: 'string' } },
          },
          additionalProperties: false,
        },
      ],
      defaultOptions: [{ ignoredFiles: [] }],
    },
  },
  'no-query-in-loop': {
    messageId: 'noQueryInLoop',
    meta: {
      type: 'suggestion',
      docs: {
        description: 'Disallow Prisma queries inside a loop',
        recommended: true,
        requiresTypeChecking: true,
      },
      messages: {
        noQueryInLoop: 'Prisma query inside a loop may cause an N+1 query pattern',
      },
      schema: [
        {
          type: 'object',
          properties: {
            ignoredFiles: { type: 'array', items: { type: 'string' } },
          },
          additionalProperties: false,
        },
      ],
      defaultOptions: [{ ignoredFiles: [] }],
    },
  },
  'max-take': {
    messageId: 'maxTake',
    meta: {
      type: 'suggestion',
      docs: {
        description: 'Enforce maximum "take" value',
        recommended: true,
        requiresTypeChecking: true,
      },
      messages: {
        maxTake: '"take" exceeds the configured maximum of {{max}} or is missing',
      },
      schema: [
        {
          type: 'object',
          properties: {
            ignoredFiles: { type: 'array', items: { type: 'string' } },
            max: { type: 'number' },
          },
          additionalProperties: false,
        },
      ],
      defaultOptions: [{ ignoredFiles: [], max: 100 }],
    },
  },
  'no-deep-offset-pagination': {
    messageId: 'noDeepOffsetPagination',
    meta: {
      type: 'suggestion',
      docs: {
        description: 'Disallow deep offset pagination',
        recommended: true,
        requiresTypeChecking: true,
      },
      messages: {
        noDeepOffsetPagination:
          '"skip" value exceeds the configured maximum of {{max}} or exceeds the minimum of {{min}}, consider using cursor pagination',
      },
      schema: [
        {
          type: 'object',
          properties: {
            ignoredFiles: { type: 'array', items: { type: 'string' } },
            max: { type: 'number' },
            min: { type: 'number' },
          },
          additionalProperties: false,
        },
      ],
      defaultOptions: [{ ignoredFiles: [], max: 1_000, min: -1_000 }],
    },
  },
  'no-prisma-client-in-function': {
    messageId: 'noPrismaClientInFunction',
    meta: {
      type: 'suggestion',
      docs: {
        description: 'Disallow PrismaClient construction inside functions and methods',
        recommended: true,
        requiresTypeChecking: true,
      },
      messages: {
        noPrismaClientInFunction: 'Do not create PrismaClient inside a function or method',
      },
      schema: [
        {
          type: 'object',
          properties: {
            ignoredFiles: { type: 'array', items: { type: 'string' } },
            allowedFunctionsNames: { type: 'array', items: { type: 'string' } },
          },
          additionalProperties: false,
        },
      ],
      defaultOptions: [
        {
          ignoredFiles: [],
          allowedFunctionsNames: ['main', 'seed'],
        },
      ],
    },
  },
  'no-disconnect-in-request-flow': {
    messageId: 'noDisconnectInRequestFlow',
    meta: {
      type: 'suggestion',
      docs: {
        description: 'Disallow $disconnect calls outside ignored files',
        recommended: true,
        requiresTypeChecking: true,
      },
      messages: {
        noDisconnectInRequestFlow: 'Do not call $disconnect outside configured ignored files',
      },
      schema: [
        {
          type: 'object',
          properties: {
            ignoredFiles: { type: 'array', items: { type: 'string' } },
          },
          additionalProperties: false,
        },
      ],
      defaultOptions: [{ ignoredFiles: [] }],
    },
  },
  'no-root-client-in-transaction': {
    messageId: 'noRootClientInTransaction',
    meta: {
      type: 'problem',
      docs: {
        description: 'Disallow using root client in transaction',
        recommended: true,
        requiresTypeChecking: true,
      },
      messages: {
        noRootClientInTransaction:
          'Do not use root client in transaction, use transaction client instead',
      },
      schema: [
        {
          type: 'object',
          properties: {
            ignoredFiles: { type: 'array', items: { type: 'string' } },
          },
          additionalProperties: false,
        },
      ],
      defaultOptions: [{ ignoredFiles: [] }],
    },
  },
  'no-unindexed-filter': {
    messageId: 'noUnindexedFilter',
    meta: {
      type: 'suggestion',
      docs: {
        description: 'Disallow using unindexed filter',
        recommended: true,
        requiresTypeChecking: true,
      },
      messages: {
        noUnindexedFilter: 'Consider using indexed filter',
      },
      schema: [
        {
          type: 'object',
          properties: {
            ignoredFiles: { type: 'array', items: { type: 'string' } },
          },
          additionalProperties: false,
        },
      ],
      defaultOptions: [{ ignoredFiles: [] }],
    },
  },
  'unstable-pagination': {
    messageId: 'unstablePagination',
    meta: {
      type: 'suggestion',
      docs: {
        description: 'Disallow using unstable pagination',
        recommended: true,
        requiresTypeChecking: true,
      },
      messages: {
        unstablePagination:
          'Pagination orderBy does not define a unique order. Add a unique tie-breaker (for example id)',
      },
      schema: [
        {
          type: 'object',
          properties: {
            ignoredFiles: { type: 'array', items: { type: 'string' } },
          },
          additionalProperties: false,
        },
      ],
      defaultOptions: [{ ignoredFiles: [] }],
    },
  },
  'warn-cascade-delete': {
    messageId: 'warnCascadeDelete',
    meta: {
      type: 'suggestion',
      docs: {
        description: 'Warn about cascade delete',
        recommended: true,
        requiresTypeChecking: true,
      },
      messages: {
        warnCascadeDelete: 'Deleting may cascade to related records according to schema.prisma.',
      },
      schema: [
        {
          type: 'object',
          properties: {
            ignoredFiles: { type: 'array', items: { type: 'string' } },
          },
          additionalProperties: false,
        },
      ],
      defaultOptions: [{ ignoredFiles: [] }],
    },
  },
  'limit-relation-loading': {
    messageId: 'limitRelationLoading',
    meta: {
      type: 'suggestion',
      docs: {
        description: 'Require "take" when loading list relations through include or select',
        recommended: true,
        requiresTypeChecking: true,
      },
      messages: {
        limitRelationLoading:
          'Loading a list relation without "take" may return too many records. Add "take" to the relation options.',
      },
      schema: [
        {
          type: 'object',
          properties: {
            ignoredFiles: { type: 'array', items: { type: 'string' } },
          },
          additionalProperties: false,
        },
      ],
      defaultOptions: [{ ignoredFiles: [] }],
    },
  },
} as const satisfies {
  readonly [Name in keyof OptionsByRuleName]: PrismalystRuleDocs<Name>;
};
