// 全局变量
let currentZone = null;
let currentViewMode = '3d';
let selectedSlot = null;

// 初始化应用
function initApp() {
    initZoneSelector();
    initViewModeSelector();
    initDetailPanel();
    
    // 默认选择第一个库区
    if (warehouseData.zones.length > 0) {
        selectZone(warehouseData.zones[0].id);
    }
}

// 初始化库区选择器
function initZoneSelector() {
    const zoneSelect = document.getElementById('zoneSelect');
    
    warehouseData.zones.forEach(zone => {
        const option = document.createElement('option');
        option.value = zone.id;
        option.textContent = zone.name;
        zoneSelect.appendChild(option);
    });
    
    zoneSelect.addEventListener('change', (e) => {
        selectZone(e.target.value);
    });
}

// 初始化视图模式选择器
function initViewModeSelector() {
    const viewModeSelect = document.getElementById('viewMode');
    
    viewModeSelect.addEventListener('change', (e) => {
        currentViewMode = e.target.value;
        renderWarehouse();
    });
}

// 初始化详情面板
function initDetailPanel() {
    const closeDetail = document.getElementById('closeDetail');
    const detailPanel = document.getElementById('detailPanel');
    
    closeDetail.addEventListener('click', () => {
        detailPanel.classList.add('hidden');
        selectedSlot = null;
        clearSlotSelection();
    });
}

// 选择库区
function selectZone(zoneId) {
    currentZone = warehouseData.zones.find(zone => zone.id === zoneId);
    
    // 更新选择器
    const zoneSelect = document.getElementById('zoneSelect');
    zoneSelect.value = zoneId;
    
    // 渲染仓库
    renderWarehouse();
    
    // 更新统计和风险
    updateStats();
    updateRisks();
}

// 渲染仓库
function renderWarehouse() {
    const container = document.getElementById('warehouse-container');
    
    if (!currentZone || currentZone.racks.length === 0) {
        container.innerHTML = '<div class="empty-message">当前库区没有货架数据</div>';
        return;
    }
    
    let html = '';
    
    if (currentViewMode === '3d') {
        html += '<div class="warehouse-3d"><div class="aisle">';
        
        currentZone.racks.forEach(rack => {
            html += renderRack3D(rack);
        });
        
        html += '</div></div>';
    } else {
        html += '<div class="warehouse-2d">';
        
        currentZone.racks.forEach(rack => {
            html += renderRack2D(rack);
        });
        
        html += '</div>';
    }
    
    container.innerHTML = html;
    
    // 添加点击事件
    addSlotClickEvents();
}

// 渲染3D货架
function renderRack3D(rack) {
    let html = '<div class="rack">';
    
    // 从顶层到底层渲染（视觉上更合理）
    for (let i = rack.levels.length - 1; i >= 0; i--) {
        const level = rack.levels[i];
        html += renderLevel3D(level);
    }
    
    html += '</div>';
    return html;
}

// 渲染3D层
function renderLevel3D(level) {
    let html = '<div class="rack-level">';
    
    level.slots.forEach(slot => {
        html += renderSlot3D(slot);
    });
    
    html += '</div>';
    return html;
}

// 渲染3D库位
function renderSlot3D(slot) {
    const usagePercent = slot.capacity > 0 ? (slot.used / slot.capacity) * 100 : 0;
    const productTypeClass = slot.productType ? productTypeColors[slot.productType]?.class || '' : '';
    const frozenClass = slot.isFrozen ? 'frozen' : '';
    const selectedClass = selectedSlot && selectedSlot.id === slot.id ? 'selected' : '';
    
    let html = `<div class="slot ${productTypeClass} ${frozenClass} ${selectedClass}" data-slot-id="${slot.id}">`;
    
    // 前面板
    html += `<div class="slot-front">`;
    html += `<div class="slot-label">${slot.id}</div>`;
    html += `<div class="slot-usage">${slot.used}/${slot.capacity}m³</div>`;
    html += `</div>`;
    
    // 填充指示器
    html += `<div class="slot-fill" style="height: ${usagePercent}%"></div>`;
    
    // 顶面和右面（3D效果）
    html += `<div class="slot-top"></div>`;
    html += `<div class="slot-right"></div>`;
    
    html += '</div>';
    return html;
}

// 渲染2D货架
function renderRack2D(rack) {
    let html = `<div class="rack rack-2d"><h3>${rack.name}</h3>`;
    
    rack.levels.forEach(level => {
        html += `<div class="rack-level">`;
        level.slots.forEach(slot => {
            html += renderSlot2D(slot);
        });
        html += `</div>`;
    });
    
    html += '</div>';
    return html;
}

