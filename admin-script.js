/**
 * 企业文化积分管理后台 - 完整交互脚本
 */

// ===== 数据存储管理（与前台共享）=====
const DataStore = {
    get(key, defaultValue = null) {
        const data = localStorage.getItem(`cp_${key}`);
        return data ? JSON.parse(data) : defaultValue;
    },
    
    set(key, value) {
        localStorage.setItem(`cp_${key}`, JSON.stringify(value));
    },
    
    init() {
        // 初始化默认数据（如果前台已经初始化过，这里不会覆盖）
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
        
        if (!this.get('pendingApplications')) {
            this.set('pendingApplications', [
                { id: 1, name: '张小明', avatar: '张', dept: '技术研发中心 · 前端组', employeeId: 'EMP001', type: '参加活动', typeTag: 'tag-blue', points: 80, time: '2025-05-06 10:30', reason: '参加志愿者活动，帮助社区清理环境，服务时长3小时。', proofs: [{ icon: '🖼️', name: '活动照片1' }, { icon: '🖼️', name: '活动照片2' }] },
                { id: 2, name: '李小红', avatar: '李', dept: '产品运营部 · 用户运营组', employeeId: 'EMP002', type: '提出建议', typeTag: 'tag-green', points: 50, time: '2025-05-06 09:15', reason: '针对APP首页布局提出优化建议，预计可提升用户留存率15%。', proofs: [{ icon: '📊', name: '调研报告' }] },
                { id: 3, name: '王大伟', avatar: '王', dept: '市场销售部 · 大客户组', employeeId: 'EMP003', type: '培训课程', typeTag: 'tag-purple', points: 100, time: '2025-05-05 16:45', reason: '完成公司组织的领导力培训课程，共计16课时。', proofs: [{ icon: '📜', name: '结业证书' }] },
                { id: 4, name: '赵丽华', avatar: '赵', dept: '人力资源部 · 招聘组', employeeId: 'EMP004', type: '团队协作', typeTag: 'tag-orange', points: 60, time: '2025-05-05 14:20', reason: '协助组织公司2025年度年会活动，负责现场签到和礼品发放工作。', proofs: [{ icon: '🖼️', name: '现场照片' }] }
            ]);
        }
        
        if (!this.get('employees')) {
            this.set('employees', [
                { id: 'EMP001', name: '张小明', dept: '技术研发中心 · 前端组', position: '前端工程师', location: '北京', points: 1250, joinDate: '2023-03-15', email: 'zhangxm@company.com' },
                { id: 'EMP002', name: '李小红', dept: '产品运营部 · 用户增长', position: '产品经理', location: '北京', points: 2345, joinDate: '2022-08-20', email: 'lixh@company.com' },
                { id: 'EMP003', name: '王大伟', dept: '市场销售部 · 大客户', position: '销售经理', location: '上海', points: 2180, joinDate: '2021-06-10', email: 'wangdw@company.com' },
                { id: 'EMP004', name: '赵丽华', dept: '人力资源部 · 招聘', position: 'HR专员', location: '北京', points: 1560, joinDate: '2023-01-05', email: 'zhaolh@company.com' },
                { id: 'EMP005', name: '陈小军', dept: '财务部 · 核算', position: '会计', location: '深圳', points: 1820, joinDate: '2022-03-12', email: 'chenxj@company.com' },
                { id: 'EMP006', name: '刘小美', dept: '人力资源部 · 培训', position: '培训专员', location: '北京', points: 1950, joinDate: '2022-11-08', email: 'liuxm@company.com' }
            ]);
        }
        
        if (!this.get('activities')) {
            this.set('activities', [
                { id: 1, name: '春季运动会', date: '2025-05-15', time: '14:00', location: '公司体育馆', points: 100, status: 'upcoming', participants: 45 },
                { id: 2, name: '企业文化创意大赛', date: '2025-05-20', time: '23:59', location: '线上提交', points: 200, status: 'ongoing', participants: 28 },
                { id: 3, name: '环保志愿活动', date: '2025-05-22', time: '09:00', location: '城市公园', points: 80, status: 'upcoming', participants: 32 },
                { id: 4, name: '读书分享会', date: '2025-05-25', time: '15:00', location: '会议室A', points: 50, status: 'upcoming', participants: 15 }
            ]);
        }
        
        if (!this.get('exchanges')) {
            this.set('exchanges', []);
        }
        
        if (!this.get('appreciations')) {
            this.set('appreciations', []);
        }
        
        if (!this.get('tasks')) {
            this.set('tasks', []);
        }
    }
};

