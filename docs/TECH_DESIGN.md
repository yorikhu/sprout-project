# 新芽计划 - 技术设计文档

## 项目概述

**新芽计划（Sprout Project）** 是一个面向前端开发者的知识问答平台，通过刷题方式帮助开发者巩固和提升技术能力。项目采用现代化技术栈，题目数据以 JSON 格式存储在仓库中，便于版本管理和社区贡献。

### 核心目标
- 🎯 提供高质量的前端技术面试题和学习题
- 🌱 帮助开发者从"新芽"成长为技术"大树"
- 📚 支持多种技术栈分类（Vue、React、JavaScript 等）
- 💾 数据轻量化，易于维护和扩展

---

## 技术架构

### 1. 技术栈选型

#### 核心框架
| 技术 | 版本 | 用途 |
|------|------|------|
| **React** | 18.x | UI 框架，组件化开发 |
| **TypeScript** | 5.x | 类型安全，提升开发体验 |
| **Vite** | 5.x | 构建工具，快速开发体验 |

#### 路由与状态管理
| 技术 | 用途 |
|------|------|
| **React Router v6** | 单页应用路由管理 |
| **React Context + Hooks** | 轻量级全局状态管理 |
| **localStorage** | 持久化用户学习进度 |

#### UI 与样式
| 技术 | 用途 |
|------|------|
| **TailwindCSS** | 原子化 CSS 框架，快速开发 |
| **Lucide React** | 图标库 |

#### 开发工具
| 技术 | 用途 |
|------|------|
| **ESLint** | 代码质量检查 |
| **Prettier** | 代码格式化 |
| **Husky + lint-staged** | Git Hooks 提交前检查 |

---

### 2. 项目目录结构

```
sprout-project/
├── public/                     # 静态资源
│   └── favicon.svg
│
├── src/
│   ├── components/             # 可复用组件
│   │   ├── Layout/
│   │   │   ├── Header.tsx      # 顶部导航
│   │   │   └── Footer.tsx      # 页脚
│   │   ├── CategoryCard.tsx    # 分类卡片
│   │   ├── QuestionCard.tsx    # 题目卡片
│   │   ├── ProgressBar.tsx     # 进度条
│   │   └── Tag.tsx             # 标签组件
│   │
│   ├── pages/                  # 页面组件
│   │   ├── Home.tsx            # 首页 - 分类列表
│   │   ├── Category.tsx        # 分类详情页
│   │   ├── Practice.tsx        # 刷题页面
│   │   ├── Admin.tsx           # 题目录入页面
│   │   └── Stats.tsx           # 学习统计页面
│   │
│   ├── data/                   # 题目数据（JSON格式）
│   │   ├── categories.json     # 分类元数据
│   │   └── questions/          # 各分类题目
│   │       ├── react.json
│   │       ├── vue.json
│   │       ├── javascript.json
│   │       └── typescript.json
│   │
│   ├── hooks/                  # 自定义 Hooks
│   │   ├── useQuestions.ts     # 题目数据管理
│   │   ├── useProgress.ts      # 学习进度管理
│   │   └── useLocalStorage.ts  # localStorage 封装
│   │
│   ├── types/                  # TypeScript 类型定义
│   │   └── index.ts            # 全局类型定义
│   │
│   ├── utils/                  # 工具函数
│   │   ├── dataLoader.ts       # 数据加载器
│   │   ├── progressTracker.ts  # 进度追踪
│   │   └── validators.ts       # 表单验证
│   │
│   ├── context/                # Context 状态管理
│   │   └── ProgressContext.tsx # 全局进度状态
│   │
│   ├── App.tsx                 # 应用主组件
│   ├── main.tsx                # 应用入口
│   └── index.css               # 全局样式
│
├── docs/
│   └── TECH_DESIGN.md          # 本文档
│
├── .eslintrc.cjs               # ESLint 配置
├── .prettierrc                 # Prettier 配置
├── package.json
├── tsconfig.json               # TypeScript 配置
├── vite.config.ts              # Vite 配置
└── README.md                   # 项目说明
```

---

### 3. 数据结构设计

#### 3.1 分类元数据 (`src/data/categories.json`)

