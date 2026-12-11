// @ts-check
import { defineConfig } from 'astro/config';

// 周小草作品集 - Astro 配置
export default defineConfig({
  // 部署到 GitHub Pages 时改 site 和 base
  // site: 'https://用户名.github.io',
  // base: '/portfolio',
  server: {
    host: true,
    port: 4321
  },
  build: {
    inlineStylesheets: 'auto'
  },
  vite: {
    server: {
      // 关闭公共目录缓存，运行中新增的静态文件（如视频）无需重启即可访问
      fs: {
        cachedChecks: false
      }
    }
  }
});