// ===== 密码保护 =====
const ADMIN_PASSWORD = '900127';

function checkPassword() {
    const input = document.getElementById('passwordInput');
    const error = document.getElementById('passwordError');
    const password = input.value;
    
    if (password === ADMIN_PASSWORD) {
        sessionStorage.setItem('adminAuth', 'true');
        document.getElementById('passwordScreen').style.display = 'none';
        document.querySelector('.sidebar').classList.remove('hidden');
        document.querySelector('.main-content').classList.remove('hidden');
        initDashboard();
    } else {
        error.classList.add('show');
        input.value = '';
        input.focus();
        setTimeout(() => error.classList.remove('show'), 3000);
    }
}

// 页面加载时检查登录状态
document.addEventListener('DOMContentLoaded', function() {
    DataStore.init();
    
    const isAuth = sessionStorage.getItem('adminAuth') === 'true';
    if (isAuth) {
        document.getElementById('passwordScreen').style.display = 'none';
        document.querySelector('.sidebar').classList.remove('hidden');
        document.querySelector('.main-content').classList.remove('hidden');
        initDashboard();
    }
    
    // 回车提交密码
    const passwordInput = document.getElementById('passwordInput');
    if (passwordInput) {
        passwordInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') checkPassword();
        });
    }
    
    // 键盘快捷键
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(modal => {
                modal.classList.remove('active');
            });
        }
    });
    
    setupNavigation();
    setupFileUpload();
});

// ===== 初始化仪表盘 =====
function initDashboard() {
    renderPendingApplications();
    renderEmployees();
    renderActivities();
    updateStats();
    addAnimations();
}

// ===== 导航切换 =====
function setupNavigation() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
            document.querySelectorAll('.section').forEach(section => section.classList.remove('active'));
            
            this.classList.add('active');
            const sectionId = this.getAttribute('data-section') + '-section';
            const section = document.getElementById(sectionId);
            if (section) {
                section.classList.add('active');
            }
            
            const pageTitle = this.querySelector('.nav-text');
            if (pageTitle) {
                const titleEl = document.querySelector('.page-title');
                if (titleEl) titleEl.textContent = pageTitle.textContent;
            }
        });
    });
}

// ===== 渲染待审核申请 =====
function renderPendingApplications() {
    const tbody = document.querySelector('#pending-section tbody');
    if (!tbody) return;
    
    const applications = DataStore.get('pendingApplications', []);
    
    if (applications.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;padding:40px;color:#94A3B8;">暂无待审核申请</td></tr>';
        return;
    }
    
    tbody.innerHTML = applications.map(app => `
        <tr data-apply-id="${app.id}">
            <td>
                <div class="user-cell">
                    <div class="user-avatar-sm">${app.avatar}</div>
                    <span>${app.name}</span>
                </div>
            </td>
            <td>${app.dept}</td>
            <td><span class="tag ${app.typeTag}">${app.type}</span></td>
            <td class="reason-cell">${app.reason.substring(0, 30)}${app.reason.length > 30 ? '...' : ''}</td>
            <td><span class="points-tag">+${app.points}</span></td>
            <td>${app.time}</td>
            <td><button class="btn-link" onclick="viewApplicationDetail(${app.id})">查看截图</button></td>
            <td>
                <div class="action-btns">
                    <button class="btn-icon-info" onclick="viewApplicationDetail(${app.id})" title="查看详情">👁</button>
                    <button class="btn-icon-success" onclick="approveApply(this)" title="通过">✓</button>
                    <button class="btn-icon-danger" onclick="rejectApply(this)" title="驳回">✗</button>
                </div>
            </td>
        </tr>
    `).join('');
    
    // 更新待审核数量
    const badge = document.querySelector('.nav-item[data-section="pending"] .badge');
    if (badge) badge.textContent = applications.length;
}

// ===== 员工列表分页状态 =====
let employeePagination = {
    currentPage: 1,
    pageSize: 10,
    totalPages: 1
};