```json
{
  "categories": [
    {
      "id": "react",
      "name": "React.js",
      "description": "React 框架核心概念与最佳实践",
      "icon": "⚛️",
      "color": "from-blue-500 to-cyan-500",
      "questionCount": 0,
      "difficulty": "初级-高级"
    },
    {
      "id": "vue",
      "name": "Vue.js",
      "description": "Vue.js 框架相关知识",
      "icon": "🟢",
      "color": "from-green-500 to-emerald-500",
      "questionCount": 0,
      "difficulty": "初级-高级"
    }
  ]
}
```

#### 3.2 题目数据结构 (`src/data/questions/[category].json`)

```json
{
  "categoryId": "react",
  "version": "1.0.0",
  "lastUpdated": "2025-01-01",
  "questions": [
    {
      "id": "react-001",
      "type": "single",
      "question": "React 中用于管理组件状态的 Hook 是？",
      "options": [
        "useEffect",
        "useState",
        "useContext",
        "useReducer"
      ],
      "answer": "useState",
      "explanation": "useState 是 React 提供的最基本的状态管理 Hook，用于在函数组件中添加状态。",
      "difficulty": "初级",
      "tags": ["hooks", "基础", "状态管理"]
    }
  ]
}
```

**字段说明**
| 字段 | 类型 | 说明 |
|------|------|------|
| `id` | string | 题目唯一标识 |
| `type` | 'single' \| 'multiple' | 题目类型：单选/多选 |
| `question` | string | 题目内容 |
| `options` | string[] | 选项列表 |
| `answer` | string \| string[] | 正确答案（单选为字符串，多选为数组） |
| `explanation` | string | 答案解析 |
| `difficulty` | string | 难度级别：初级/中级/高级 |
| `tags` | string[] | 知识点标签 |

#### 3.3 用户进度数据 (`localStorage`)

```typescript
interface UserProgress {
  userId: string;
  totalAnswered: number;
  totalCorrect: number;
  categoryProgress: {
    [categoryId: string]: {
      answered: number;
      correct: number;
      wrongQuestions: string[]; // 错题ID列表
      bookmarked: string[];      // 收藏的题目ID
    };
  };
  questionHistory: {
    [questionId: string]: {
      isCorrect: boolean;
      timestamp: number;
      attempts: number;
    };
  };
}
```

---

### 4. 核心功能模块设计

#### 4.1 首页 - 分类列表

**功能**
- 展示所有技术分类卡片
- 每个卡片显示：图标、名称、描述、题目数量
- 响应式网格布局

**技术实现**
- 使用 CSS Grid 布局
- 动态加载分类数据
- 点击跳转到分类详情页

#### 4.2 分类详情页

**功能**
- 显示分类详细介绍
- 两个主要入口：[开始刷题] [录入题目]
- 显示该分类的统计数据（总题数、已完成、正确率）

**技术实现**
- 路由参数获取分类ID
- 加载对应分类的题目数据
- 从 localStorage 读取用户进度

#### 4.3 刷题页面

**功能**
- **题目展示**：支持单选和多选题型
- **答题交互**：
  - 点击选项后立即反馈（✓ 正确 / ✗ 错误）
  - 显示答案解析
  - 下一题 / 上一题导航
- **进度显示**：
  - 当前题号 / 总题数
  - 实时正确率
  - 进度条
- **刷题模式**：
  - 顺序模式：按顺序刷题
  - 随机模式：随机抽题
  - 错题模式：只刷错题
  - 收藏模式：只刷收藏的题目

**技术实现**
```typescript
// 使用自定义 Hook 管理题目状态
const {
  currentQuestion,
  currentIndex,
  selectedAnswer,
  isAnswered,
  isCorrect,
  handleAnswer,
  nextQuestion,
  previousQuestion,
  progress
} = usePractice(questions, mode);
```

#### 4.4 题目录入页面

**功能**
- 表单输入题目信息
- 实时预览
- 支持添加/删除选项
- 表单验证
- 保存到 JSON 文件

**技术实现**
- 使用受控组件管理表单状态
- 动态选项列表（可增删）
- 验证规则：
  - 题目必填
  - 至少2个选项
  - 答案必须在选项中
- JSON 格式化输出
- 文件下载或直接写入

#### 4.5 统计页面

**功能**
- 总览：总刷题数、总正确率
- 各分类进度环形图
- 错题列表（可点击跳转到对应题目）
- 学习趋势图（可选）

