/**
 * Culture Points — 完整交互脚本（含数据管理）
 */

// ===== 数据存储管理 =====
const DataStore = {
    // 获取数据
    get(key, defaultValue = null) {
        const data = localStorage.getItem(`cp_${key}`);
        return data ? JSON.parse(data) : defaultValue;
    },
    
    // 保存数据
    set(key, value) {
        localStorage.setItem(`cp_${key}`, JSON.stringify(value));
    },
    
    // 初始化默认数据
    init() {
        // 当前用户信息
        if (!this.get('currentUser')) {
            this.set('currentUser', {
                name: '张小明',
                avatar: '张',
                dept: '技术研发中心 · 前端组',
                employeeId: 'EMP001',
                points: 1250,
                monthlyPoints: 180,
                rank: 18,
                badges: 3
            });
        }
        
        // 积分记录
        if (!this.get('transactions')) {
            this.set('transactions', [
                { id: 1, title: '参加团队建设活动', date: '2025-05-05', status: 'approved', points: 50, type: 'in', icon: '🎉' },
                { id: 2, title: '提出流程优化建议', date: '2025-05-03', status: 'approved', points: 30, type: 'in', icon: '💡' },
                { id: 3, title: '完成企业文化培训', date: '2025-04-28', status: 'approved', points: 100, type: 'in', icon: '📚' },
                { id: 4, title: '参加志愿者活动', date: '2025-05-06', status: 'pending', points: 80, type: 'pending', icon: '⏳' }
            ]);
        }
        
        // 排行榜数据
        if (!this.get('leaderboard')) {
            this.set('leaderboard', [
                { rank: 1, name: '王大明', dept: '技术研发中心 · 前端组', points: 2580, avatar: '王' },
                { rank: 2, name: '李小红', dept: '产品运营部 · 用户增长', points: 2345, avatar: '李' },
                { rank: 3, name: '赵小强', dept: '市场销售部 · 大客户', points: 2180, avatar: '赵' },
                { rank: 4, name: '刘小美', dept: '人力资源部 · 招聘', points: 1950, avatar: '刘' },
                { rank: 5, name: '陈小军', dept: '财务部 · 核算', points: 1820, avatar: '陈' },
                { rank: 18, name: '张小明', dept: '技术研发中心 · 前端组', points: 1250, avatar: '张', isMe: true }
            ]);
        }
        
        // 活动列表
        if (!this.get('activities')) {
            this.set('activities', [
                { id: 1, name: '春季运动会', date: '5月15日', time: '14:00', location: '公司体育馆', points: 100, emoji: '🏃', joined: false },
                { id: 2, name: '企业文化创意大赛', date: '5月20日截止', time: '', location: '线上提交', points: 200, emoji: '🎨', joined: false },
                { id: 3, name: '环保志愿活动', date: '5月22日', time: '09:00', location: '城市公园', points: 80, emoji: '🌱', joined: false },
                { id: 4, name: '读书分享会', date: '5月25日', time: '15:00', location: '会议室A', points: 50, emoji: '📚', joined: false }
            ]);
        }
        
        // 徽章
        if (!this.get('badges')) {
            this.set('badges', [
                { id: 1, name: '创新之星', icon: '💡', earned: true },
                { id: 2, name: '协作之星', icon: '🤝', earned: true },
                { id: 3, name: '文化之星', icon: '🌟', earned: false }
            ]);
        }
        
        // 待审核申请（同步到管理后台）
        if (!this.get('pendingApplications')) {
            this.set('pendingApplications', [
                { id: 1, name: '张小明', avatar: '张', dept: '技术研发中心 · 前端组', employeeId: 'EMP001', type: '参加活动', typeTag: 'tag-blue', points: 80, time: '2025-05-06 10:30', reason: '参加志愿者活动，帮助社区清理环境，服务时长3小时。', proofs: [{ icon: '🖼️', name: '活动照片1' }, { icon: '🖼️', name: '活动照片2' }] },
                { id: 2, name: '李小红', avatar: '李', dept: '产品运营部 · 用户运营组', employeeId: 'EMP002', type: '提出建议', typeTag: 'tag-green', points: 50, time: '2025-05-06 09:15', reason: '针对APP首页布局提出优化建议，预计可提升用户留存率15%。', proofs: [{ icon: '📊', name: '调研报告' }] },
                { id: 3, name: '王大伟', avatar: '王', dept: '市场销售部 · 大客户组', employeeId: 'EMP003', type: '培训课程', typeTag: 'tag-purple', points: 100, time: '2025-05-05 16:45', reason: '完成公司组织的领导力培训课程，共计16课时。', proofs: [{ icon: '📜', name: '结业证书' }] },
                { id: 4, name: '赵丽华', avatar: '赵', dept: '人力资源部 · 招聘组', employeeId: 'EMP004', type: '团队协作', typeTag: 'tag-orange', points: 60, time: '2025-05-05 14:20', reason: '协助组织公司2025年度年会活动，负责现场签到和礼品发放工作。', proofs: [{ icon: '🖼️', name: '现场照片' }] }
            ]);
        }
        
        // 赞赏记录
        if (!this.get('appreciations')) {
            this.set('appreciations', []);
        }
        
        // 任务列表
        if (!this.get('tasks')) {
            this.set('tasks', []);
        }
        
        // 兑换记录
        if (!this.get('exchanges')) {
            this.set('exchanges', []);
        }
    }
};