// 渲染2D库位
function renderSlot2D(slot) {
    const usagePercent = slot.capacity > 0 ? (slot.used / slot.capacity) * 100 : 0;
    const productTypeClass = slot.productType ? productTypeColors[slot.productType]?.class || '' : '';
    const frozenClass = slot.isFrozen ? 'frozen' : '';
    const selectedClass = selectedSlot && selectedSlot.id === slot.id ? 'selected' : '';
    
    let html = `<div class="slot slot-2d ${productTypeClass} ${frozenClass} ${selectedClass}" data-slot-id="${slot.id}">`;
    
    // 前面板
    html += `<div class="slot-front">`;
    html += `<div class="slot-label">${slot.id}</div>`;
    html += `<div class="slot-usage">${slot.used}/${slot.capacity}m³</div>`;
    html += `</div>`;
    
    // 填充指示器
    html += `<div class="slot-fill" style="height: ${usagePercent}%"></div>`;
    
    html += '</div>';
    return html;
}

// 添加库位点击事件
function addSlotClickEvents() {
    const slots = document.querySelectorAll('.slot');
    
    slots.forEach(slot => {
        slot.addEventListener('click', (e) => {
            const slotId = e.currentTarget.dataset.slotId;
            showSlotDetail(slotId);
        });
    });
}

// 显示库位详情
function showSlotDetail(slotId) {
    // 查找库位
    const slot = findSlotById(slotId);
    
    if (!slot) return;
    
    selectedSlot = slot;
    
    // 更新UI选中状态
    clearSlotSelection();
    const slotElement = document.querySelector(`[data-slot-id="${slotId}"]`);
    if (slotElement) {
        slotElement.classList.add('selected');
    }
    
    // 显示详情面板
    const detailPanel = document.getElementById('detailPanel');
    const detailContent = document.getElementById('detailContent');
    
    const usagePercent = slot.capacity > 0 ? (slot.used / slot.capacity) * 100 : 0;
    const statusClass = slot.isFrozen ? 'status-frozen' : (usagePercent > 90 ? 'status-warning' : 'status-normal');
    const statusText = slot.isFrozen ? '已冻结' : (usagePercent > 90 ? '高占用' : '正常');
    
    let html = '';
    
    html += `<div class="detail-item">
        <h4>库位编号</h4>
        <p>${slot.id}</p>
    </div>`;
    
    html += `<div class="detail-item">
        <h4>库区</h4>
        <p>${currentZone.name}</p>
    </div>`;
    
    html += `<div class="detail-item">
        <h4>状态</h4>
        <span class="status ${statusClass}">${statusText}</span>
    </div>`;
    
    html += `<div class="detail-item">
        <h4>容量</h4>
        <p>${slot.capacity} 立方米</p>
    </div>`;
    
    html += `<div class="detail-item">
        <h4>已占用</h4>
        <p>${slot.used} 立方米</p>
    </div>`;
    
    html += `<div class="detail-item">
        <h4>占用率</h4>
        <div class="usage-bar">
            <div class="usage-fill" style="width: ${usagePercent}%; background: ${getUsageColor(usagePercent)}"></div>
        </div>
        <div class="usage-text">${usagePercent.toFixed(1)}%</div>
    </div>`;
    
    html += `<div class="detail-item">
        <h4>货品类型</h4>
        <p>${slot.productType || '空库位'}</p>
    </div>`;
    
    html += `<div class="detail-item">
        <h4>是否冻结</h4>
        <p>${slot.isFrozen ? '是' : '否'}</p>
    </div>`;
    
    html += `<div class="detail-item">
        <h4>出入库标记</h4>
        <p>${slot.hasInOutMark ? '有' : '无'}</p>
    </div>`;
    
    detailContent.innerHTML = html;
    detailPanel.classList.remove('hidden');
}

// 清除选中状态
function clearSlotSelection() {
    const slots = document.querySelectorAll('.slot');
    slots.forEach(slot => {
        slot.classList.remove('selected');
    });
}

// 查找库位
function findSlotById(slotId) {
    for (const zone of warehouseData.zones) {
        for (const rack of zone.racks) {
            for (const level of rack.levels) {
                const slot = level.slots.find(s => s.id === slotId);
                if (slot) {
                    return slot;
                }
            }
        }
    }
    return null;
}

// 获取占用率颜色
function getUsageColor(percent) {
    if (percent >= 90) return '#e53e3e';
    if (percent >= 70) return '#ed8936';
    return '#48bb78';
}

