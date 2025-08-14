// ===== JavaScript 异步编程示例集合 =====

/**
 * 基础 async/await 示例
 * 展示如何将 Promise 转换为 async/await 语法
 */

// 1. 基础异步函数
async function fetchUserData(userId) {
    try {
        const response = await fetch(`https://api.example.com/users/${userId}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const userData = await response.json();
        return userData;
    } catch (error) {
        console.error('获取用户数据失败:', error);
        throw error;
    }
}

// 2. 并行执行多个异步操作
async function fetchMultipleUsers(userIds) {
    try {
        const promises = userIds.map(id => fetchUserData(id));
        const users = await Promise.all(promises);
        return users;
    } catch (error) {
        console.error('批量获取用户失败:', error);
        throw error;
    }
}

// 3. 顺序执行异步操作
async function processUserSequentially(userIds) {
    const results = [];
    for (const id of userIds) {
        try {
            const user = await fetchUserData(id);
            results.push(user);
        } catch (error) {
            console.error(`用户 ${id} 处理失败:`, error);
            results.push(null);
        }
    }
    return results;
}

// 4. 带超时的异步操作
async function fetchWithTimeout(url, timeout = 5000) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    
    try {
        const response = await fetch(url, {
            signal: controller.signal
        });
        clearTimeout(timeoutId);
        return await response.json();
    } catch (error) {
        clearTimeout(timeoutId);
        if (error.name === 'AbortError') {
            throw new Error('请求超时');
        }
        throw error;
    }
}

// 5. 重试机制
async function fetchWithRetry(url, maxRetries = 3, delay = 1000) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            if (attempt === maxRetries) {
                throw new Error(`重试${maxRetries}次后仍然失败: ${error.message}`);
            }
            console.log(`第${attempt}次尝试失败，${delay}ms后重试...`);
            await new Promise(resolve => setTimeout(resolve, delay));
            delay *= 2; // 指数退避
        }
    }
}

// 6. 异步队列处理
class AsyncQueue {
    constructor(concurrency = 3) {
        this.concurrency = concurrency;
        this.queue = [];
        this.running = 0;
    }

    async add(task) {
        return new Promise((resolve, reject) => {
            this.queue.push({ task, resolve, reject });
            this.process();
        });
    }

    async process() {
        if (this.running >= this.concurrency || this.queue.length === 0) {
            return;
        }

        this.running++;
        const { task, resolve, reject } = this.queue.shift();

        try {
            const result = await task();
            resolve(result);
        } catch (error) {
            reject(error);
        } finally {
            this.running--;
            this.process();
        }
    }
}

// 7. 异步缓存
class AsyncCache {
    constructor() {
        this.cache = new Map();
        this.pending = new Map();
    }

    async get(key, fetcher) {
        // 如果缓存中有数据，直接返回
        if (this.cache.has(key)) {
            return this.cache.get(key);
        }

        // 如果正在获取中，等待结果
        if (this.pending.has(key)) {
            return this.pending.get(key);
        }

        // 开始获取数据
        const promise = fetcher().then(data => {
            this.cache.set(key, data);
            this.pending.delete(key);
            return data;
        }).catch(error => {
            this.pending.delete(key);
            throw error;
        });

        this.pending.set(key, promise);
        return promise;
    }

    clear() {
        this.cache.clear();
        this.pending.clear();
    }
}

// 8. 异步错误边界
async function withErrorBoundary(asyncFn, fallback) {
    try {
        return await asyncFn();
    } catch (error) {
        console.error('异步操作失败:', error);
        return fallback;
    }
}

// 9. 异步进度跟踪
async function processWithProgress(items, processor, onProgress) {
    const results = [];
    const total = items.length;
    
    for (let i = 0; i < total; i++) {
        const result = await processor(items[i]);
        results.push(result);
        
        const progress = ((i + 1) / total) * 100;
        onProgress(progress, i + 1, total);
    }
    
    return results;
}

// 10. 异步事件发射器
class AsyncEventEmitter {
    constructor() {
        this.events = {};
    }

    on(event, listener) {
        if (!this.events[event]) {
            this.events[event] = [];
        }
        this.events[event].push(listener);
    }

    async emit(event, ...args) {
        if (!this.events[event]) {
            return;
        }
        
        const promises = this.events[event].map(listener => {
            try {
                return Promise.resolve(listener(...args));
            } catch (error) {
                console.error(`事件监听器错误:`, error);
                return Promise.resolve();
            }
        });
        
        await Promise.all(promises);
    }
}

// 使用示例
async function demonstrateAsyncFeatures() {
    console.log('=== 异步编程示例演示 ===');
    
    // 创建异步队列
    const queue = new AsyncQueue(2);
    
    // 模拟异步任务
    const tasks = Array.from({ length: 5 }, (_, i) => async () => {
        const delay = Math.random() * 2000 + 500;
        await new Promise(resolve => setTimeout(resolve, delay));
        console.log(`任务 ${i + 1} 完成，耗时 ${delay.toFixed(0)}ms`);
        return `任务${i + 1}结果`;
    });
    
    // 添加任务到队列
    const promises = tasks.map(task => queue.add(task));
    
    // 等待所有任务完成
    const results = await Promise.all(promises);
    console.log('所有任务完成:', results);
    
    // 演示进度跟踪
    const items = Array.from({ length: 10 }, (_, i) => i);
    const results2 = await processWithProgress(
        items,
        async (item) => {
            await new Promise(resolve => setTimeout(resolve, 100));
            return item * 2;
        },
        (progress, current, total) => {
            console.log(`进度: ${progress.toFixed(1)}% (${current}/${total})`);
        }
    );
    
    console.log('进度跟踪完成:', results2);
}

// 导出所有函数供外部使用
export {
    fetchUserData,
    fetchMultipleUsers,
    processUserSequentially,
    fetchWithTimeout,
    fetchWithRetry,
    AsyncQueue,
    AsyncCache,
    withErrorBoundary,
    processWithProgress,
    AsyncEventEmitter,
    demonstrateAsyncFeatures
};

// 如果在浏览器环境中，直接调用演示
if (typeof window !== 'undefined') {
    demonstrateAsyncFeatures();
}
