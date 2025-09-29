import vue from 'eslint-plugin-vue'

import typescriptParser from '@typescript-eslint/parser'

import prettier from 'eslint-plugin-prettier'

import prettierConfig from 'eslint-config-prettier'

// import markdown from '@eslint/markdown' // 暂时禁用以避免与Vue配置冲突

// 提取公共的空行规则，避免重复
const paddingLineRules = [
  'error',
  { blankLine: 'always', prev: 'import', next: '*' },
  { blankLine: 'always', prev: 'const', next: '*' },
  { blankLine: 'always', prev: 'function', next: '*' },
  { blankLine: 'always', prev: 'switch', next: '*' },
  { blankLine: 'always', prev: 'let', next: '*' },
  { blankLine: 'always', prev: 'var', next: '*' },
  { blankLine: 'always', prev: 'if', next: '*' },
  { blankLine: 'always', prev: '*', next: 'return' },
  { blankLine: 'always', prev: '*', next: 'case' },
  { blankLine: 'always', prev: 'block-like', next: 'block-like' },
  { blankLine: 'always', prev: 'block-like', next: '*' },
  { blankLine: 'always', prev: '*', next: 'block-like' }
]

export default [
  prettierConfig,

  // Vue files - use recommended config
  ...vue.configs['flat/recommended'],
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vue.parser,
      parserOptions: {
        parser: typescriptParser,
        ecmaVersion: 'latest',
        sourceType: 'module'
      }
    },
    plugins: {
      prettier
    },
    rules: {
      'vue/require-default-prop': 'off',
      'vue/singleline-html-element-content-newline': 'off',
      'vue/max-attributes-per-line': 'off',
      'vue/multi-word-component-names': 'off',
      'vue/html-self-closing': 'off',
      'prettier/prettier': 'error',
      'padding-line-between-statements': paddingLineRules
    }
  },

  // TypeScript/JavaScript files
  {
    files: ['**/*.{js,ts}'],
    languageOptions: {
      parser: typescriptParser,
      ecmaVersion: 'latest',
      sourceType: 'module'
    },
    plugins: {
      prettier
    },
    rules: {
      'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',
      'no-unused-vars': 'off',
      'prettier/prettier': 'error',
      'padding-line-between-statements': paddingLineRules
    }
  },

  // Markdown code blocks
  {
    files: ['**/*.md/**'],
    languageOptions: {
      parser: typescriptParser,
      ecmaVersion: 'latest',
      sourceType: 'module'
    },
    plugins: {
      prettier
    },
    rules: {
      'no-debugger': 'off',
      'no-unused-vars': 'off',
      'no-undef': 'off',
      'prettier/prettier': 'error',
      'padding-line-between-statements': paddingLineRules
    }
  }

  // Markdown files - 暂时禁用以避免配置冲突
  // ...markdown.configs.recommended
]
