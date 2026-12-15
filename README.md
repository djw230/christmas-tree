<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/18Xuo8eu1TOQIvE_im5HGwJMUqD-9uAMp

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## 相册与部署

- 内置回忆照片放在 `public/assets/photos/`（构建后为 `assets/photos/`），默认列表在 `constants.ts` 的 `GALLERY_IMAGES`。所有访客打开页面都会加载这些照片。
- 内置照片已压缩为最长边 512px（8 张合计约 330KB）；照片贴图异步加载，加载慢或失败不会阻塞圣诞树渲染。
- 本机上传照片仍保存在浏览器 IndexedDB（`lib/imageStore.ts`），刷新后保留，但只对当前浏览器/设备可见。
- 构建：`npm install && npm run build`，产物在 `dist/`。
- `main` 分支存放构建产物，GitHub Pages 直接从 `main` 根目录发布；源码在 `source` 分支。
- 加载/渲染错误会显示在页面底部的诊断面板；`?lite=1` 可降低粒子与后处理开销。手机端建议使用 Chrome / Safari，微信内置浏览器请改用系统浏览器。