// ===== 渲染员工列表（带分页） =====
function renderEmployees(page = 1) {
    const tbody = document.querySelector('#employeeTableBody');
    const paginationContainer = document.querySelector('#employees-section .pagination');
    if (!tbody) return;
    
    const employees = DataStore.get('employees', []);
    
    // 计算分页
    employeePagination.totalPages = Math.max(1, Math.ceil(employees.length / employeePagination.pageSize));
    employeePagination.currentPage = Math.max(1, Math.min(page, employeePagination.totalPages));
    
    const startIndex = (employeePagination.currentPage - 1) * employeePagination.pageSize;
    const endIndex = startIndex + employeePagination.pageSize;
    const pageEmployees = employees.slice(startIndex, endIndex);
    
    // 渲染当前页数据
    tbody.innerHTML = pageEmployees.map(emp => `
        <tr>
            <td>${emp.employeeId}</td>
            <td>
                <div class="user-cell">
                    <div class="user-avatar-sm">${emp.name.charAt(0)}</div>
                    <span>${emp.name}</span>
                </div>
            </td>
            <td>${emp.dept || '-'}</td>
            <td>${emp.position || '-'}</td>
            <td>${emp.location || '-'}</td>
            <td><span class="points-tag">${emp.points.toLocaleString()}</span></td>
            <td>
                <div class="action-btns">
                    <button class="btn-icon-info" onclick="viewEmployeeDetail('${emp.employeeId}')" title="查看">👁</button>
                    <button class="btn-icon-success" onclick="editEmployee('${emp.employeeId}')" title="编辑">✎</button>
                </div>
            </td>
        </tr>
    `).join('');
    
    // 渲染分页控件
    renderPagination(paginationContainer, employeePagination, renderEmployees);
}

// ===== 渲染分页控件 =====
function renderPagination(container, pagination, callback) {
    if (!container) return;
    
    const { currentPage, totalPages, pageSize } = pagination;
    const employees = DataStore.get('employees', []);
    const totalCount = employees.length;
    
    // 更新页码信息
    const pageInfo = container.querySelector('.page-info');
    if (pageInfo) {
        pageInfo.textContent = `共 ${totalCount} 条记录，每页 ${pageSize} 条`;
    }
    
    // 更新分页按钮
    const pageBtns = container.querySelector('.page-btns');
    if (!pageBtns) return;
    
    if (totalPages <= 1) {
        pageBtns.innerHTML = `
            <button class="page-btn" disabled>上一页</button>
            <button class="page-btn active">1</button>
            <button class="page-btn" disabled>下一页</button>
        `;
        return;
    }
    
    let pages = [];
    
    // 上一页
    pages.push(`<button class="page-btn" ${currentPage === 1 ? 'disabled' : `onclick="goToPage(${currentPage - 1})"`}>上一页</button>`);
    
    // 页码
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 1 && i <= currentPage + 1)) {
            pages.push(`<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`);
        } else if (i === currentPage - 2 || i === currentPage + 2) {
            pages.push(`<span class="page-ellipsis">...</span>`);
        }
    }
    
    // 下一页
    pages.push(`<button class="page-btn" ${currentPage === totalPages ? 'disabled' : `onclick="goToPage(${currentPage + 1})"`}>下一页</button>`);
    
    pageBtns.innerHTML = pages.join('');
}

// ===== 跳转到指定页 =====
function goToPage(page) {
    renderEmployees(page);
}

// ===== 渲染活动列表 =====
function renderActivities() {
    const tbody = document.querySelector('#activities-section tbody');
    if (!tbody) return;
    
    const activities = DataStore.get('activities', []);
    
    tbody.innerHTML = activities.map(act => `
        <tr>
            <td>${act.name}</td>
            <td>${act.date} ${act.time}</td>
            <td>${act.location}</td>
            <td><span class="points-tag">+${act.points}</span></td>
            <td>${act.participants}人</td>
            <td><span class="tag ${act.status === 'ongoing' ? 'tag-green' : 'tag-blue'}">${act.status === 'ongoing' ? '进行中' : '即将开始'}</span></td>
            <td>
                <div class="action-btns">
                    <button class="btn-icon-info" onclick="viewActivityDetail(${act.id})" title="查看">👁</button>
                    <button class="btn-icon-success" onclick="editActivity(${act.id})" title="编辑">✎</button>
                </div>
            </td>
        </tr>
    `).join('');
}