// ===== 初始化 =====
document.addEventListener('DOMContentLoaded', () => {
    DataStore.init();
    loadTheme();
    renderPage();
    setupEventListeners();
    setTimeout(animateCounters, 300);
});

// ===== 主题切换 =====
function toggleTheme() {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
    }
}

// ===== 页面渲染 =====
async function renderPage() {
    // 尝试从API加载数据，如果失败则使用本地数据
    await loadDataFromAPI();
    renderHero();
    renderLeaderboard();
    renderTransactions();
    renderActivities();
    renderBadges();
}

// 从API加载数据
async function loadDataFromAPI() {
    try {
        // 获取用户信息
        const user = await API.User.getCurrentUser();
        if (user) {
            DataStore.set('currentUser', user);
        }
        
        // 获取排行榜
        const leaderboard = await API.User.getLeaderboard();
        if (leaderboard) {
            DataStore.set('leaderboard', leaderboard);
        }
        
        // 获取积分记录
        const transactions = await API.User.getTransactions('all');
        if (transactions) {
            DataStore.set('transactions', transactions);
        }
        
        // 获取徽章
        const badges = await API.User.getBadges();
        if (badges) {
            DataStore.set('badges', badges);
        }
        
        // 获取活动
        const activities = await API.Activity.getList();
        if (activities) {
            DataStore.set('activities', activities);
        }
    } catch (error) {
        console.warn('API加载失败，使用本地数据:', error);
    }
}

function renderHero() {
    const user = DataStore.get('currentUser');
    if (!user) return;
    
    document.querySelector('.hero__name').textContent = `你好，${user.name}`;
    document.querySelector('.hero__dept').textContent = user.dept;
    
    // 更新统计数据
    const stats = document.querySelectorAll('.stat__value');
    if (stats[0]) stats[0].dataset.count = user.points;
    if (stats[1]) stats[1].dataset.count = user.monthlyPoints;
    if (stats[2]) stats[2].dataset.count = user.rank;
    if (stats[3]) stats[3].dataset.count = user.badges;
}

function renderLeaderboard() {
    const leaderboard = DataStore.get('leaderboard', []);
    const lbContainer = document.querySelector('.lb');
    if (!lbContainer) return;
    
    // 计算最高分用于柱状图比例
    const maxPoints = Math.max(...leaderboard.map(item => item.points));
    
    lbContainer.innerHTML = leaderboard.map((item, index) => {
        let rankClass = '';
        if (index === 0) rankClass = 'lb__item--gold';
        else if (index === 1) rankClass = 'lb__item--silver';
        else if (index === 2) rankClass = 'lb__item--bronze';
        
        const meClass = item.isMe ? 'lb__item--me' : '';
        const avatarClass = item.isMe ? 'lb__avatar--me' : '';
        const meTag = item.isMe ? '<span class="lb__me-tag">我</span>' : '';
        
        // 计算柱状图宽度百分比
        const barWidth = Math.round((item.points / maxPoints) * 100);
        
        return `
            <div class="lb__item ${rankClass} ${meClass}" style="--bar-width: ${barWidth}%">
                <span class="lb__rank">${item.rank}</span>
                <div class="lb__avatar ${avatarClass}">${item.avatar}</div>
                <div class="lb__info">
                    <div class="lb__name">${item.name}${meTag}</div>
                    <div class="lb__dept">${item.dept}</div>
                </div>
                <div class="lb__pts">${item.points.toLocaleString()}</div>
            </div>
        `;
    }).join('');
}

