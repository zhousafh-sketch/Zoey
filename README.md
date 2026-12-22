# 星屿飞行社 · SkyIsles

星屿飞行社提供分龄家庭视觉小游戏、家长设置、时长管理和本地报告。游戏分数不能推算视力或判断治疗效果。专项模式仅供医嘱相符的家庭使用。

## 版本与入口

| 版本 | 入口 | 用途 |
| --- | --- | --- |
| V9.0 | [单文件页面](outputs/SkyIsles-v9/SkyIsles-v9.html) | 下载至本机后用新版 Edge 或 Chrome 打开。首屏为玩法示范，右上角可进入游戏首页。 |
| V9.0 Windows | [桌面构建](work/v90-desktop) · [安装包构建](work/v90-setup) · [使用说明](outputs/SkyIsles-v9-Windows/星屿飞行社-V9.0-使用说明.pdf) | 64 位 Windows 的离线版本，不需要邀请码。 |
| V9.2 | [内测工作台](outputs/SkyIsles-Trial) | 旧版家庭邀请和授权服务。 |
| V9.3 | [邀请工作台](outputs/SkyIsles-Invite-9.3) | 一键发码、本机预演、24 小时体验和连接检查。 |

## 在本地运行 V9.3

在 Windows 上安装 Node.js 24，从仓库根目录运行以下命令。

```powershell
Set-Location .\outputs\SkyIsles-Invite-9.3
node local.mjs
```

本机管理页为 `http://127.0.0.1:17857/`，家庭入口为 `http://127.0.0.1:17856/`。首次启动会在当前用户的 `%LOCALAPPDATA%\SkyIslesRemote` 生成管理口令和 SQLite 数据库。仅在本机管理页使用该口令。每个家庭使用独立邀请码，首次成功兑换开始连续计时。按 Ctrl+C 结束服务。

GitHub 仓库只保存项目，在 GitHub 上存放代码不会自动开通公网服务。V9.3 的外网分享需另行配置受信任的 HTTPS 站点。工作目录中的 `work/sky93-stage` 是包含可选站点入口的测试快照。

## 测试

以下命令从仓库根目录运行，测试使用临时数据。

```powershell
node --test outputs/SkyIsles-Trial/tests/*.test.mjs
node --test outputs/SkyIsles-Invite-9.3/tests/*.test.mjs
```

## 构建和资料保护

- 桌面版构建依赖 .NET Framework 4.8、Node.js 24 和 Microsoft.Web.WebView2 1.0.4402.50。将 NuGet 包解压到 `work/v90-desktop/sdk`，再运行该目录的 `build.ps1`。构建会校验 V9.0 HTML 原始文件的哈希，修改源文件时需同步检查。
- 桌面安装包使用 WiX 3.14.1、Python 和 Pillow。按 `installer.wxs` 中的相对路径放好桌面程序，在 `work/v90-setup` 运行 `art.py` 生成插图，再使用 WiX 编译和链接中文安装界面。
- 运行时凭据、家庭数据库、个人备份、病例、录音、测试截图和本机路径不随仓库同步。安装文件和第三方开发工具也不纳入源代码版本管理。
- 分发家庭版请只提供经过核对的安装包和使用说明，切勿转发管理端、数据库或管理口令。
