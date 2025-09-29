// eslint.config.mjs
import { defineConfig } from '@fullstacksjs/eslint-config'

// 零配置即会按依赖自动检测启用插件
// export default defineConfig()
export default defineConfig({
  node: true, // 明确是 Node/SSR 环境
  disableExpensiveRules: true, // 本地开发提速，CI 再全开
  prettier: true, // 如需集成 Prettier 统一风格
  typescript: true,
  rules: {
    'padding-line-between-statements': [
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
  }
})
// 可选：按需开关/细化（比如 SSR、CI 提速等）
/*
export default defineConfig({
  node: true,                // 明确是 Node/SSR 环境
  disableExpensiveRules: true, // 本地开发提速，CI 再全开
  prettier: true,            // 如需集成 Prettier 统一风格
})
*/