function renderTransactions(filter = 'all') {
    const transactions = DataStore.get('transactions', []);
    const txContainer = document.querySelector('.tx-list');
    if (!txContainer) return;
    
    let filtered = transactions;
    if (filter === 'in') filtered = transactions.filter(t => t.type === 'in');
    else if (filter === 'out') filtered = transactions.filter(t => t.type === 'out');
    
    txContainer.innerHTML = filtered.map(tx => `
        <div class="tx tx--${tx.type}">
            <div class="tx__icon">${tx.icon}</div>
            <div class="tx__body">
                <div class="tx__title">${tx.title}</div>
                <div class="tx__meta">${tx.date} · ${tx.status === 'approved' ? '已通过' : '审核中'}</div>
            </div>
            <div class="tx__amount">${tx.type === 'out' ? '-' : '+'}${tx.points}</div>
        </div>
    `).join('');
}

function renderActivities() {
    const activities = DataStore.get('activities', []);
    const actContainer = document.querySelector('.act-list');
    if (!actContainer) return;
    
    // 默认emoji映射
    const defaultEmojis = ['🏃', '🎨', '🌱', '📚'];
    
    actContainer.innerHTML = activities.slice(0, 3).map((act, index) => {
        const emoji = act.emoji || defaultEmojis[index] || '📅';
        return `
        <div class="act">
            <div class="act__emoji">${emoji}</div>
            <div class="act__body">
                <div class="act__name">${act.name}</div>
                <div class="act__meta">
                    <span class="act__date">${act.date}</span>
                    <span class="act__pts">+${act.points}</span>
                </div>
            </div>
            <button class="act__join ${act.joined ? 'joined' : ''}" onclick="joinActivity(${act.id}, this)">${act.joined ? '已报名' : '报名'}</button>
        </div>
    `}).join('');
}

function renderBadges() {
    const badges = DataStore.get('badges', []);
    const badgeContainer = document.querySelector('.badge-row');
    if (!badgeContainer) return;
    
    badgeContainer.innerHTML = badges.map(badge => `
        <div class="badge ${badge.earned ? 'badge--earned' : 'badge--locked'}">
            <span class="badge__icon">${badge.icon}</span>
            <span class="badge__name">${badge.name}</span>
        </div>
    `).join('');
}

// ===== 数字滚动动画 =====
function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(el => {
        const target = parseInt(el.dataset.count);
        const prefix = el.dataset.prefix || '';
        const duration = 1200;
        const start = performance.now();

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const current = Math.round(eased * target);
            el.textContent = prefix + current.toLocaleString();
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    });
}

// ===== 弹窗控制 =====
function showModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function showApplyModal() { showModal('applyModal'); }
function closeApplyModal() { closeModal('applyModal'); }
function showActivitiesModal() { 
    renderActivitiesModal();
    showModal('activitiesModal'); 
}
function closeActivitiesModal() { closeModal('activitiesModal'); }
function showAppreciateModal() { showModal('appreciateModal'); }
function closeAppreciateModal() { closeModal('appreciateModal'); }
function showTaskModal() { showModal('taskModal'); }
function closeTaskModal() { closeModal('taskModal'); }
function showExchangeModal() { 
    updateExchangeBalance();
    showModal('exchangeModal'); 
}
function closeExchangeModal() { closeModal('exchangeModal'); }

// ESC 关闭弹窗
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = '';
    }
});

// ===== Tab 切换 =====
function setupEventListeners() {
    document.querySelectorAll('.tabs').forEach(tabGroup => {
        tabGroup.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', () => {
                tabGroup.querySelectorAll('.tab').forEach(t => t.classList.remove('tab--active'));
                tab.classList.add('tab--active');
                
                // 根据tab筛选交易记录
                const filter = tab.textContent === '全部' ? 'all' : 
                               tab.textContent === '收入' ? 'in' : 'out';
                renderTransactions(filter);
            });
        });
    });
}

