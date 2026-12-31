# 个人音乐歌单管理项目（Vue 3 + Pinia）

## 功能

- 卡片 / 列表两种形式展示歌曲：歌曲名、歌手、专辑、时长、收藏状态、评分
- 添加、编辑歌曲各项信息
- 单个删除、勾选后批量删除
- 收藏 / 取消收藏一键切换
- Pinia 状态管理 + localStorage 持久化，刷新后数据保留
- 关键词搜索、按收藏筛选、全选

## 本地运行

```bash
npm install
npm run dev
```

## 打包

```bash
npm run build
```

产物在 `dist/` 目录。

## 部署到 GitHub Pages

1. 新建 GitHub 仓库（如 `my-vue`），将源码推送上去。
2. `vite.config.js` 中的 `base` 需与仓库名一致：`base: '/my-vue/'`。
3. 打包后把 `dist/` 内容发布到 `gh-pages` 分支；在仓库 Settings → Pages 中将 Source 设为 `gh-pages` 分支、根目录 `/`。
4. 线上地址：`https://<用户名>.github.io/my-vue/`。
5. 打包后可把 `dist/index.html` 复制一份为 `dist/404.html`，并加入 `.nojekyll` 文件，避免深链接刷新 404。

## 目录结构

```
src/
  main.js              入口
  App.vue              页面主体（列表、工具栏、交互）
  style.css            全局样式
  store/songs.js       Pinia 状态与 localStorage 持久化
  data/seed.js         示例歌曲
  components/
    SongItem.vue       单首歌曲卡片/行
    SongFormModal.vue  添加/编辑弹窗
    RatingStars.vue    评分星星
```
