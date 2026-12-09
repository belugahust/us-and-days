# 设计与素材参考

本项目的界面和业务代码独立实现，未复制下列项目源码。它们作为模块规划和交互组织的参考。

- [ibnusab/mylove](https://github.com/ibnusab/mylove)：参考其 README 中的情侣首页、故事时间线、相册、纪念日和设置模块。该仓库未标明开源许可，因此未复用代码、图片或图标。
- [monicahq/monica](https://github.com/monicahq/monica)：参考个人关系记录、重要日期和生活事件的产品思路。未复用其 AGPL 代码。
- [Lucide](https://lucide.dev/)：使用 `lucide-react` 图标，ISC 许可。
- React、Vite、TypeScript：通过 npm 安装，许可参见各依赖。

## 用户提供的视觉参考

- https://v.douyin.com/Bh9R4l3ZaiU/
- https://v.douyin.com/KJs6I-7xOjo/

开发时两个链接分别跳转到抖音视频和图文验证页，无法取得实际画面。因此首版采用独立的奶油白、玫瑰粉、鼠尾草绿手账设计，没有声称已逐帧复刻视频。后续获得截图可进一步调整。

## 示例图片

示例图片来自 Unsplash，按 [Unsplash License](https://unsplash.com/license) 使用，作为静态素材保存在 `public/images`。这些是风景、花束和咖啡的占位图，可在设置和相册中替换为自己的照片。

| 文件 | 图片来源 |
| --- | --- |
| lake.jpg | https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1 |
| sea.jpg | https://images.unsplash.com/photo-1518837695005-2083093ee35b |
| flowers.jpg | https://images.unsplash.com/photo-1490750967868-88aa4486c946 |
| coffee.jpg | https://images.unsplash.com/photo-1495474472287-4d71bcdd2085 |
| sunset.jpg | https://images.unsplash.com/photo-1472120435266-53107fd0c44a |

字体使用 Google Fonts 的 Noto Sans SC 和 Noto Serif SC（SIL Open Font License）。网络无法加载时自动使用系统中文字体。