// ===== 更新统计数据 =====
function updateStats() {
    const employees = DataStore.get('employees', []);
    const applications = DataStore.get('pendingApplications', []);
    const activities = DataStore.get('activities', []);
    
    const statValues = document.querySelectorAll('.stat-value');
    if (statValues[0]) statValues[0].textContent = employees.length;
    if (statValues[1]) statValues[1].textContent = applications.length;
    if (statValues[2]) statValues[2].textContent = activities.filter(a => a.status === 'upcoming').length;
    
    // 计算总积分
    const totalPoints = employees.reduce((sum, emp) => sum + emp.points, 0);
    if (statValues[3]) statValues[3].textContent = totalPoints.toLocaleString();
}

// ===== 弹窗控制 =====
function showModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add('active');
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove('active');
}

function showImportModal() { showModal('importModal'); }
function closeImportModal() { closeModal('importModal'); resetImportForm(); }
function showActivityModal() { showModal('activityModal'); }
function closeActivityModal() { closeModal('activityModal'); }
function showReviewModal() { showModal('reviewModal'); }
function closeReviewModal() { closeModal('reviewModal'); }
function closeApplicationDetail() { closeModal('applicationDetailModal'); }

// ===== 申请详情 =====
function viewApplicationDetail(id) {
    const applications = DataStore.get('pendingApplications', []);
    const app = applications.find(a => a.id === id);
    if (!app) return;
    
    // 填充详情
    const avatarEl = document.getElementById('appDetailAvatar');
    const nameEl = document.getElementById('appDetailName');
    const deptEl = document.getElementById('appDetailDept');
    const empIdEl = document.getElementById('appDetailEmployeeId');
    const typeEl = document.getElementById('appDetailType');
    const pointsEl = document.getElementById('appDetailPoints');
    const timeEl = document.getElementById('appDetailTime');
    const reasonEl = document.getElementById('appDetailReason');
    const proofsEl = document.getElementById('appDetailProofs');
    
    if (avatarEl) avatarEl.textContent = app.avatar;
    if (nameEl) nameEl.textContent = app.name;
    if (deptEl) deptEl.textContent = app.dept;
    if (empIdEl) empIdEl.textContent = '工号：' + app.employeeId;
    if (typeEl) {
        typeEl.textContent = app.type;
        typeEl.className = 'tag ' + app.typeTag;
    }
    if (pointsEl) pointsEl.textContent = '+' + app.points;
    if (timeEl) timeEl.textContent = app.time;
    if (reasonEl) reasonEl.textContent = app.reason;
    if (proofsEl) {
        proofsEl.innerHTML = app.proofs.map(proof => `
            <div class="proof-image-item" onclick="viewProofImage('${proof.name}')">
                <div class="proof-img-placeholder">
                    <span>${proof.icon}</span>
                    <p>${proof.name}</p>
                </div>
            </div>
        `).join('');
    }
    
    // 清空审核备注
    const reviewReason = document.getElementById('appReviewReason');
    if (reviewReason) reviewReason.value = '';
    
    // 保存当前申请ID
    window.currentApplicationId = id;
    
    showModal('applicationDetailModal');
}

function viewProofImage(name) {
    showNotification('查看大图：' + name, 'info');
}

// ===== 审批操作 =====
function approveFromDetail() {
    if (!window.currentApplicationId) return;
    approveApplication(window.currentApplicationId);
    closeApplicationDetail();
}

function rejectFromDetail() {
    if (!window.currentApplicationId) return;
    
    const reason = document.getElementById('appReviewReason').value;
    if (!reason.trim()) {
        showNotification('请填写拒绝理由', 'info');
        document.getElementById('appReviewReason').focus();
        return;
    }
    
    rejectApplication(window.currentApplicationId, reason);
    closeApplicationDetail();
}

function approveApply(btn) {
    const row = btn.closest('tr');
    const id = parseInt(row.dataset.applyId);
    approveApplication(id);
}

function rejectApply(btn) {
    const row = btn.closest('tr');
    const id = parseInt(row.dataset.applyId);
    rejectApplication(id);
}

function approveApplication(id) {
    let applications = DataStore.get('pendingApplications', []);
    const app = applications.find(a => a.id === id);
    if (!app) return;
    
    // 给用户加分
    const employees = DataStore.get('employees', []);
    const employee = employees.find(e => e.employeeId === app.employeeId);
    if (employee) {
        employee.points += app.points;
        DataStore.set('employees', employees);
    }
    
    // 添加到前台交易记录
    const transactions = DataStore.get('transactions', []);
    transactions.unshift({
        id: Date.now(),
        title: app.type,
        date: new Date().toISOString().split('T')[0],
        status: 'approved',
        points: app.points,
        type: 'in',
        icon: '✓'
    });
    DataStore.set('transactions', transactions);
    
    // 从待审核列表移除
    applications = applications.filter(a => a.id !== id);
    DataStore.set('pendingApplications', applications);
    
    // 刷新显示
    renderPendingApplications();
    updateStats();
    showNotification(`已通过 ${app.name} 的申请，+${app.points} 积分`, 'success');
}

