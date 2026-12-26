# 上线准备与验证

准备日期：2026-12-26。当前只完成本地整理和验证，尚未提交、推送或上线。

## 首次发布

先进入仓库 https://github.com/HesseLaia/laias_archive/settings/pages ，在 Build and deployment → Source 选择 GitHub Actions。

然后在 PowerShell 运行：

```powershell
cd C:\Users\86137\Desktop\arbeit\personal_website
git init
git add .
git commit -m "Prepare personal archive for GitHub Pages"
git branch -M main
git remote add origin https://github.com/HesseLaia/laias_archive.git
git push -u origin main
```

如果已经配置 origin，把 `git remote add` 换为 `git remote set-url origin https://github.com/HesseLaia/laias_archive.git`。

推送后，在 https://github.com/HesseLaia/laias_archive/actions 等待部署成功。默认网站地址为 https://hesselaia.github.io/laias_archive/ 。如果先推送后才设置 Pages，在工作流页面手动 Run workflow。

## 本地检查结果

- 构建产物仅包含正式首页、静态资源、字体及许可证、TextRebind 演示，共 26 个文件。
- 构建时校验的 21 个本地资源引用全部存在，正式文件未发现 Unicode 替换字符。
- 所有正式 JavaScript 文件通过 Node 语法检查。
- 在 `/laias_archive/` 模拟项目子路径下，26 个发布文件全部 HTTP 200。
- 浏览器验证首页、8 个详情页的直接访问和刷新；390px 宽度下首页及这些详情页均无横向溢出。
- 验证首页点击进入 RememberMe，以及 TextRebind 详情中的图片与对照演示加载；浏览器未报告控制台错误。
- 修复 TextRebind 原创样例中不存在的 `../examples/sample.md` 链接，改为返回本地对照演示。
- 正式内容、交互和动效脚本与升级前版本逐字节一致，仅调整了入口、样式和字体的文件路径。
- 原有密钥格式扫描未发现命中；忽略规则覆盖环境文件、依赖目录和生成目录。

## 范围说明

`archive/`、`docs/`、开发脚本和项目记录不会进入网站部署产物，但仍会随 Git 推送进入仓库。旧稿保留供回溯，不是后续维护入口。

线上 GitHub Actions 执行和最终公开 URL 需在用户推送并启用 Pages 后确认；本地验证不等于已经部署成功。未对所有外部项目链接进行完整功能测试。
