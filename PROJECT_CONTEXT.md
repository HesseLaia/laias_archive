# 当前项目状态

2026-12-26：已将获认可的 Mosby study 版本提升为根目录正式首页 `index.html`，保持原文案、朱雀仿宋、RememberMe 红色 / iLuoyang 蓝色配色及动效。

当前内容入口为 `assets/js/content.js`；样式在 `assets/css/site.css`；交互与动效在 `assets/js/site.js` 和 `assets/js/motion.js`。TextRebind 资源位于 `materials/textrebind/`。

旧版首页和完整布局草稿位于 `archive/`。此前完整开发记录保存于 `docs/PROJECT_CONTEXT_HISTORY.md`，其中旧路径和“未迁移”等状态描述仅供历史参考。

已准备 GitHub Pages 工作流，仅部署构建后的 `_site/`。本地运行 `python scripts/build.py` 校验及构建，双击 `start-preview.cmd` 可预览。

仓库目标：`https://github.com/HesseLaia/laias_archive.git`。用户将自行提交和推送。本地准备完成不代表已经上线；首次需要在仓库 Settings → Pages 中选择 GitHub Actions。
