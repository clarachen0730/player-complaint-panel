// 模拟数据
const mockData = {
    "123456": {
        playerId: "123456",
        email: "player123@example.com",
        game: "游戏A",
        recharge: "¥5,000",
        tags: ["高频投诉", "风险玩家"],
        totalComplaints: 15,
        lastComplaint: "2026-02-26 14:30:00",
        emotionLevel: "高",
        riskWarning: "⚠️ 高频情绪激动玩家",
        complaints: [
            {
                id: "987654",
                time: "2026-02-26 14:30:00",
                description: "游戏内道具丢失",
                emotion: "high",
                status: "pending",
                details: "玩家反映在完成任务后未收到应得的稀有道具，多次尝试联系客服但未得到满意答复。"
            },
            {
                id: "987653",
                time: "2026-02-20 09:15:00",
                description: "账号被误封",
                emotion: "high",
                status: "resolved",
                details: "玩家账号被系统误封，导致无法正常登录游戏，影响了游戏体验。"
            },
            {
                id: "987652",
                time: "2026-02-15 16:45:00",
                description: "充值未到账",
                emotion: "medium",
                status: "resolved",
                details: "玩家充值后游戏内货币未到账，经过核实后已手动补发。"
            },
            {
                id: "987651",
                time: "2026-02-10 11:20:00",
                description: "游戏卡顿",
                emotion: "low",
                status: "resolved",
                details: "玩家反映游戏在特定场景下出现卡顿现象，技术团队已优化相关代码。"
            },
            {
                id: "987650",
                time: "2026-02-05 19:50:00",
                description: "活动奖励发放错误",
                emotion: "medium",
                status: "resolved",
                details: "玩家参加活动后获得的奖励与公告不符，已补发正确奖励。"
            }
        ]
    },
    "654321": {
        playerId: "654321",
        email: "player654@example.com",
        game: "游戏B",
        recharge: "¥1,200",
        tags: [],
        totalComplaints: 2,
        lastComplaint: "2026-01-15 10:00:00",
        emotionLevel: "低",
        riskWarning: "无风险提示",
        complaints: [
            {
                id: "123456",
                time: "2026-01-15 10:00:00",
                description: "游戏bug反馈",
                emotion: "low",
                status: "resolved",
                details: "玩家发现游戏中存在一个小bug，技术团队已修复。"
            },
            {
                id: "123455",
                time: "2025-12-20 14:20:00",
                description: "建议增加新功能",
                emotion: "low",
                status: "resolved",
                details: "玩家建议增加游戏内社交功能，已纳入开发计划。"
            }
        ]
    }
};

// 解析URL参数
function getUrlParams() {
    const params = {};
    const searchParams = new URLSearchParams(window.location.search);
    for (const [key, value] of searchParams.entries()) {
        params[key] = value;
    }
    return params;
}

// 加载玩家数据
function loadPlayerData(playerId) {
    // 模拟API调用延迟
    setTimeout(() => {
        const playerData = mockData[playerId] || mockData["123456"]; // 默认使用123456的数据
        currentPlayerData = playerData;
        updateUI(playerData);
        // 应用默认30天时间筛选
        applyTimeFilter(30);
    }, 500);
}

// 更新UI
function updateUI(playerData) {
    // 更新玩家基础信息
    document.getElementById('playerId').textContent = playerData.playerId;
    document.getElementById('email').textContent = playerData.email || "--";
    document.getElementById('game').textContent = playerData.game || "--";
    document.getElementById('recharge').textContent = playerData.recharge || "--";
    
    // 更新玩家标签
    const tagsElement = document.getElementById('tags');
    if (playerData.tags && playerData.tags.length > 0) {
        tagsElement.innerHTML = playerData.tags.map(tag => `<span class="tag">${tag}</span>`).join(' ');
    } else {
        tagsElement.textContent = "无";
    }
    
    // 更新快速总览
    document.getElementById('totalComplaints').textContent = playerData.totalComplaints;
    document.getElementById('filteredComplaints').textContent = playerData.complaints ? playerData.complaints.length : 0;
    document.getElementById('lastComplaint').textContent = playerData.lastComplaint || "--";
    document.getElementById('emotionLevel').textContent = playerData.emotionLevel || "--";
    document.getElementById('riskWarning').textContent = playerData.riskWarning || "--";
    
    // 更新时间轴
    updateTimeline(playerData.complaints || []);
}

