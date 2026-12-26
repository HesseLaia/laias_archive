# Laia’s Files

Laia 的个人作品与文字档案。当前正式首页为根目录 `index.html`，使用朱雀仿宋与已确认的配色、文案和交互动效。纯静态网站，无需 API 密钥或前端依赖安装。

## 文件位置

- `index.html`：正式首页。
- `assets/css/site.css`：正式样式。
- `assets/js/content.js`：项目、关于和文字内容，日后改文案主要修改此文件。
- `assets/js/site.js`：页面渲染和交互。
- `assets/js/motion.js`：翻页与路由动效。
- `assets/fonts/`：本地字体及其许可证，发布时一并保留。
- `materials/textrebind/`：TextRebind 对照演示及资源。
- `archive/`：旧首页和布局草稿，保留供回溯，不包含在网站部署产物中。此目录仍会随 Git 推送到仓库。
- `docs/`：项目记录与上线说明。
- `scripts/`：构建与本地预览工具。
- `.github/workflows/pages.yml`：推送 main 后自动部署 GitHub Pages。

## 本地预览

在此文件夹运行：

```powershell
python scripts/build.py
python scripts/preview.py
```

打开 http://127.0.0.1:4194/laias_archive/ 。预览地址包含与 GitHub Pages 相同的项目子路径。修改文件后重新运行构建命令并刷新。也可双击 `start-preview.cmd`。

## 首次上线

1. 在 GitHub 仓库 Settings → Pages → Build and deployment 中，将 Source 选择为 **GitHub Actions**。
2. 在本目录初始化、提交并推送到 `https://github.com/HesseLaia/laias_archive.git` 的 `main` 分支。
3. 在仓库 Actions 中等待 “Deploy website to GitHub Pages” 成功。
4. 默认访问地址：https://hesselaia.github.io/laias_archive/ 。以成功部署后 GitHub 显示的 URL 为准。

如果先推送后才启用 Pages，启用后在 Actions 中选择此工作流 → Run workflow 再运行一次。

构建仅发布 `index.html`、`.nojekyll`、`assets/` 与 `materials/`，不会把旧稿、项目记录、脚本或 Git 配置复制进网站。所有站内资源采用相对路径，支持 `/laias_archive/` 项目子路径。项目详情使用 `#file/...`，刷新不需要额外服务端路由。

## 更新内容

修改正式文件，运行构建验证，提交并推送 `main` 即可自动更新。旧稿不是维护入口。

字体许可证位于 `assets/fonts/`；TextRebind 中书籍扫描节选的权利说明保留在相应演示页面中。请勿为整个仓库擅自添加覆盖这些第三方材料的统一许可。
