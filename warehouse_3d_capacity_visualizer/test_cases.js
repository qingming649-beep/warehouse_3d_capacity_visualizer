// 测试用例定义
const testCases = {
    // ==================== 统计规则验证 ====================
    statsTests: [
        // ========== A库区 ==========
        {
            zoneId: 'zone_a',
            name: 'A库区 - 总容量',
            field: 'totalCapacity',
            expected: 240,
            unit: ' m³',
            description: '2货架 × 3层 × 4库位 × 10m³ = 240m³'
        },
        {
            zoneId: 'zone_a',
            name: 'A库区 - 已占用体积',
            field: 'totalUsed',
            expected: 124,
            unit: ' m³',
            description: '货架1:67 + 货架2:57 = 124m³'
        },
        {
            zoneId: 'zone_a',
            name: 'A库区 - 占用率',
            field: 'utilizationRate',
            expected: 51.67,
            unit: '%',
            description: '124 ÷ 240 × 100 = 51.67%'
        },
        {
            zoneId: 'zone_a',
            name: 'A库区 - 冻结库位数量',
            field: 'frozenCount',
            expected: 2,
            unit: ' 个',
            description: 'A1-2-04 和 A2-2-03 共2个'
        },
        {
            zoneId: 'zone_a',
            name: 'A库区 - 干货类型占比体积',
            field: 'productType',
            productType: '干货',
            expected: 82,
            unit: ' m³',
            description: 'A库区所有干货库位的已占用体积总和'
        },
        {
            zoneId: 'zone_a',
            name: 'A库区 - 普通类型占比体积',
            field: 'productType',
            productType: '普通',
            expected: 42,
            unit: ' m³',
            description: 'A库区所有普通货品库位的已占用体积总和'
        },
        
        // ========== B库区 ==========
        {
            zoneId: 'zone_b',
            name: 'B库区 - 总容量',
            field: 'totalCapacity',
            expected: 144,
            unit: ' m³',
            description: '1货架 × 3层 × 4库位 × 12m³ = 144m³'
        },
        {
            zoneId: 'zone_b',
            name: 'B库区 - 已占用体积',
            field: 'totalUsed',
            expected: 83,
            unit: ' m³',
            description: '一层:23 + 二层:30 + 三层:30 = 83m³'
        },
        {
            zoneId: 'zone_b',
            name: 'B库区 - 占用率',
            field: 'utilizationRate',
            expected: 57.64,
            unit: '%',
            description: '83 ÷ 144 × 100 = 57.64%'
        },
        {
            zoneId: 'zone_b',
            name: 'B库区 - 冻结库位数量',
            field: 'frozenCount',
            expected: 1,
            unit: ' 个',
            description: 'B1-3-04 共1个'
        },
        {
            zoneId: 'zone_b',
            name: 'B库区 - 冷链类型占比体积',
            field: 'productType',
            productType: '冷链',
            expected: 80,
            unit: ' m³',
            description: 'B库区所有冷链库位的已占用体积总和'
        },
        {
            zoneId: 'zone_b',
            name: 'B库区 - 普通类型占比体积(放错)',
            field: 'productType',
            productType: '普通',
            expected: 3,
            unit: ' m³',
            description: 'B1-2-04 普通货品放错冷链库区，占用3m³'
        },
        
        // ========== C库区 ==========
        {
            zoneId: 'zone_c',
            name: 'C库区 - 总容量',
            field: 'totalCapacity',
            expected: 64,
            unit: ' m³',
            description: '1货架 × 2层 × 4库位 × 8m³ = 64m³'
        },
        {
            zoneId: 'zone_c',
            name: 'C库区 - 已占用体积',
            field: 'totalUsed',
            expected: 28,
            unit: ' m³',
            description: '一层:12 + 二层:16 = 28m³'
        },
        {
            zoneId: 'zone_c',
            name: 'C库区 - 占用率',
            field: 'utilizationRate',
            expected: 43.75,
            unit: '%',
            description: '28 ÷ 64 × 100 = 43.75%'
        },
        {
            zoneId: 'zone_c',
            name: 'C库区 - 冻结库位数量',
            field: 'frozenCount',
            expected: 0,
            unit: ' 个',
            description: 'C库区无冻结库位'
        },
        {
            zoneId: 'zone_c',
            name: 'C库区 - 危险品类型占比体积',
            field: 'productType',
            productType: '危险品',
            expected: 28,
            unit: ' m³',
            description: 'C库区所有危险品库位的已占用体积总和'
        },
        
        // ========== 边界测试：空库区 ==========
        {
            zoneId: 'zone_empty',
            name: '空库区 - 总容量',
            field: 'totalCapacity',
            expected: 0,
            unit: ' m³',
            description: '空库区没有货架，总容量应为0'
        },
        {
            zoneId: 'zone_empty',
            name: '空库区 - 已占用体积',
            field: 'totalUsed',
            expected: 0,
            unit: ' m³',
            description: '空库区没有库位，已占用应为0'
        },
        {
            zoneId: 'zone_empty',
            name: '空库区 - 占用率',
            field: 'utilizationRate',
            expected: 0,
            unit: '%',
            description: '空库区占用率应为0%，不能是NaN'
        },
        {
            zoneId: 'zone_empty',
            name: '空库区 - 冻结库位数量',
            field: 'frozenCount',
            expected: 0,
            unit: ' 个',
            description: '空库区冻结库位数量应为0'
        },
        
        // ========== 边界测试：capacity为0的库区 ==========
        {
            zoneId: 'zone_zero_cap',
            name: '容量为0库区 - 总容量',
            field: 'totalCapacity',
            expected: 0,
            unit: ' m³',
            description: '2个capacity为0的库位，总容量为0'
        },
        {
            zoneId: 'zone_zero_cap',
            name: '容量为0库区 - 已占用体积',
            field: 'totalUsed',
            expected: 5,
            unit: ' m³',
            description: 'ZERO-1-02的used=5，总占用为5'
        },
        {
            zoneId: 'zone_zero_cap',
            name: '容量为0库区 - 占用率',
            field: 'utilizationRate',
            expected: 0,
            unit: '%',
            description: '总容量为0时，占用率应为0%，不能是NaN或Infinity'
        }
    ],
    
    // ==================== 风险规则验证 ====================
    riskTests: [
        // ========== A库区 ==========
        {
            zoneId: 'zone_a',
            name: 'A库区 - 库区占用率超过90%?',
            rule: 'highUtilizationZone',
            expected: false,
            description: '阈值: 90%，实际: 51.67% → 不应触发高占用风险'
        },
        {
            zoneId: 'zone_a',
            name: 'A1-2-04 - 冻结库位有出入库标记?',
            rule: 'frozenWithInOut',
            slotId: 'A1-2-04',
            expected: true,
            description: 'isFrozen=true 且 hasInOutMark=true → 应检测到风险'
        },
        {
            zoneId: 'zone_a',
            name: 'A1-3-01 - 单库位占用率超过95%?',
            rule: 'highUtilizationSlot',
            slotId: 'A1-3-01',
            expected: true,
            description: '阈值: 95%，实际: 10/10=100% → 应检测到风险'
        },
        {
            zoneId: 'zone_a',
            name: 'A1-2-01 - 货品类型放错库区?',
            rule: 'misalignedProduct',
            slotId: 'A1-2-01',
            expected: false,
            description: 'A库区允许: 干货、普通。该库位货品: 干货 → 正常'
        },
        
        // ========== B库区 ==========
        {
            zoneId: 'zone_b',
            name: 'B库区 - 库区占用率超过90%?',
            rule: 'highUtilizationZone',
            expected: false,
            description: '阈值: 90%，实际: 57.64% → 不应触发高占用风险'
        },
        {
            zoneId: 'zone_b',
            name: 'B1-2-04 - 货品类型放错库区?',
            rule: 'misalignedProduct',
            slotId: 'B1-2-04',
            expected: true,
            description: 'B库区允许: 冷链。该库位货品: 普通 → 应检测到放错风险'
        },
        {
            zoneId: 'zone_b',
            name: 'B1-3-01 - 单库位占用率超过95%?',
            rule: 'highUtilizationSlot',
            slotId: 'B1-3-01',
            expected: true,
            description: '阈值: 95%，实际: 12/12=100% → 应检测到风险'
        },
        {
            zoneId: 'zone_b',
            name: 'B1-3-04 - 冻结库位有出入库标记?',
            rule: 'frozenWithInOut',
            slotId: 'B1-3-04',
            expected: false,
            description: 'isFrozen=true 但 hasInOutMark=false → 正常'
        },
        
        // ========== C库区 ==========
        {
            zoneId: 'zone_c',
            name: 'C库区 - 库区占用率超过90%?',
            rule: 'highUtilizationZone',
            expected: false,
            description: '阈值: 90%，实际: 43.75% → 不应触发高占用风险'
        },
        {
            zoneId: 'zone_c',
            name: 'C1-2-01 - 单库位占用率超过95%?',
            rule: 'highUtilizationSlot',
            slotId: 'C1-2-01',
            expected: false,
            description: '阈值: 95%，实际: 7/8=87.5% → 不应检测到风险'
        },
        {
            zoneId: 'zone_c',
            name: 'C1-1-01 - 货品类型放错库区?',
            rule: 'misalignedProduct',
            slotId: 'C1-1-01',
            expected: false,
            description: 'C库区允许: 危险品。该库位货品: 危险品 → 正常'
        },
        
        // ========== 边界风险测试：容量超限 ==========
        {
            zoneId: 'zone_over_cap',
            name: 'OVER-1-01 - used > capacity 触发容量超限?',
            rule: 'overCapacity',
            slotId: 'OVER-1-01',
            expected: true,
            description: 'capacity=10, used=15 → 15>10，应检测到容量超限'
        },
        {
            zoneId: 'zone_over_cap',
            name: 'OVER-1-02 - used <= capacity 不触发容量超限?',
            rule: 'overCapacity',
            slotId: 'OVER-1-02',
            expected: false,
            description: 'capacity=10, used=8 → 8<=10，正常'
        },
        
        // ========== 边界风险测试：未知货品类型 ==========
        {
            zoneId: 'zone_unknown_type',
            name: 'UNKNOWN-1-01 - 未知货品类型触发异常?',
            rule: 'unknownType',
            slotId: 'UNKNOWN-1-01',
            expected: true,
            description: 'productType="未知类型" 不在已知列表，应检测到异常'
        },
        {
            zoneId: 'zone_unknown_type',
            name: 'UNKNOWN-1-02 - productType=null 不触发异常?',
            rule: 'unknownType',
            slotId: 'UNKNOWN-1-02',
            expected: false,
            description: 'productType=null 表示空库位，正常'
        },
        {
            zoneId: 'zone_unknown_type',
            name: 'UNKNOWN-1-03 - productType为空字符串触发异常?',
            rule: 'unknownType',
            slotId: 'UNKNOWN-1-03',
            expected: true,
            description: 'productType="" 空字符串，应检测到异常'
        },
        
        // ========== 边界风险测试：冻结库位有货 ==========
        {
            zoneId: 'zone_frozen_goods',
            name: 'FROZEN-1-01 - 冻结库位有货触发风险?',
            rule: 'frozenWithGoods',
            slotId: 'FROZEN-1-01',
            expected: true,
            description: 'isFrozen=true 且 used=5>0 → 应检测到冻结库位有货'
        },
        {
            zoneId: 'zone_frozen_goods',
            name: 'FROZEN-1-02 - 冻结库位空库位不触发?',
            rule: 'frozenWithGoods',
            slotId: 'FROZEN-1-02',
            expected: false,
            description: 'isFrozen=true 但 used=0 → 正常'
        },
        
        // ========== 边界值测试：库区占用率刚好90% ==========
        {
            zoneId: 'zone_boundary_90',
            name: '库区占用率刚好90% - 算高占用?',
            rule: 'highUtilizationZone',
            expected: false,
            description: '规则: >90% 才算。刚好90% → 不算'
        },
        {
            zoneId: 'zone_boundary_90_plus',
            name: '库区占用率91% - 算高占用?',
            rule: 'highUtilizationZone',
            expected: true,
            description: '规则: >90% 才算。91%>90% → 算'
        },
        
        // ========== 边界值测试：单库位占用率刚好95% ==========
        {
            zoneId: 'zone_boundary_95',
            name: '单库位占用率刚好95% - 算高占用?',
            rule: 'highUtilizationSlot',
            slotId: 'B95-1-01',
            expected: false,
            description: '规则: >95% 才算。刚好95% → 不算'
        },
        {
            zoneId: 'zone_boundary_95_plus',
            name: '单库位占用率96% - 算高占用?',
            rule: 'highUtilizationSlot',
            slotId: 'B95P-1-01',
            expected: true,
            description: '规则: >95% 才算。96%>95% → 算'
        },
        
        // ========== 边界风险测试：capacity=0 且 used>0 ==========
        {
            zoneId: 'zone_zero_cap',
            name: 'ZERO-1-02 - capacity=0 且 used>0 触发容量超限?',
            rule: 'overCapacity',
            slotId: 'ZERO-1-02',
            expected: true,
            description: 'capacity=0, used=5 → 5>0，应检测到容量超限'
        }
    ]
};