function rejectApplication(id, reason = '') {
    let applications = DataStore.get('pendingApplications', []);
    const app = applications.find(a => a.id === id);
    if (!app) return;
    
    // 从待审核列表移除
    applications = applications.filter(a => a.id !== id);
    DataStore.set('pendingApplications', applications);
    
    // 刷新显示
    renderPendingApplications();
    updateStats();
    showNotification(`已拒绝 ${app.name} 的申请${reason ? '：' + reason : ''}`, 'info');
}

// ===== 导入功能 =====
// 存储导入的数据
let importData = [];

function handleImportFile(input) {
    const file = input.files[0];
    if (!file) return;

    const validTypes = ['.xlsx', '.xls', '.csv'];
    const fileExt = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();
    if (!validTypes.includes(fileExt)) {
        showNotification('请上传Excel文件（.xlsx, .xls）或CSV文件', 'info');
        return;
    }

    const uploadArea = document.getElementById('importUploadArea');
    if (uploadArea) {
        uploadArea.innerHTML = `
            <div class="upload-icon">📄</div>
            <p>${file.name}</p>
            <span class="upload-hint">点击更换文件</span>
        `;
        uploadArea.style.borderColor = '#10B981';
        uploadArea.style.background = '#F0FDF4';
    }

    // 读取文件内容
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const content = e.target.result;
            parseImportFile(content, fileExt, file);
        } catch (err) {
            showNotification('文件解析失败：' + err.message, 'error');
        }
    };
    
    if (fileExt === '.csv') {
        reader.readAsText(file);
    } else {
        // Excel文件使用SheetJS解析
        reader.readAsArrayBuffer(file);
    }
}

// 解析导入文件（CSV或Excel）
function parseImportFile(content, fileExt, file) {
    if (fileExt === '.csv') {
        // 解析CSV
        const lines = content.split('\n').filter(line => line.trim());
        const headers = lines[0].split(',').map(h => h.trim());
        
        importData = [];
        for (let i = 1; i < lines.length; i++) {
            const values = lines[i].split(',').map(v => v.trim());
            const row = {};
            headers.forEach((header, index) => {
                row[header] = values[index] || '';
            });
            if (row.name && row.employee_id) {
                importData.push(row);
            }
        }
        
        showImportPreviewReal();
    } else {
        // 使用SheetJS解析Excel
        try {
            const data = new Uint8Array(content);
            const workbook = XLSX.read(data, { type: 'array' });
            
            // 读取第一个工作表
            const firstSheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[firstSheetName];
            
            // 转换为JSON
            const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
            
            if (jsonData.length < 2) {
                showNotification('Excel文件为空或格式不正确', 'error');
                return;
            }
            
            // 解析表头和数据
            const headers = jsonData[0].map(h => String(h).trim());
            importData = [];
            
            for (let i = 1; i < jsonData.length; i++) {
                const row = {};
                const values = jsonData[i];
                
                headers.forEach((header, index) => {
                    row[header] = values[index] !== undefined ? String(values[index]).trim() : '';
                });
                
                // 支持多种字段名映射
                const name = row.name || row.姓名 || row['员工姓名'] || '';
                const employeeId = row.employee_id || row.工号 || row['员工编号'] || row.id || '';
                const dept = row.dept || row.department || row.部门 || '';
                const position = row.position || row.职位 || row.job || '';
                const location = row.location || row.工作地 || row.城市 || '';
                
                if (name && employeeId) {
                    importData.push({
                        name,
                        employee_id: employeeId,
                        dept,
                        position,
                        location
                    });
                }
            }
            
            if (importData.length === 0) {
                showNotification('未找到有效的员工数据，请检查Excel格式', 'error');
                return;
            }
            
            showImportPreviewReal();
            showNotification(`成功解析 ${importData.length} 条员工数据`, 'success');
            
        } catch (err) {
            console.error('Excel解析错误:', err);
            showNotification('Excel解析失败：' + err.message, 'error');
        }
    }
}

