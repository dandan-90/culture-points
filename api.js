/**
 * API 服务层 - 与后端云函数通信
 */

// API 基础配置
const API_CONFIG = {
    // 本地开发时使用，部署后改为腾讯云API网关地址
    baseURL: localStorage.getItem('api_base_url') || 'http://localhost:3000',
    timeout: 10000
};

// 设置API地址（部署后调用）
function setApiBaseURL(url) {
    API_CONFIG.baseURL = url;
    localStorage.setItem('api_base_url', url);
}

// 统一请求封装
async function request(endpoint, options = {}) {
    const url = `${API_CONFIG.baseURL}${endpoint}`;
    
    const config = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        ...options
    };
    
    if (config.body && typeof config.body === 'object') {
        config.body = JSON.stringify(config.body);
    }
    
    try {
        const response = await fetch(url, config);
        const data = await response.json();
        
        if (data.code !== 0) {
            throw new Error(data.message || '请求失败');
        }
        
        return data.data;
    } catch (error) {
        console.error('API Error:', error);
        // 如果API不可用，降级使用localStorage（开发模式）
        if (API_CONFIG.baseURL.includes('localhost')) {
            console.warn('API不可用，使用本地数据');
            return null;
        }
        throw error;
    }
}

// ===== 用户相关API =====
const UserAPI = {
    // 获取当前用户信息
    async getCurrentUser() {
        return request('/user/info');
    },
    
    // 获取排行榜
    async getLeaderboard(limit = 20) {
        return request(`/user/leaderboard?limit=${limit}`);
    },
    
    // 获取积分记录
    async getTransactions(type = 'all', limit = 50) {
        return request(`/user/transactions?type=${type}&limit=${limit}`);
    },
    
    // 获取徽章
    async getBadges() {
        return request('/user/badges');
    }
};

// ===== 申请相关API =====
const ApplicationAPI = {
    // 获取待审核申请（管理员）
    async getPending() {
        return request('/applications/pending');
    },
    
    // 提交申请
    async submit(data) {
        return request('/applications', {
            method: 'POST',
            body: data
        });
    },
    
    // 审批申请
    async review(applicationId, status, reviewNote = '') {
        return request('/applications/review', {
            method: 'POST',
            body: { applicationId, status, reviewNote }
        });
    },
    
    // 获取我的申请
    async getMyApplications() {
        return request('/applications/my');
    }
};

// ===== 活动相关API =====
const ActivityAPI = {
    // 获取活动列表
    async getList(status) {
        const url = status ? `/activities?status=${status}` : '/activities';
        return request(url);
    },
    
    // 报名活动
    async join(activityId) {
        return request('/activities/join', {
            method: 'POST',
            body: { activityId }
        });
    },
    
    // 创建活动（管理员）
    async create(data) {
        return request('/activities', {
            method: 'POST',
            body: data
        });
    },
    
    // 获取我的活动
    async getMyActivities() {
        return request('/activities/my');
    }
};

// ===== 积分兑换API =====
const ExchangeAPI = {
    // 获取可兑换物品
    async getItems() {
        return request('/exchange/items');
    },
    
    // 兑换物品
    async exchange(itemId, itemName, points) {
        return request('/exchange', {
            method: 'POST',
            body: { itemId, itemName, points }
        });
    },
    
    // 获取我的兑换记录
    async getMyExchanges() {
        return request('/exchange/my');
    }
};

// ===== 赞赏API =====
const AppreciateAPI = {
    // 发送赞赏
    async send(toUserId, type, reason, points = 10) {
        return request('/appreciations', {
            method: 'POST',
            body: { toUserId, type, reason, points }
        });
    },
    
    // 获取收到的赞赏
    async getReceived() {
        return request('/appreciations/received');
    },
    
    // 获取发送的赞赏
    async getSent() {
        return request('/appreciations/sent');
    }
};

// ===== 任务API =====
const TaskAPI = {
    // 获取任务列表
    async getList(status) {
        const url = status ? `/tasks?status=${status}` : '/tasks';
        return request(url);
    },
    
    // 发布任务
    async create(data) {
        return request('/tasks', {
            method: 'POST',
            body: data
        });
    },
    
    // 接取任务
    async accept(taskId) {
        return request('/tasks/accept', {
            method: 'POST',
            body: { taskId }
        });
    },
    
    // 完成任务
    async complete(taskId) {
        return request('/tasks/complete', {
            method: 'POST',
            body: { taskId }
        });
    }
};

// 导出API
const API = {
    setApiBaseURL,
    User: UserAPI,
    Application: ApplicationAPI,
    Activity: ActivityAPI,
    Exchange: ExchangeAPI,
    Appreciate: AppreciateAPI,
    Task: TaskAPI
};
