# AI智能旅游规划师

一个基于React + Vite构建的AI智能旅游规划应用原型。

## 功能特性

- ✨ **AI规划首页** - 欢迎页面，提供新建规划和查看历史行程入口
- 📝 **规划偏好输入** - 支持选择目的地、兴趣标签、天数、预算等
- 🎯 **方案推荐对比** - AI推荐的3个旅行方案对比
- 📅 **行程详情编辑** - 时间轴视图展示每日行程，支持活动详情查看和智能替换
- 📋 **我的行程列表** - 管理进行中、已预定、历史记录行程

## 技术栈

- React 19
- React Router v7
- Vite 7
- CSS3

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 项目结构

```
TravelPlanner_V2/
├── src/
│   ├── pages/           # 页面组件
│   │   ├── PlanningHomePage.jsx
│   │   ├── PreferencesInputPage.jsx
│   │   ├── PlansComparisonPage.jsx
│   │   ├── TripDetailPage.jsx
│   │   └── MyTripsPage.jsx
│   ├── context/         # Context API状态管理
│   │   └── PlanningContext.jsx
│   ├── App.jsx          # 主应用组件
│   └── main.jsx         # 入口文件
├── public/              # 静态资源
└── package.json         # 项目配置
```

## 页面路由

- `/` 或 `/planning` - AI规划首页
- `/planning/preferences` - 规划偏好输入页
- `/planning/plans` - 方案推荐对比页
- `/planning/trip-detail/:planId` - 行程详情页
- `/planning/my-trips` - 我的行程列表页

## 开发说明

本项目是一个前端原型，使用localStorage进行数据持久化。在实际应用中，应该连接后端API进行数据管理。