// 真实数据预览
function showImportPreviewReal() {
    const preview = document.getElementById('importPreview');
    const confirmBtn = document.getElementById('confirmImportBtn');
    const previewList = document.getElementById('previewList');
    if (!preview || !confirmBtn) return;

    // 获取现有员工进行对比
    const existingUsers = DataStore.get('employees', []);
    const existingIds = existingUsers.map(u => u.employeeId);
    
    // 分析数据
    const total = importData.length;
    const newCount = importData.filter(d => !existingIds.includes(d.employee_id)).length;
    const updateCount = importData.filter(d => existingIds.includes(d.employee_id)).length;

    // 更新统计数字
    const totalEl = document.getElementById('previewTotal');
    const newEl = document.getElementById('previewNew');
    const updateEl = document.getElementById('previewDelete');
    
    if (totalEl) totalEl.textContent = total;
    if (newEl) newEl.textContent = newCount;
    if (updateEl) updateEl.textContent = updateCount;

    // 显示预览列表
    if (previewList) {
        previewList.innerHTML = importData.slice(0, 5).map(item => `
            <div class="preview-item">
                <span class="preview-name">${item.name}</span>
                <span class="preview-id">${item.employee_id}</span>
                <span class="preview-dept">${item.dept || '-'}</span>
                <span class="preview-status ${existingIds.includes(item.employee_id) ? 'update' : 'new'}">
                    ${existingIds.includes(item.employee_id) ? '更新' : '新增'}
                </span>
            </div>
        `).join('');
    }

    preview.style.display = 'block';
    confirmBtn.disabled = false;
}

// 演示数据预览（无后端时使用）
function showImportPreviewDemo() {
    // 模拟数据
    importData = [
        { name: '张三', employee_id: 'EMP1001', dept: '技术部', position: '工程师', location: '北京' },
        { name: '李四', employee_id: 'EMP1002', dept: '产品部', position: '产品经理', location: '上海' },
        { name: '王五', employee_id: 'EMP1003', dept: '销售部', position: '销售经理', location: '广州' }
    ];
    
    showImportPreviewReal();
    showNotification('当前为演示模式，实际使用请部署后端API', 'info');
}

// 确认导入
function confirmImport() {
    if (!importData || importData.length === 0) {
        showNotification('没有数据可导入', 'error');
        return;
    }

    const btn = document.getElementById('confirmImportBtn');
    btn.textContent = '导入中...';
    btn.disabled = true;

    // 模拟导入过程
    setTimeout(() => {
        // 获取现有员工
        const employees = DataStore.get('employees', []);
        const existingIds = employees.map(u => u.employeeId);
        
        let added = 0;
        let updated = 0;
        
        importData.forEach(item => {
            const existingIndex = employees.findIndex(e => e.employeeId === item.employee_id);
            
            if (existingIndex >= 0) {
                // 更新现有员工
                employees[existingIndex] = {
                    ...employees[existingIndex],
                    name: item.name,
                    dept: item.dept || employees[existingIndex].dept,
                    position: item.position || employees[existingIndex].position,
                    location: item.location || employees[existingIndex].location
                };
                updated++;
            } else {
                // 新增员工
                employees.push({
                    id: Date.now() + Math.random(),
                    employeeId: item.employee_id,
                    name: item.name,
                    avatar: item.name.charAt(0),
                    dept: item.dept || '未分配',
                    position: item.position || '',
                    location: item.location || '',
                    points: 0,
                    status: 'active'
                });
                added++;
            }
        });
        
        // 保存数据
        DataStore.set('employees', employees);
        
        // 刷新员工列表
        renderEmployees();
        
        closeImportModal();
        resetImportForm();
        
        showNotification(`导入成功！新增 ${added} 人，更新 ${updated} 人`, 'success');
        
        btn.textContent = '开始导入';
        btn.disabled = false;
        importData = [];
    }, 1500);
}

function resetImportForm() {
    const uploadArea = document.getElementById('importUploadArea');
    if (uploadArea) {
        uploadArea.innerHTML = `
            <div class="upload-icon">📁</div>
            <p>点击或拖拽上传Excel文件</p>
            <span class="upload-hint">支持 .xlsx, .xls 格式，最多1000人</span>
        `;
        uploadArea.style.borderColor = '';
        uploadArea.style.background = '';
    }

    const preview = document.getElementById('importPreview');
    if (preview) preview.style.display = 'none';
    
    const confirmBtn = document.getElementById('confirmImportBtn');
    if (confirmBtn) confirmBtn.disabled = true;
    
    const input = document.getElementById('importFileInput');
    if (input) input.value = '';
}

