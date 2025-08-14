# 🐧 Linux - 系统管理与脚本

> Linux系统管理、Shell脚本和系统配置的代码片段集合

## 📁 **目录结构**

```
Linux/
├── 📁 shell-scripts/        # Shell脚本集合
└── 📁 system-config/        # 系统配置文件
```

## 🚀 **快速导航**

- **[Shell Scripts](./shell-scripts/)**: 自动化脚本、系统维护脚本
- **[System Config](./system-config/)**: 系统配置文件、服务配置

## 💡 **使用建议**

1. **Shell脚本**: 根据系统环境修改路径和权限
2. **配置文件**: 备份原配置后再应用新配置
3. **权限管理**: 注意脚本的执行权限设置
4. **测试环境**: 在生产环境使用前先在测试环境验证

## 🔧 **技术栈**

### **Shell脚本**
- **Bash**: 主要脚本语言，兼容性好
- **Zsh**: 增强的Shell，支持插件和主题
- **Python**: 系统管理脚本，跨平台兼容
- **Perl**: 文本处理和系统管理

### **系统管理**
- **服务管理**: systemd, service, chkconfig
- **进程管理**: ps, top, htop, kill
- **文件管理**: find, grep, sed, awk
- **网络管理**: netstat, ss, iptables, firewalld

### **自动化工具**
- **Cron**: 定时任务调度
- **Ansible**: 配置管理和自动化
- **Docker**: 容器化部署
- **Kubernetes**: 容器编排

## 📝 **命名规范**

- **Shell脚本**: `功能-描述.sh` (如: `backup-database.sh`)
- **配置文件**: `服务名-配置.conf` (如: `nginx-site.conf`)
- **Python脚本**: `功能-描述.py` (如: `system-monitor.py`)

## 🌟 **推荐脚本**

- **系统备份**: `shell-scripts/backup-system.sh`
- **日志清理**: `shell-scripts/clean-logs.sh`
- **服务监控**: `shell-scripts/service-monitor.sh`
- **Nginx配置**: `system-config/nginx-ssl.conf`

## 🚀 **运行环境**

- **操作系统**: Linux (Ubuntu, CentOS, RHEL, Debian)
- **Shell**: Bash 4.0+, Zsh 5.0+
- **Python**: Python 3.6+
- **权限**: 部分脚本需要root权限

## ⚠️ **注意事项**

1. **备份重要数据**: 执行脚本前备份相关配置
2. **权限检查**: 确保脚本有适当的执行权限
3. **环境变量**: 检查脚本依赖的环境变量
4. **日志记录**: 重要操作要记录日志
5. **错误处理**: 脚本应包含适当的错误处理

## 🔍 **调试技巧**

- 使用 `bash -x script.sh` 调试脚本
- 添加 `set -e` 在错误时退出
- 使用 `trap` 捕获信号和错误
- 添加详细的日志输出
