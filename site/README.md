# Lexible 个人网站

[网站](https://menggou1.github.io/menggou1/) · [部署记录](https://github.com/menggou1/menggou1/actions/workflows/pages.yml)

网站独立于仓库根目录的 Profile README。内容、样式、脚本和插图在 `public/`，山湖背景由 `scripts/landscape.mjs` 在构建时生成。使用相对路径以兼容 Pages 子目录。页面运行时不依赖第三方服务。

## 本地开发

使用 Node.js 24 和 Python 3，在本目录运行以下命令。Python 仅用于本地静态服务器。

```sh
npm ci --ignore-scripts
npx playwright install --only-shell chromium
npm run build
npm test
npm run preview
```

打开 http://127.0.0.1:4173/ 。源文件修改后重新运行 `npm run build` 并刷新页面。构建会重新创建 `dist/`，请勿直接编辑产物。

## 部署与验证

修改 `site/` 或 `.github/workflows/pages.yml` 时，面向 main 的 PR 会运行构建和浏览器测试。推送到 main 或在 main 手动运行 Personal site 工作流时，测试通过后仅发布 `site/dist/`。仅改根目录的 README 或横幅不会触发部署。

可在 PowerShell 中复查线上站点。

```powershell
$env:SITE_URL = 'https://menggou1.github.io/menggou1/'
npm test
Remove-Item Env:SITE_URL
```
