# 个人规划助手 (Personal Planner)

一个纯前端的个人规划 Web 应用，帮助你更好地管理日常生活和工作。数据完全存储在本地浏览器中，保护你的隐私。

## 功能特性

### 📝 每日待办 (Daily Todo)
- 创建、编辑、删除待办事项
- 设置优先级（高/中/低）
- 添加标签和预计时间
- 按日期查看历史待办
- 拖拽排序任务

### 📅 月历视图 (Calendar)
- 月历形式显示截止日期
- 快速添加截止日期事件
- 按类型分类（工作/个人/学习/其他）
- 查看即将到来的截止日期

### 📦 积压任务 (Backlog)
- 记录暂未安排的任务
- 一键添加到今日待办
- 设置预计完成日期
- 筛选和搜索任务

### 📚 知识库 (Knowledge Base)
- 记录最佳实践、学习笔记、反思总结
- 自定义分类管理
- 标签系统
- 全文搜索

## 技术栈

- **前端框架**: React 18 + TypeScript
- **构建工具**: Vite
- **UI框架**: Tailwind CSS + Headless UI
- **状态管理**: Zustand
- **数据存储**: IndexedDB (Dexie.js)
- **路由**: React Router v6
- **日期处理**: date-fns
- **图标**: Heroicons

## 快速开始

### 环境要求

- Node.js 20.19+ 或 22.12+
- npm 或 pnpm

### 安装依赖

```bash
cd planner-app
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 `http://localhost:5173` 启动。

### 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist` 目录。

### 预览生产版本

```bash
npm run preview
```

## 项目结构

```
planner-app/
├── src/
│   ├── components/          # 组件
│   │   ├── ui/              # 基础UI组件
│   │   ├── Todo/            # 待办相关组件
│   │   ├── Calendar/        # 月历相关组件
│   │   ├── Backlog/         # 积压相关组件
│   │   └── Knowledge/       # 知识库相关组件
│   ├── pages/               # 页面组件
│   ├── stores/              # Zustand 状态管理
│   ├── db/                  # IndexedDB 数据库层
│   │   ├── database.ts      # 数据库配置
│   │   ├── types.ts         # 类型定义
│   │   └── repositories/    # 数据访问层
│   ├── utils/               # 工具函数
│   ├── hooks/               # 自定义 Hooks
│   ├── App.tsx              # 应用入口
│   └── main.tsx             # 主入口
├── public/                  # 静态资源
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

## 数据存储

应用使用浏览器的 IndexedDB 进行数据存储：

- ✅ **数据持久化**: 关闭浏览器后数据仍然保留
- ✅ **隐私安全**: 数据完全存储在本地，不会上传到服务器
- ✅ **离线可用**: 无需网络连接即可使用

### 注意事项

- 清除浏览器数据会导致数据丢失
- 隐私模式下数据不会保留
- 数据无法自动同步到其他设备

## 部署

### 部署到 Vercel

1. 将代码推送到 GitHub
2. 在 Vercel 中导入项目
3. Vercel 会自动检测 Vite 项目并配置构建

### 部署到 Netlify

1. 将代码推送到 GitHub
2. 在 Netlify 中导入项目
3. 设置构建命令: `npm run build`
4. 设置发布目录: `dist`

### 手动部署

运行 `npm run build` 后，将 `dist` 目录的内容部署到任何静态文件服务器。

## 开发

### 代码规范

- 使用 TypeScript 进行类型检查
- 使用 ESLint 进行代码检查
- 使用 Tailwind CSS 进行样式开发

### 添加新功能

1. 在 `src/db/types.ts` 中定义数据类型
2. 在 `src/db/repositories/` 中创建数据访问层
3. 在 `src/stores/` 中创建状态管理
4. 在 `src/components/` 中创建 UI 组件
5. 在 `src/pages/` 中创建页面

## License

MIT
