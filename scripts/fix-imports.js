import { glob } from 'glob'

import { readFile, writeFile } from 'node:fs/promises'

/**
 * 修复 TypeScript 编译后的 JS 文件中的相对导入路径，添加 .js 后缀
 */
async function fixImports() {
  // 查找所有编译后的 JS 文件
  const files = await glob('dist/server/**/*.js')

  for (const file of files) {
    try {
      let content = await readFile(file, 'utf-8')

      let modified = false

      // 处理 from 导入语句
      content = content.replace(/from\s+["'](\.\S*?)["'];?/g, (match, importPath) => {
        // 如果已经有 .js 后缀，跳过
        if (importPath.endsWith('.js')) {
          return match
        }

        // 添加 .js 后缀
        const newImportPath = `${importPath}.js`

        modified = true

        return match.replace(importPath, newImportPath)
      })

      // 处理动态导入
      content = content.replace(/import\s*\(\s*["'](\.\S*?)["']s*\)/g, (match, importPath) => {
        if (importPath.endsWith('.js')) {
          return match
        }

        const newImportPath = `${importPath}.js`

        modified = true

        return match.replace(importPath, newImportPath)
      })

      if (modified) {
        await writeFile(file, content, 'utf-8')
        console.log(`✅ 已修复 ${file} 中的导入路径`)
      }
    } catch (error) {
      console.error(`❌ 处理文件 ${file} 时出错:`, error)
    }
  }

  console.log('🎉 导入路径修复完成！')
}

fixImports().catch(console.error)