// 更新时间轴
function updateTimeline(complaints) {
    const timelineContent = document.getElementById('timelineContent');
    timelineContent.innerHTML = '';
    
    if (complaints.length === 0) {
        timelineContent.innerHTML = '<div class="no-data">暂无客诉记录</div>';
        return;
    }
    
    complaints.forEach(complaint => {
        const timelineItem = document.createElement('div');
        timelineItem.className = `timeline-item ${complaint.status === 'pending' ? 'pending' : ''}`;
        
        timelineItem.innerHTML = `
            <h3>${complaint.description}</h3>
            <div class="time">${complaint.time}</div>
            <div class="meta">
                <span class="emotion ${complaint.emotion}">
                    ${complaint.emotion === 'low' ? '低' : complaint.emotion === 'medium' ? '中' : '高'}情绪
                </span>
                <span class="status ${complaint.status === 'pending' ? 'pending' : ''}">
                    ${complaint.status === 'pending' ? '处理中' : '已结'}
                </span>
            </div>
            <div class="details">${complaint.details}</div>
            <button class="toggle-details">${complaint.details ? '展开详情' : ''}</button>
        `;
        
        timelineContent.appendChild(timelineItem);
    });
    
    // 添加详情切换功能
    addToggleEventListeners();
}

// 添加详情切换事件监听器
function addToggleEventListeners() {
    const toggleButtons = document.querySelectorAll('.toggle-details');
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const details = this.previousElementSibling;
            if (details.style.display === 'block') {
                details.style.display = 'none';
                this.textContent = '展开详情';
            } else {
                details.style.display = 'block';
                this.textContent = '收起详情';
            }
        });
    });
}

// 全局变量
let currentPlayerData = null;
let filteredComplaints = [];

// 处理时间范围筛选
function applyTimeFilter(days) {
    if (!currentPlayerData) return;
    
    // 标记当前选中的时间选项
    document.querySelectorAll('.time-option').forEach(button => {
        button.classList.remove('active');
    });
    document.querySelector(`.time-option[data-days="${days}"]`).classList.add('active');
    
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    
    // 筛选客诉记录
    filteredComplaints = currentPlayerData.complaints.filter(complaint => {
        const complaintDate = new Date(complaint.time);
        return complaintDate >= startDate && complaintDate <= endDate;
    });
    
    // 更新时间轴
    updateTimeline(filteredComplaints);
    
    // 更新筛选后的客诉次数
    document.getElementById('filteredComplaints').textContent = filteredComplaints.length;
}

// 处理数据上传
function uploadData() {
    const dataInput = document.getElementById('dataInput').value;
    try {
        const uploadedData = JSON.parse(dataInput);
        // 验证数据格式
        if (uploadedData.complaints && Array.isArray(uploadedData.complaints)) {
            // 更新当前玩家数据
            currentPlayerData = uploadedData;
            updateUI(uploadedData);
            // 重新应用筛选
            applyDateFilter();
            alert('数据上传成功！');
        } else {
            alert('数据格式错误，请检查JSON格式！');
        }
    } catch (error) {
        alert('JSON解析错误：' + error.message);
    }
}

// 处理文件加载
function loadFile() {
    const fileInput = document.getElementById('fileInput');
    if (fileInput.files.length === 0) {
        alert('请选择一个JSON文件！');
        return;
    }
    
    const file = fileInput.files[0];
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const uploadedData = JSON.parse(e.target.result);
            // 验证数据格式
            if (uploadedData.complaints && Array.isArray(uploadedData.complaints)) {
                // 更新当前玩家数据
                currentPlayerData = uploadedData;
                updateUI(uploadedData);
                // 重新应用筛选
                applyDateFilter();
                alert('文件加载成功！');
            } else {
                alert('数据格式错误，请检查JSON格式！');
            }
        } catch (error) {
            alert('JSON解析错误：' + error.message);
        }
    };
    
    reader.readAsText(file);
}

// 初始化事件监听器
function initEventListeners() {
    // 时间选项按钮
    document.querySelectorAll('.time-option').forEach(button => {
        button.addEventListener('click', function() {
            const days = parseInt(this.dataset.days);
            applyTimeFilter(days);
        });
    });
    
    // 默认选中30天选项
    document.querySelector('.time-option[data-days="30"]').classList.add('active');
    
    // 数据上传按钮
    document.getElementById('uploadData').addEventListener('click', uploadData);
    
    // 文件加载按钮
    document.getElementById('loadFile').addEventListener('click', loadFile);
}

// 初始化
function init() {
    const params = getUrlParams();
    const playerId = params.playerId || "123456"; // 默认使用123456
    
    // 初始化事件监听器
    initEventListeners();
    
    // 加载玩家数据
    loadPlayerData(playerId);
}

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', init);