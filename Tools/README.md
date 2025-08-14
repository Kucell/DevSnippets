# 🛠️ Tools - 开发工具与配置

> 跨语言的开发工具、配置文件和自动化脚本集合

## 📁 **目录结构**

```
Tools/
├── 📁 docker/              # Docker相关配置
└── 📁 git-hooks/           # Git钩子脚本
```

## 🚀 **快速导航**

- **[Docker](./docker/)**: Docker配置、Dockerfile、docker-compose
- **[Git Hooks](./git-hooks/)**: Git钩子脚本、自动化工具

## 💡 **使用建议**

1. **Docker**: 根据项目需求修改配置，注意版本兼容性
2. **Git Hooks**: 根据团队规范调整钩子脚本
3. **配置文件**: 备份原配置后再应用新配置
4. **权限设置**: 确保脚本有适当的执行权限

## 🔧 **技术栈**

### **Docker**
- **容器化**: Docker Engine, Docker Compose
- **镜像管理**: 多阶段构建、镜像优化
- **网络配置**: 自定义网络、端口映射
- **数据卷**: 持久化存储、数据备份

### **Git工具**
- **钩子脚本**: pre-commit, post-commit, pre-push
- **代码质量**: 代码格式化、静态分析
- **自动化**: 测试运行、部署触发
- **团队协作**: 提交规范、分支策略

### **开发环境**
- **环境管理**: 虚拟环境、依赖管理
- **构建工具**: Webpack, Vite, Rollup
- **测试框架**: Jest, Mocha, PyTest
- **CI/CD**: GitHub Actions, GitLab CI

## 📝 **命名规范**

- **Docker文件**: `Dockerfile`, `docker-compose.yml`
- **Git钩子**: `pre-commit`, `post-commit`, `pre-push`
- **配置文件**: `工具名-配置.yml` (如: `webpack-config.js`)

## 🌟 **推荐工具**

- **Docker开发环境**: `docker/docker-compose.dev.yml`
- **代码质量检查**: `git-hooks/pre-commit`
- **自动化部署**: `git-hooks/post-push`
- **环境配置**: `docker/.env.example`

## 🚀 **运行环境**

- **Docker**: Docker 20.10+
- **Git**: Git 2.20+
- **操作系统**: Linux, macOS, Windows
- **权限**: 部分脚本需要管理员权限

## ⚠️ **注意事项**

1. **环境变量**: 检查配置文件中的环境变量
2. **端口冲突**: 注意Docker端口映射冲突
3. **数据持久化**: 重要数据要配置数据卷
4. **网络配置**: 确保容器间网络通信正常
5. **安全设置**: 生产环境要配置适当的安全策略

## 🔍 **调试技巧**

- 使用 `docker logs` 查看容器日志
- 使用 `docker exec` 进入容器调试
- 使用 `git --verbose` 查看详细输出
- 检查钩子脚本的执行权限和路径
