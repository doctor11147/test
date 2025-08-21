# 部署说明

本文档说明如何部署任务管理系统到生产环境。

## 环境要求

- Node.js >= 16.0.0
- npm >= 8.0.0
- 现代浏览器支持

## 构建步骤

### 1. 安装依赖

```bash
npm install
```

### 2. 环境配置

创建 `.env.production` 文件并配置以下环境变量：

```env
# API配置
VUE_APP_API_BASE_URL=https://your-api-domain.com/api

# 应用配置
VUE_APP_TITLE=任务管理系统
VUE_APP_DESCRIPTION=基于四象限时间管理法的现代化任务管理系统

# 生产环境配置
NODE_ENV=production
VUE_APP_ENV=production

# 调试配置
VUE_APP_DEBUG=false
VUE_APP_LOG_LEVEL=error
```

### 3. 构建生产版本

```bash
npm run build
```

构建完成后，会在 `dist` 目录生成静态文件。

### 4. 部署到服务器

#### Nginx 配置示例

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/your/dist;
    index index.html;

    # 处理 Vue Router 的 history 模式
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # API 代理（如果需要）
    location /api/ {
        proxy_pass http://your-backend-server:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

#### Apache 配置示例

在 `dist` 目录创建 `.htaccess` 文件：

```apache
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# 静态资源缓存
<IfModule mod_expires.c>
    ExpiresActive on
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/ico "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
</IfModule>
```

## Docker 部署

### 1. 创建 Dockerfile

```dockerfile
# 构建阶段
FROM node:16-alpine as build-stage

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

# 生产阶段
FROM nginx:stable-alpine as production-stage

COPY --from=build-stage /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### 2. 创建 nginx.conf

```nginx
events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    server {
        listen 80;
        server_name localhost;
        root /usr/share/nginx/html;
        index index.html;

        location / {
            try_files $uri $uri/ /index.html;
        }

        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
}
```

### 3. 构建和运行 Docker 镜像

```bash
# 构建镜像
docker build -t task-management-system .

# 运行容器
docker run -d -p 80:80 task-management-system
```

## 云平台部署

### Vercel 部署

1. 安装 Vercel CLI：
```bash
npm i -g vercel
```

2. 部署：
```bash
vercel --prod
```

### Netlify 部署

1. 构建项目：
```bash
npm run build
```

2. 将 `dist` 目录拖拽到 Netlify 部署界面

3. 配置重定向规则（`_redirects` 文件）：
```
/*    /index.html   200
```

### GitHub Pages 部署

1. 在 `package.json` 中添加部署脚本：
```json
{
  "scripts": {
    "deploy": "gh-pages -d dist"
  }
}
```

2. 安装 gh-pages：
```bash
npm install --save-dev gh-pages
```

3. 部署：
```bash
npm run build
npm run deploy
```

## 性能优化

### 1. 代码分割

项目已配置路由级别的代码分割，确保按需加载。

### 2. 静态资源优化

- 图片压缩和 WebP 格式支持
- CSS 和 JS 文件压缩
- 静态资源 CDN 加速

### 3. 缓存策略

- 静态资源长期缓存
- API 响应适当缓存
- 浏览器缓存优化

## 监控和日志

### 1. 错误监控

集成错误监控服务（如 Sentry）：

```javascript
// 在 main.ts 中配置
import * as Sentry from "@sentry/vue";

Sentry.init({
  app,
  dsn: "your-sentry-dsn",
  environment: process.env.VUE_APP_ENV,
});
```

### 2. 性能监控

使用 Web Vitals 监控核心性能指标：

```javascript
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

## 安全配置

### 1. HTTPS 配置

确保生产环境使用 HTTPS：

```nginx
server {
    listen 443 ssl;
    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;
    # ... 其他配置
}
```

### 2. 安全头配置

```nginx
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;
```

## 故障排除

### 常见问题

1. **路由刷新 404**
   - 确保服务器配置了正确的重写规则
   - 检查 `try_files` 配置

2. **API 请求失败**
   - 检查 CORS 配置
   - 验证 API 基础 URL 配置
   - 检查网络连接

3. **静态资源加载失败**
   - 检查文件路径配置
   - 验证 CDN 配置
   - 检查缓存设置

### 调试技巧

1. 启用调试模式：
```javascript
localStorage.setItem('debug', 'true');
```

2. 查看网络请求：
   - 使用浏览器开发者工具
   - 检查 Network 面板

3. 查看控制台错误：
   - 检查 Console 面板
   - 查看错误堆栈信息

## 维护和更新

### 1. 定期更新依赖

```bash
npm audit
npm update
```

### 2. 监控应用性能

- 定期检查 Core Web Vitals
- 监控 API 响应时间
- 检查错误率

### 3. 备份策略

- 定期备份配置文件
- 备份用户数据
- 建立回滚机制
