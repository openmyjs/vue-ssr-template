# VSCode 仿 WebStorm 设置指南

## 🚀 快速开始

### 1. 安装扩展
```powershell
# 在 PowerShell 中运行
.\install-vscode-extensions.ps1
```

### 2. 手动安装核心扩展
```bash
# 文件图标和主题
code --install-extension pkief.material-icon-theme
code --install-extension zhuangtongfa.material-theme

# 项目管理
code --install-extension alefragnani.project-manager
code --install-extension alefragnani.bookmarks

# 文件操作
code --install-extension sleistner.vscode-fileutils

# Vue 开发
code --install-extension vue.volar
code --install-extension vue.vscode-typescript-vue-plugin

# 代码质量
code --install-extension esbenp.prettier-vscode
code --install-extension dbaeumer.vscode-eslint

# Git 增强
code --install-extension eamodio.gitlens
```

## 🎯 主要特性

### 📁 文件资源管理器
- ✅ 禁用紧凑文件夹（像 WebStorm 一样展开）
- ✅ 文件嵌套（相关文件分组显示）
- ✅ 智能排序（按类型排序）
- ✅ 自动排除 `node_modules`、`dist` 等

### 🧭 导航功能
- ✅ 面包屑导航
- ✅ 大纲视图（显示类、方法、变量）
- ✅ 快速文件切换
- ✅ 项目书签

### 🎨 外观设置
- ✅ Material Icon Theme 图标
- ✅ Material Theme 主题
- ✅ JetBrains Mono 字体
- ✅ 代码折叠和缩进

### ⚡ 快捷键
- `Ctrl+Shift+E` - 文件资源管理器
- `Ctrl+Shift+O` - 大纲视图
- `Ctrl+Alt+N` - 新建文件
- `Ctrl+Alt+Shift+N` - 新建文件夹
- `F2` - 重命名
- `Delete` - 删除

## 🔧 自定义配置

### 文件嵌套规则
在 `.vscode/settings.json` 中自定义：
```json
"explorer.fileNesting.patterns": {
  "*.vue": "${capture}.vue.d.ts",
  "package.json": "package-lock.json, pnpm-lock.yaml",
  "tsconfig.json": "tsconfig.*.json"
}
```

### 图标主题
```json
"workbench.iconTheme": "material-icon-theme",
"material-icon-theme.activeIconPack": "vue"
```

### 主题颜色
```json
"workbench.colorTheme": "Material Theme Darker High Contrast"
```

## 📋 任务面板

按 `Ctrl+Shift+P` 输入 "Tasks: Run Task"：
- 启动开发服务器
- 构建项目
- ESLint 检查
- Prettier 格式化

## 🎉 完成！

重启 VSCode 后，您将获得类似 WebStorm 的开发体验：
- 更好的文件组织
- 智能的代码导航
- 丰富的图标和主题
- 强大的项目管理功能

## 🔗 相关链接

- [Material Icon Theme](https://marketplace.visualstudio.com/items?itemName=PKief.material-icon-theme)
- [Project Manager](https://marketplace.visualstudio.com/items?itemName=alefragnani.project-manager)
- [Vue Language Features](https://marketplace.visualstudio.com/items?itemName=Vue.volar)
- [GitLens](https://marketplace.visualstudio.com/items?itemName=eamodio.gitlens)