// ===== 活动管理 =====
function saveActivity() {
    // 获取表单数据
    const name = document.getElementById('activityName')?.value;
    const selectedEmoji = document.querySelector('.emoji-option.selected')?.dataset.emoji || '📅';
    
    if (!name) {
        showNotification('请输入活动名称', 'error');
        return;
    }
    
    // 添加新活动
    const activities = DataStore.get('activities', []);
    activities.push({
        id: Date.now(),
        name: name,
        emoji: selectedEmoji,
        date: '2025-06-01',
        time: '14:00',
        location: '公司会议室',
        points: 100,
        status: 'upcoming',
        participants: 0
    });
    DataStore.set('activities', activities);
    
    // 重置表单
    document.getElementById('activityName').value = '';
    document.querySelectorAll('.emoji-option').forEach((el, i) => {
        el.classList.toggle('selected', i === 0);
    });
    
    closeActivityModal();
    renderActivities();
    showNotification('活动创建成功！', 'success');
}

// ===== 图标选择器事件 =====
document.addEventListener('DOMContentLoaded', () => {
    const emojiSelector = document.getElementById('emojiSelector');
    if (emojiSelector) {
        emojiSelector.addEventListener('click', (e) => {
            if (e.target.classList.contains('emoji-option')) {
                // 移除其他选中状态
                emojiSelector.querySelectorAll('.emoji-option').forEach(el => {
                    el.classList.remove('selected');
                });
                // 添加选中状态
                e.target.classList.add('selected');
            }
        });
    }
});

// ===== 员工详情 =====
function viewEmployeeDetail(employeeId) {
    const employees = DataStore.get('employees', []);
    const emp = employees.find(e => e.employeeId === employeeId);
    if (!emp) return;
    
    showNotification(`查看员工：${emp.name} (${emp.employeeId})`, 'info');
}

function editEmployee(employeeId) {
    showNotification('编辑员工：' + employeeId, 'info');
}

function viewActivityDetail(id) {
    showNotification('查看活动详情：' + id, 'info');
}

function editActivity(id) {
    showNotification('编辑活动：' + id, 'info');
}

// ===== 通知系统 =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.innerHTML = `
        <span style="margin-right:8px;">${type === 'success' ? '✓' : 'ℹ'}</span>
        <span>${message}</span>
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
        z-index: 9999;
        animation: slideIn 0.3s ease;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== 动画 =====
function addAnimations() {
    const style = document.createElement('style');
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

// ===== 文件上传设置 =====
function setupFileUpload() {
    document.querySelectorAll('.upload-area').forEach(area => {
        area.addEventListener('click', function() {
            if (this.closest('#importModal')) {
                const input = document.getElementById('importFileInput');
                if (input) input.click();
                return;
            }
            
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.onchange = function(e) {
                const file = e.target.files[0];
                if (file) {
                    area.innerHTML = `
                        <div class="upload-icon">📄</div>
                        <p>${file.name}</p>
                        <span class="upload-hint">点击更换文件</span>
                    `;
                    area.style.borderColor = '#10B981';
                    area.style.background = '#F0FDF4';
                }
            };
            input.click();
        });
        
        area.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.style.borderColor = '#3B82F6';
            this.style.background = '#DBEAFE';
        });
        
        area.addEventListener('dragleave', function(e) {
            e.preventDefault();
            this.style.borderColor = '';
            this.style.background = '';
        });
        
        area.addEventListener('drop', function(e) {
            e.preventDefault();
            const file = e.dataTransfer.files[0];
            if (!file) return;
            
            if (area.closest('#importModal')) {
                const input = document.getElementById('importFileInput');
                if (input) {
                    const dataTransfer = new DataTransfer();
                    dataTransfer.items.add(file);
                    input.files = dataTransfer.files;
                    handleImportFile(input);
                }
                return;
            }
            
            area.innerHTML = `
                <div class="upload-icon">📄</div>
                <p>${file.name}</p>
                <span class="upload-hint">点击更换文件</span>
            `;
            area.style.borderColor = '#10B981';
            area.style.background = '#F0FDF4';
        });
    });
}
