#!/bin/bash

# ===== 系统监控脚本 =====
# 功能: 监控系统资源使用情况，包括CPU、内存、磁盘、网络等
# 作者: DevSnippets
# 版本: 1.0.0

set -e  # 遇到错误时退出

# 配置变量
LOG_FILE="/var/log/system-monitor.log"
ALERT_THRESHOLD_CPU=80
ALERT_THRESHOLD_MEMORY=85
ALERT_THRESHOLD_DISK=90
CHECK_INTERVAL=60  # 检查间隔（秒）

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 日志函数
log_message() {
    local level="$1"
    local message="$2"
    local timestamp=$(date '+%Y-%m-%d %H:%M:%S')
    echo "[$timestamp] [$level] $message" | tee -a "$LOG_FILE"
}

# 获取CPU使用率
get_cpu_usage() {
    local cpu_usage=$(top -bn1 | grep "Cpu(s)" | awk '{print $2}' | cut -d'%' -f1)
    echo "$cpu_usage"
}

# 获取内存使用率
get_memory_usage() {
    local mem_info=$(free | grep Mem)
    local total=$(echo $mem_info | awk '{print $2}')
    local used=$(echo $mem_info | awk '{print $3}')
    local usage=$((used * 100 / total))
    echo "$usage"
}

# 获取磁盘使用率
get_disk_usage() {
    local disk_usage=$(df -h / | awk 'NR==2 {print $5}' | cut -d'%' -f1)
    echo "$disk_usage"
}

# 获取网络状态
get_network_status() {
    local network_info=$(netstat -i | grep -E '^(eth|en|wlan)' | head -1)
    if [ -n "$network_info" ]; then
        echo "正常"
    else
        echo "异常"
    fi
}

# 获取系统负载
get_system_load() {
    local load_avg=$(uptime | awk -F'load average:' '{print $2}' | awk '{print $1}' | cut -d',' -f1)
    echo "$load_avg"
}

# 获取进程数量
get_process_count() {
    local process_count=$(ps aux | wc -l)
    echo "$((process_count - 1))"  # 减去标题行
}

# 检查服务状态
check_service_status() {
    local service_name="$1"
    if systemctl is-active --quiet "$service_name"; then
        echo "运行中"
    else
        echo "已停止"
    fi
}

# 发送告警
send_alert() {
    local component="$1"
    local value="$2"
    local threshold="$3"
    
    log_message "ALERT" "$component 使用率过高: ${value}% (阈值: ${threshold}%)"
    
    # 这里可以添加告警通知逻辑，如发送邮件、短信等
    # 例如: echo "告警: $component 使用率过高" | mail -s "系统告警" admin@example.com
}

# 生成系统报告
generate_report() {
    local timestamp=$(date '+%Y-%m-%d %H:%M:%S')
    local cpu_usage=$(get_cpu_usage)
    local mem_usage=$(get_memory_usage)
    local disk_usage=$(get_disk_usage)
    local network_status=$(get_network_status)
    local system_load=$(get_system_load)
    local process_count=$(get_process_count)
    
    echo "=========================================="
    echo "系统监控报告 - $timestamp"
    echo "=========================================="
    echo "CPU 使用率: ${cpu_usage}%"
    echo "内存使用率: ${mem_usage}%"
    echo "磁盘使用率: ${disk_usage}%"
    echo "网络状态: $network_status"
    echo "系统负载: $system_load"
    echo "进程数量: $process_count"
    echo "=========================================="
    
    # 检查告警条件
    if [ "$cpu_usage" -gt "$ALERT_THRESHOLD_CPU" ]; then
        send_alert "CPU" "$cpu_usage" "$ALERT_THRESHOLD_CPU"
    fi
    
    if [ "$mem_usage" -gt "$ALERT_THRESHOLD_MEMORY" ]; then
        send_alert "内存" "$mem_usage" "$ALERT_THRESHOLD_MEMORY"
    fi
    
    if [ "$disk_usage" -gt "$ALERT_THRESHOLD_DISK" ]; then
        send_alert "磁盘" "$disk_usage" "$ALERT_THRESHOLD_DISK"
    fi
}

# 显示帮助信息
show_help() {
    echo "系统监控脚本使用方法:"
    echo "  $0 [选项]"
    echo ""
    echo "选项:"
    echo "  -h, --help     显示此帮助信息"
    echo "  -r, --report   生成一次系统报告"
    echo "  -m, --monitor  持续监控模式"
    echo "  -c, --config   显示配置信息"
    echo ""
    echo "示例:"
    echo "  $0 -r          生成一次报告"
    echo "  $0 -m          持续监控"
    echo "  $0 -c          显示配置"
}

# 显示配置信息
show_config() {
    echo "系统监控配置:"
    echo "  日志文件: $LOG_FILE"
    echo "  CPU告警阈值: ${ALERT_THRESHOLD_CPU}%"
    echo "  内存告警阈值: ${ALERT_THRESHOLD_MEMORY}%"
    echo "  磁盘告警阈值: ${ALERT_THRESHOLD_DISK}%"
    echo "  检查间隔: ${CHECK_INTERVAL}秒"
}

# 持续监控模式
monitor_mode() {
    log_message "INFO" "启动持续监控模式，检查间隔: ${CHECK_INTERVAL}秒"
    
    while true; do
        generate_report
        sleep "$CHECK_INTERVAL"
    done
}

# 主函数
main() {
    # 检查是否为root用户
    if [ "$EUID" -ne 0 ]; then
        echo -e "${RED}错误: 此脚本需要root权限运行${NC}"
        exit 1
    fi
    
    # 创建日志目录
    mkdir -p "$(dirname "$LOG_FILE")"
    
    # 解析命令行参数
    case "${1:-}" in
        -h|--help)
            show_help
            exit 0
            ;;
        -r|--report)
            generate_report
            exit 0
            ;;
        -m|--monitor)
            monitor_mode
            exit 0
            ;;
        -c|--config)
            show_config
            exit 0
            ;;
        "")
            # 默认生成一次报告
            generate_report
            exit 0
            ;;
        *)
            echo -e "${RED}错误: 未知选项 $1${NC}"
            show_help
            exit 1
            ;;
    esac
}

# 捕获信号
trap 'log_message "INFO" "脚本被中断"; exit 0' INT TERM

# 运行主函数
main "$@"