// 更新统计信息
function updateStats() {
    let totalCapacity = 0;
    let totalUsed = 0;
    let frozenCount = 0;
    const productTypeCount = {};
    
    // 统计当前库区
    if (currentZone) {
        currentZone.racks.forEach(rack => {
            rack.levels.forEach(level => {
                level.slots.forEach(slot => {
                    totalCapacity += slot.capacity;
                    totalUsed += slot.used;
                    
                    if (slot.isFrozen) {
                        frozenCount++;
                    }
                    
                    if (slot.productType) {
                        if (!productTypeCount[slot.productType]) {
                            productTypeCount[slot.productType] = 0;
                        }
                        productTypeCount[slot.productType] += slot.used;
                    }
                });
            });
        });
    }
    
    const utilizationRate = totalCapacity > 0 ? (totalUsed / totalCapacity) * 100 : 0;
    
    // 更新UI
    document.getElementById('totalCapacity').textContent = totalCapacity;
    document.getElementById('totalUsed').textContent = totalUsed;
    document.getElementById('utilizationRate').textContent = utilizationRate.toFixed(1) + '%';
    document.getElementById('frozenCount').textContent = frozenCount;
    
    // 更新货品类型分布
    updateProductTypeDistribution(productTypeCount);
}

// 更新货品类型分布
function updateProductTypeDistribution(productTypeCount) {
    const container = document.getElementById('productTypeDistribution');
    let html = '';
    
    for (const [type, volume] of Object.entries(productTypeCount)) {
        const color = productTypeColors[type];
        const colorStyle = color ? `background-color: ${color.primary}` : '';
        
        html += `<div class="product-type-item">
            <div class="type-color" style="${colorStyle}"></div>
            <span>${type}: ${volume}m³</span>
        </div>`;
    }
    
    if (html === '') {
        html = '<div class="product-type-item">暂无货品数据</div>';
    }
    
    container.innerHTML = html;
}

const RISK_CONFIG = {
    zoneHighUtilizationThreshold: 90,
    zoneHighUtilizationOperator: '>',
    slotHighUtilizationThreshold: 95,
    slotHighUtilizationOperator: '>',
    knownProductTypes: ['干货', '普通', '冷链', '危险品']
};

function calculateZoneStats(zone) {
    let totalCapacity = 0;
    let totalUsed = 0;
    let frozenCount = 0;
    const productTypeVolumes = {};
    
    const risks = {
        overCapacitySlots: [],
        unknownTypeSlots: [],
        frozenWithGoodsSlots: [],
        frozenWithInOutSlots: [],
        misalignedTypeSlots: [],
        highUtilizationSlots: [],
        zoneHighUtilization: false
    };
    
    if (!zone || !zone.racks) {
        return {
            totalCapacity: 0,
            totalUsed: 0,
            utilizationRate: 0,
            frozenCount: 0,
            productTypeVolumes: {},
            risks
        };
    }
    
    const allowedTypes = zone.allowedProductTypes || [];
    
    zone.racks.forEach(rack => {
        if (!rack.levels) return;
        rack.levels.forEach(level => {
            if (!level.slots) return;
            level.slots.forEach(slot => {
                totalCapacity += slot.capacity;
                totalUsed += slot.used;
                
                if (slot.isFrozen) {
                    frozenCount++;
                }
                
                if (slot.productType && slot.productType !== '') {
                    if (!productTypeVolumes[slot.productType]) {
                        productTypeVolumes[slot.productType] = 0;
                    }
                    productTypeVolumes[slot.productType] += slot.used;
                }
                
                if (slot.used > slot.capacity) {
                    risks.overCapacitySlots.push({
                        id: slot.id,
                        capacity: slot.capacity,
                        used: slot.used
                    });
                }
                
                if (slot.productType && slot.productType !== '' && 
                    !RISK_CONFIG.knownProductTypes.includes(slot.productType)) {
                    risks.unknownTypeSlots.push({
                        id: slot.id,
                        productType: slot.productType
                    });
                }
                
                if (slot.productType === '') {
                    risks.unknownTypeSlots.push({
                        id: slot.id,
                        productType: '(空字符串)'
                    });
                }
                
                if (slot.isFrozen && slot.used > 0) {
                    risks.frozenWithGoodsSlots.push({
                        id: slot.id,
                        used: slot.used
                    });
                }
                
                if (slot.isFrozen && slot.hasInOutMark) {
                    risks.frozenWithInOutSlots.push({
                        id: slot.id
                    });
                }
                
                if (slot.productType && slot.productType !== '' && 
                    !allowedTypes.includes(slot.productType)) {
                    risks.misalignedTypeSlots.push({
                        id: slot.id,
                        productType: slot.productType,
                        allowedTypes: allowedTypes
                    });
                }
                
                const slotUtilization = slot.capacity > 0 ? (slot.used / slot.capacity) * 100 : 0;
                let isHighSlotUtilization = false;
                if (RISK_CONFIG.slotHighUtilizationOperator === '>') {
                    isHighSlotUtilization = slotUtilization > RISK_CONFIG.slotHighUtilizationThreshold;
                } else {
                    isHighSlotUtilization = slotUtilization >= RISK_CONFIG.slotHighUtilizationThreshold;
                }
                
                if (isHighSlotUtilization && slot.used > 0) {
                    risks.highUtilizationSlots.push({
                        id: slot.id,
                        utilization: slotUtilization
                    });
                }
            });
        });
    });
    
    const utilizationRate = totalCapacity > 0 ? (totalUsed / totalCapacity) * 100 : 0;
    
    let isZoneHighUtilization = false;
    if (RISK_CONFIG.zoneHighUtilizationOperator === '>') {
        isZoneHighUtilization = utilizationRate > RISK_CONFIG.zoneHighUtilizationThreshold;
    } else {
        isZoneHighUtilization = utilizationRate >= RISK_CONFIG.zoneHighUtilizationThreshold;
    }
    risks.zoneHighUtilization = isZoneHighUtilization;
    
    return {
        totalCapacity,
        totalUsed,
        utilizationRate,
        frozenCount,
        productTypeVolumes,
        risks
    };
}