// ===== 提交申请 =====
async function submitApply() {
    const type = document.querySelector('#applyModal select').value;
    const reason = document.querySelector('#applyModal textarea').value;
    
    if (!reason.trim()) {
        alert('请填写申请理由');
        return;
    }
    
    const btn = document.querySelector('#applyModal .modal__foot .btn--fill');
    btn.textContent = '提交中...';
    btn.disabled = true;

    try {
        // 调用API提交申请
        const result = await API.Application.submit({
            type: type,
            typeTag: getTypeTag(type),
            points: estimatePoints(type),
            reason: reason,
            proofs: [{ icon: '📎', name: '申请材料' }]
        });
        
        // 刷新数据
        await loadDataFromAPI();
        renderTransactions();
        
        btn.textContent = '✓ 已提交';
        setTimeout(() => {
            closeApplyModal();
            btn.textContent = '提交申请';
            btn.disabled = false;
            document.querySelector('#applyModal textarea').value = '';
            showNotification('申请已提交，等待审核', 'success');
        }, 1200);
    } catch (error) {
        btn.textContent = '提交申请';
        btn.disabled = false;
        showNotification('提交失败：' + error.message, 'error');
    }
}

function getTypeTag(type) {
    const tags = {
        '参加公司活动': 'tag-blue',
        '提出合理化建议': 'tag-green',
        '完成培训课程': 'tag-purple',
        '团队协作 / 帮助他人': 'tag-orange',
        '其他文化行为': 'tag-gray'
    };
    return tags[type] || 'tag-blue';
}

function estimatePoints(type) {
    const points = {
        '参加公司活动': 50,
        '提出合理化建议': 30,
        '完成培训课程': 50,
        '团队协作 / 帮助他人': 30,
        '其他文化行为': 20
    };
    return points[type] || 20;
}

// ===== 赞赏提交 =====
async function submitAppreciate() {
    const target = document.getElementById('appreciateTarget').value;
    const reason = document.getElementById('appreciateReason').value;
    const flowerType = document.querySelector('input[name="flowerType"]:checked').value;
    
    if (!target) {
        alert('请选择赞赏对象');
        return;
    }
    if (!reason.trim()) {
        alert('请填写赞赏事由');
        return;
    }
    
    const btn = document.querySelector('#appreciateModal .modal__foot .btn--fill');
    btn.textContent = '发送中...';
    btn.disabled = true;

    try {
        // 调用API发送赞赏
        await API.Appreciate.send(parseInt(target), flowerType, reason);
        
        btn.textContent = '✓ 已送出';
        setTimeout(() => {
            closeAppreciateModal();
            btn.textContent = '送出赞赏';
            btn.disabled = false;
            document.getElementById('appreciateTarget').value = '';
            document.getElementById('appreciateReason').value = '';
            showNotification(`赞赏已发送，等待审核`, 'success');
        }, 1200);
    } catch (error) {
        btn.textContent = '送出赞赏';
        btn.disabled = false;
        showNotification('发送失败：' + error.message, 'error');
    }
}

// ===== 任务提交 =====
async function submitTask() {
    const title = document.getElementById('taskTitle').value;
    const desc = document.getElementById('taskDesc').value;
    const points = parseInt(document.getElementById('taskPoints').value) || 500;
    const deadline = document.getElementById('taskDeadline').value;
    
    if (!title.trim()) {
        alert('请填写任务标题');
        return;
    }
    if (!desc.trim()) {
        alert('请填写任务描述');
        return;
    }
    
    const btn = document.querySelector('#taskModal .modal__foot .btn--fill');
    btn.textContent = '发布中...';
    btn.disabled = true;

    try {
        // 调用API发布任务
        await API.Task.create({
            title: title,
            description: desc,
            rewardPoints: points,
            deadline: deadline
        });
        
        btn.textContent = '✓ 已发布';
        setTimeout(() => {
            closeTaskModal();
            btn.textContent = '发布任务';
            btn.disabled = false;
            document.getElementById('taskTitle').value = '';
            document.getElementById('taskDesc').value = '';
            document.getElementById('taskPoints').value = '';
            document.getElementById('taskDeadline').value = '';
            showNotification('任务发布成功，等待审核', 'success');
        }, 1200);
    } catch (error) {
        btn.textContent = '发布任务';
        btn.disabled = false;
        showNotification('发布失败：' + error.message, 'error');
    }
}

