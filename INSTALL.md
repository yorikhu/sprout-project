# 安装说明

## 使用 pnpm（推荐）

本项目推荐使用 pnpm 作为包管理器，它更快、更节省磁盘空间。

### 1. 安装 pnpm

如果还没有安装 pnpm，运行以下命令：

```bash
# 使用 npm 安装 pnpm
npm install -g pnpm

# 或者使用其他方式
# Windows (PowerShell)
iwr https://get.pnpm.io/install.ps1 | iex

# Linux/Mac
curl -fsSL https://get.pnpm.io/install.sh | sh -
```

### 2. 安装项目依赖

```bash
pnpm install
```

### 3. 启动开发服务器

```bash
pnpm dev
```

---

## 使用 npm（备选方案）

如果你不想安装 pnpm，也可以使用 npm：

```bash
npm install
npm run dev
```

但建议使用 pnpm 以获得更好的性能和体验。