function updateRisks() {
    const riskList = document.getElementById('riskList');
    const risks = [];
    
    if (!currentZone) {
        riskList.innerHTML = `<div class="risk-item info">
            <div class="risk-title">暂无风险</div>
            <div class="risk-description">当前库区运行正常，未检测到风险。</div>
        </div>`;
        return;
    }
    
    const stats = calculateZoneStats(currentZone);
    
    if (stats.risks.zoneHighUtilization) {
        risks.push({
            level: 'warning',
            title: '库区高占用率预警',
            description: `当前库区占用率已达 ${stats.utilizationRate.toFixed(1)}%，超过${RISK_CONFIG.zoneHighUtilizationThreshold}%警戒线（规则: ${RISK_CONFIG.zoneHighUtilizationOperator}${RISK_CONFIG.zoneHighUtilizationThreshold}%）。`
        });
    }
    
    stats.risks.overCapacitySlots.forEach(slot => {
        risks.push({
            level: 'warning',
            title: '容量超限风险',
            description: `库位 ${slot.id} 已占用 ${slot.used}m³，超过容量 ${slot.capacity}m³，超限 ${slot.used - slot.capacity}m³。`
        });
    });
    
    stats.risks.unknownTypeSlots.forEach(slot => {
        risks.push({
            level: 'warning',
            title: '货品类型异常',
            description: `库位 ${slot.id} 的货品类型 "${slot.productType}" 不在已知类型列表中，已知类型: ${RISK_CONFIG.knownProductTypes.join('、')}。`
        });
    });
    
    stats.risks.frozenWithGoodsSlots.forEach(slot => {
        risks.push({
            level: 'warning',
            title: '冻结库位有货风险',
            description: `库位 ${slot.id} 已被冻结，但仍有 ${slot.used}m³ 货品占用，请确认是否需要解冻或移库。`
        });
    });
    
    stats.risks.frozenWithInOutSlots.forEach(slot => {
        risks.push({
            level: 'warning',
            title: '冻结库位存在出入库标记',
            description: `库位 ${slot.id} 已被冻结，但仍有出入库标记，请检查是否有误操作。`
        });
    });
    
    stats.risks.misalignedTypeSlots.forEach(slot => {
        risks.push({
            level: 'warning',
            title: '货品类型与库区不匹配',
            description: `库位 ${slot.id} 存放的货品类型为 "${slot.productType}"，但当前库区只允许存放 ${slot.allowedTypes.join('、')}。`
        });
    });
    
    stats.risks.highUtilizationSlots.forEach(slot => {
        risks.push({
            level: 'info',
            title: '库位高占用预警',
            description: `库位 ${slot.id} 占用率已达 ${slot.utilization.toFixed(1)}%，接近满载（规则: ${RISK_CONFIG.slotHighUtilizationOperator}${RISK_CONFIG.slotHighUtilizationThreshold}%）。`
        });
    });
    
    let html = '';
    
    if (risks.length === 0) {
        html = `<div class="risk-item info">
            <div class="risk-title">暂无风险</div>
            <div class="risk-description">当前库区运行正常，未检测到风险。</div>
        </div>`;
    } else {
        risks.forEach(risk => {
            html += `<div class="risk-item ${risk.level}">
                <div class="risk-title">${risk.title}</div>
                <div class="risk-description">${risk.description}</div>
            </div>`;
        });
    }
    
    riskList.innerHTML = html;
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', initApp);