// ===== 积分兑换 =====
function updateExchangeBalance() {
    const user = DataStore.get('currentUser');
    const balanceEl = document.querySelector('.exchange-balance strong');
    if (balanceEl) {
        balanceEl.textContent = user.points.toLocaleString();
    }
}

async function exchangeItem(btn, name, points) {
    const user = DataStore.get('currentUser');
    
    if (points > user.points) {
        alert(`积分不足！需要 ${points} 积分，当前只有 ${user.points} 积分`);
        return;
    }
    
    if (confirm(`确定要兑换「${name}」吗？将消耗 ${points} 积分`)) {
        btn.textContent = '兑换中...';
        btn.disabled = true;
        
        try {
            // 调用API兑换
            await API.Exchange.exchange(0, name, points);
            
            // 刷新数据
            await loadDataFromAPI();
            
            // 刷新显示
            renderHero();
            renderTransactions();
            updateExchangeBalance();
            
            btn.textContent = '✓ 已兑换';
            showNotification(`兑换成功！「${name}」将在3个工作日内发放`, 'success');
        } catch (error) {
            btn.textContent = '兑换';
            btn.disabled = false;
            showNotification('兑换失败：' + error.message, 'error');
        }
    }
}

// ===== 活动报名 =====
async function joinActivity(id, btn) {
    if (typeof id === 'object') {
        // 从弹窗中的按钮调用
        btn = id;
        const actName = btn.closest('.act-card').querySelector('h4').textContent;
        const activities = DataStore.get('activities', []);
        const act = activities.find(a => a.name === actName);
        if (act) id = act.id;
    }
    
    if (btn.textContent === '已报名' || btn.textContent === '报名成功') return;
    
    btn.textContent = '...';
    btn.disabled = true;

    try {
        // 调用API报名
        await API.Activity.join(id);
        
        // 刷新数据
        await loadDataFromAPI();
        
        btn.textContent = '已报名';
        btn.classList.add('joined');
        
        const activities = DataStore.get('activities', []);
        const act = activities.find(a => a.id === id);
        showNotification(`报名成功！请准时参加「${act ? act.name : '活动'}」`, 'success');
        
        // 刷新活动列表
        renderActivities();
    } catch (error) {
        btn.textContent = '报名';
        btn.disabled = false;
        showNotification('报名失败：' + error.message, 'error');
    }
}

function renderActivitiesModal() {
    const activities = DataStore.get('activities', []);
    const grid = document.querySelector('.act-grid');
    if (!grid) return;
    
    // 默认emoji映射
    const defaultEmojis = ['🏃', '🎨', '🌱', '📚'];
    
    grid.innerHTML = activities.map((act, index) => {
        const emoji = act.emoji || defaultEmojis[index] || '📅';
        return `
        <div class="act-card">
            <div class="act-card__visual">${emoji}</div>
            <div class="act-card__info">
                <h4>${act.name}</h4>
                <p>${act.date}${act.time ? ' ' + act.time : ''} · ${act.location}</p>
                <span class="act-card__pts">+${act.points} 积分</span>
                <button class="btn btn--fill btn--sm" onclick="joinActivity(${act.id}, this)" ${act.joined ? 'disabled' : ''}>${act.joined ? '已报名' : '立即报名'}</button>
            </div>
        </div>
    `}).join('');
}

// ===== 上传处理 =====
function handleUpload(el) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
            el.innerHTML = `
                <div style="font-size:14px; color:var(--teal);">✓ ${file.name}</div>
                <span>点击重新选择</span>
            `;
        }
    };
    input.click();
}

// ===== 通知系统 =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-icon">${type === 'success' ? '✓' : 'ℹ'}</span>
        <span class="notification-message">${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10B981' : '#3B82F6'};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 9999;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    
    // 添加动画样式
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { opacity: 0; transform: translateX(100px); }
                to { opacity: 1; transform: translateX(0); }
            }
            @keyframes slideOut {
                from { opacity: 1; transform: translateX(0); }
                to { opacity: 0; transform: translateX(100px); }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}