// 风险规则定义（供参考）
const riskRules = {
    highUtilizationZone: {
        name: '库区高占用率预警',
        threshold: 90,
        unit: '%',
        operator: '>',
        description: '当库区整体占用率 > 90% 时，触发高占用风险。刚好90%不算。'
    },
    misalignedProduct: {
        name: '货品类型与库区不匹配',
        description: '当货品类型不在库区允许的类型列表中时，触发放错风险'
    },
    frozenWithInOut: {
        name: '冻结库位存在出入库标记',
        description: '当 isFrozen=true 且 hasInOutMark=true 时，触发异常风险'
    },
    highUtilizationSlot: {
        name: '单库位高占用预警',
        threshold: 95,
        unit: '%',
        operator: '>',
        description: '当单个库位占用率 > 95% 时，触发高占用预警。刚好95%不算。'
    },
    overCapacity: {
        name: '容量超限风险',
        description: '当 used > capacity 时，触发容量超限风险。注意：capacity=0 且 used>0 也算。'
    },
    unknownType: {
        name: '货品类型异常',
        description: '当 productType 不在已知类型列表中，或 productType 为空字符串时，触发异常。productType=null 表示空库位，正常。'
    },
    frozenWithGoods: {
        name: '冻结库位有货风险',
        description: '当 isFrozen=true 且 used > 0 时，触发风险。冻结库位不应有货品占用。'
    }
};

// 库区允许的货品类型定义
const zoneAllowedTypes = {
    zone_a: ['干货', '普通'],
    zone_b: ['冷链'],
    zone_c: ['危险品'],
    zone_empty: ['干货', '普通'],
    zone_zero_cap: ['普通'],
    zone_over_cap: ['干货'],
    zone_unknown_type: ['干货', '普通'],
    zone_frozen_goods: ['普通'],
    zone_boundary_90: ['干货'],
    zone_boundary_90_plus: ['干货'],
    zone_boundary_95: ['普通'],
    zone_boundary_95_plus: ['普通']
};
