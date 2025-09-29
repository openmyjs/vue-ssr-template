# VSCode 扩展一键安装脚本 - 仿 WebStorm 体验
# 运行方法：在 PowerShell 中执行 .\install-vscode-extensions.ps1

Write-Host "🚀 开始安装 VSCode 扩展..." -ForegroundColor Green

# 定义扩展列表
$extensions = @(
    # 文件管理和图标
    "pkief.material-icon-theme",
    "alefragnani.project-manager", 
    "alefragnani.bookmarks",
    "sleistner.vscode-fileutils",
    
    # Vue 开发
    "vue.volar",
    "vue.vscode-typescript-vue-plugin",
    
    # 代码质量
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    
    # Git 增强
    "eamodio.gitlens",
    
    # 代码导航和智能提示
    "christian-kohler.path-intellisense",
    "formulahendry.auto-rename-tag",
    "ms-vscode.vscode-typescript-next",
    
    # 主题和外观
    "zhuangtongfa.material-theme",
    "ms-vscode.theme-materialkit",
    
    # 实用工具
    "ms-vscode.vscode-json",
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-typescript-next"
)

# 安装扩展
foreach ($extension in $extensions) {
    Write-Host "📦 正在安装: $extension" -ForegroundColor Yellow
    try {
        code --install-extension $extension --force
        Write-Host "✅ 安装成功: $extension" -ForegroundColor Green
    }
    catch {
        Write-Host "❌ 安装失败: $extension" -ForegroundColor Red
        Write-Host "错误信息: $($_.Exception.Message)" -ForegroundColor Red
    }
}

Write-Host "🎉 扩展安装完成！" -ForegroundColor Green
Write-Host "💡 建议重启 VSCode 以确保所有扩展正常工作" -ForegroundColor Cyan
