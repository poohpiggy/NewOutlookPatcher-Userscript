# NewOutlookPatcher-Userscript

A lightweight userscript for **Outlook on the Web** (`outlook.live.com`, `outlook.office.com`, `outlook.office365.com`, `outlook.cloud.microsoft`, and `-sdf` variants) that removes ads, promotional banners, tips popups, and sidebar/header product placement.

> **Using the New Outlook Windows desktop app (`olk.exe`)?**  
> Check out the Windhawk mod, merged into the official collection: [`new-outlook-patcher`](https://github.com/ramensoftware/windhawk-mods/blob/main/mods/new-outlook-patcher.wh.cpp).

## Install

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. Click the direct install link:  
   **[Install `new-outlook-patcher.user.js`](https://raw.githubusercontent.com/poohpiggy/NewOutlookPatcher-Userscript/main/new-outlook-patcher.user.js)**

## Features

All 12 web rules are enabled by default and can be toggled individually from your userscript manager's extension menu:

- **Advertisements**
  - First item ad in the email list (including loading shimmer/placeholder)
  - Lower-left OneDrive subscription banner
  - Right/bottom display ads panel
  - "Tips" popups (including Rewards sweepstakes popups)
- **Product placement**
  - Sidebar icons: Word, Excel, PowerPoint, To Do (legacy & ToDoMetaOs), OneDrive, More apps
  - Header buttons: Microsoft Rewards & Buy Microsoft 365 (with right-aligned button group fix)

## Credits & Upstream

- Original project: [valinet/NewOutlookPatcher](https://github.com/valinet/NewOutlookPatcher) (GPL-3.0)
- Active fork (CSS & React Fiber rules): [dyang886/NewOutlookPatcher](https://github.com/dyang886/NewOutlookPatcher) (GPL-3.0)

---

# 新版 Outlook 网页版去广告与精简（油猴脚本）

适用于 **Outlook 网页版**（`outlook.live.com`、`outlook.office.com`、`outlook.office365.com`、`outlook.cloud.microsoft` 及 `-sdf` 域名）的轻量级油猴脚本，用于屏蔽邮件列表首条广告、OneDrive 横幅、广告面板、Tips 提示弹窗以及侧边栏/顶栏推广入口。

> **如果你使用的是 Windows 新版 Outlook 桌面客户端（`olk.exe`）：**  
> 请使用对应的 Windhawk 插件（已合并进官方库）：[`new-outlook-patcher`](https://github.com/ramensoftware/windhawk-mods/blob/main/mods/new-outlook-patcher.wh.cpp)。

## 安装方法

1. 在浏览器中安装 [Tampermonkey](https://www.tampermonkey.net/) 或 [Violentmonkey](https://violentmonkey.github.io/)。
2. 点击下方直链一键安装：  
   **[安装 `new-outlook-patcher.user.js`](https://raw.githubusercontent.com/poohpiggy/NewOutlookPatcher-Userscript/main/new-outlook-patcher.user.js)**

## 主要功能

全部 12 项开关默认开启，可在浏览器油猴扩展菜单中单独切换：

- **广告屏蔽**：邮件列表首条广告（含加载占位）、左下角 OneDrive 推广横幅、右侧/底部广告面板、Tips 提示与 Rewards 抽奖弹窗。
- **推广入口隐藏**：侧边栏 Word / Excel / PowerPoint / To Do / OneDrive / 更多应用图标，顶栏 Microsoft Rewards / 购买 Microsoft 365 按钮（含右侧按钮组对齐修复）。

## 致谢与上游来源

- 原版项目：[valinet/NewOutlookPatcher](https://github.com/valinet/NewOutlookPatcher)（GPL-3.0）
- 活跃 Fork（CSS 与 React Fiber 匹配规则来源）：[dyang886/NewOutlookPatcher](https://github.com/dyang886/NewOutlookPatcher)（GPL-3.0）
