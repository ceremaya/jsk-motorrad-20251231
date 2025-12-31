# JSK Motorrad Website - 修复版本

这是JSK Motorrad摩托车网站的修复版本，解决了数据库SQL错误和部署问题。

## 🔧 修复的问题

### 1. SQL 错误修复
- ✅ 修复了 `ERROR: 42P07: relation "categories" already exists` 错误
- ✅ 所有建表语句改为使用 `CREATE TABLE IF NOT EXISTS`
- ✅ 添加了完整的外键约束检查
- ✅ 添加了条件化的索引创建
- ✅ 添加了安全的示例数据插入

### 2. 环境变量配置修复
- ✅ 确保Supabase环境变量名称正确
- ✅ 添加了环境变量验证

## 📁 项目结构

```
jsk-motorrad-website/
├── package.json          ⬅️ 根目录配置文件
├── vite.config.ts         ⬅️ Vite构建配置
├── index.html            ⬅️ 入口HTML文件
├── src/                  ⬅️ 源代码
│   ├── App.tsx
│   ├── main.tsx
│   ├── components/       ⬅️ React组件
│   ├── pages/           ⬅️ 页面组件
│   └── lib/             ⬅️ 工具库
├── public/              ⬅️ 静态资源
│   └── images/          ⬅️ 图片资源
└── supabase/            ⬅️ 数据库相关
    └── tables/          ⬅️ 修复的SQL表结构
```

## 🚀 Vercel 部署步骤

### 第一步：删除并重新创建GitHub仓库

1. **删除旧仓库**：访问 https://github.com/ceremaya/jsk-motorrad-website
   - 进入仓库设置页面
   - 滚动到最底部，点击 "Delete this repository"
   
2. **重新创建仓库**：
   - 创建新的仓库：`jsk-motorrad-website`
   - 选择Public（推荐）

### 第二步：正确上传项目文件

**⚠️ 重要：上传时要确保文件结构正确！**

1. **解压本部署包**
2. **上传文件**：
   - 选择解压后**文件夹内的所有文件**（不是文件夹本身）
   - 确保 `package.json` 在仓库根目录
   - 确保目录结构如上所示

### 第三步：配置Vercel

1. **项目导入**：
   - 登录 [vercel.com](https://vercel.com)
   - 点击 "New Project"
   - 导入你的GitHub仓库

2. **构建配置**：
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

3. **环境变量配置**：
   ```
   VITE_SUPABASE_URL=https://uhtjsgviikvgvkeqtbht.supabase.co
   VITE_SUPABASE_ANON_KEY=你的实际匿名密钥
   ```

### 第四步：数据库初始化

在Supabase中执行：
```sql
-- 使用修复版本的数据库初始化脚本
-- 文件：database-init-fixed.sql
```

## 🔍 验证部署

部署成功后检查：
- ✅ 网站能够正常访问
- ✅ Logo显示正确（白底黑字）
- ✅ 导航菜单工作正常
- ✅ 无JavaScript控制台错误
- ✅ 数据库连接正常

## 📞 如果遇到问题

### 常见问题解决

1. **构建失败** → 检查文件是否在根目录
2. **环境变量错误** → 确认Supabase密钥正确
3. **SQL错误** → 使用提供的修复版数据库脚本

### 技术支持

- Vercel文档：https://vercel.com/docs
- Supabase文档：https://supabase.com/docs
- React文档：https://react.dev

---

## 🎯 重要提醒

1. **确保package.json在根目录** - 这是最常见的部署失败原因
2. **使用修复版的SQL脚本** - 避免重复创建表的错误
3. **正确设置环境变量** - 使用VITE_前缀

**预计部署时间：15-30分钟**

祝部署顺利！🎉