**技术实现**
- 从 localStorage 读取进度数据
- 计算各维度统计指标
- 可使用 Recharts 或 Chart.js 绘制图表

---

### 5. 状态管理方案

#### 5.1 全局状态 (Context)

**ProgressContext**
```typescript
interface ProgressContextType {
  progress: UserProgress;
  updateQuestionResult: (questionId: string, isCorrect: boolean) => void;
  bookmarkQuestion: (questionId: string) => void;
  getCategoryProgress: (categoryId: string) => CategoryProgress;
  resetProgress: () => void;
}
```

#### 5.2 本地状态 (useState)

- 页面级别状态使用 `useState`
- 表单状态使用受控组件
- 题目临时状态（当前选项、是否已答）使用组件内状态

---

### 6. 路由设计

```typescript
const routes = [
  {
    path: '/',
    element: <Home />,
    index: true
  },
  {
    path: '/category/:categoryId',
    element: <Category />
  },
  {
    path: '/practice/:categoryId',
    element: <Practice />
  },
  {
    path: '/practice/:categoryId/:mode',
    element: <Practice /> // mode: sequential | random | wrong | bookmarked
  },
  {
    path: '/admin/:categoryId',
    element: <Admin />
  },
  {
    path: '/stats',
    element: <Stats />
  }
];
```

---

### 7. 性能优化策略

#### 7.1 代码分割
- 使用 React.lazy() 进行路由级别代码分割
- 题目数据按需加载

#### 7.2 缓存策略
- 题目数据加载后缓存到内存
- localStorage 自动同步用户进度

#### 7.3 渲染优化
- 使用 React.memo() 优化卡片组件
- 避免不必要的重渲染

---

### 8. 开发规范

#### 8.1 命名规范
- 组件：PascalCase (例：`QuestionCard.tsx`)
- 函数/变量：camelCase (例：`useQuestions.ts`)
- 常量：UPPER_SNAKE_CASE (例：`MAX_OPTIONS`)
- 类型/接口：PascalCase (例：`Question`)

#### 8.2 Git 提交规范
```
feat: 新功能
fix: 修复bug
docs: 文档更新
style: 代码格式调整
refactor: 重构
test: 测试相关
chore: 构建/工具变动
```

#### 8.3 代码审查检查点
- [ ] TypeScript 类型定义完整
- [ ] 组件职责单一
- [ ] 无 console.log 调试代码
- [ ] 响应式设计适配
- [ ] 无 ESLint 警告

---

### 9. 部署方案

#### 9.1 构建命令
```bash
npm run build          # 生产构建
npm run preview        # 预览构建结果
```

#### 9.2 部署平台推荐
- **Vercel**：零配置，自动部署
- **Netlify**：支持表单处理
- **GitHub Pages**：免费静态托管

#### 9.3 环境变量
项目无需后端，暂无环境变量配置

---

### 10. 未来扩展方向

#### 10.1 功能扩展
- [ ] 支持主观题（填空、代码题）
- [ ] 用户登录与云端同步
- [ ] 排行榜与成就系统
- [ ] 题目评论与讨论
- [ ] 导出题目为 PDF

#### 10.2 技术优化
- [ ] PWA 支持（离线使用）
- [ ] 单元测试覆盖
- [ ] E2E 测试
- [ ] CI/CD 自动化

---

## 附录

### A. 参考资源
- [React 官方文档](https://react.dev/)
- [Vite 官方文档](https://vitejs.dev/)
- [TailwindCSS 文档](https://tailwindcss.com/)
- [React Router 文档](https://reactrouter.com/)

### B. 常见问题

**Q: 为什么选择 JSON 存储题目？**
A: JSON 格式简单易读，便于版本控制和社区贡献。对于小型题库（< 1000题）性能完全足够。

**Q: 如何添加新的技术分类？**
A: 在 `src/data/categories.json` 添加分类元数据，并在 `src/data/questions/` 创建对应的 JSON 文件。

**Q: 用户进度会丢失吗？**
A: 进度存储在浏览器 localStorage 中，清除浏览器数据会丢失。未来可考虑添加云端同步。

---

**文档版本**: v1.0.0
**最后更新**: 2025-04-23
**维护者**: 新芽计划团队
