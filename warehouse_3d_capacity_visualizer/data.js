// 仓库数据
const warehouseData = {
    zones: [
        {
            id: 'zone_a',
            name: 'A库区 - 常规存储区',
            allowedProductTypes: ['干货', '普通'],
            racks: [
                {
                    id: 'rack_1',
                    name: '货架1',
                    levels: [
                        {
                            id: 'level_1',
                            name: '一层',
                            slots: [
                                { id: 'A1-1-01', zone: 'A', rack: 1, level: 1, slot: 1, capacity: 10, used: 8, productType: '干货', isFrozen: false, hasInOutMark: false },
                                { id: 'A1-1-02', zone: 'A', rack: 1, level: 1, slot: 2, capacity: 10, used: 5, productType: '干货', isFrozen: false, hasInOutMark: false },
                                { id: 'A1-1-03', zone: 'A', rack: 1, level: 1, slot: 3, capacity: 10, used: 0, productType: null, isFrozen: false, hasInOutMark: false },
                                { id: 'A1-1-04', zone: 'A', rack: 1, level: 1, slot: 4, capacity: 10, used: 3, productType: '普通', isFrozen: false, hasInOutMark: true }
                            ]
                        },
                        {
                            id: 'level_2',
                            name: '二层',
                            slots: [
                                { id: 'A1-2-01', zone: 'A', rack: 1, level: 2, slot: 1, capacity: 10, used: 9, productType: '干货', isFrozen: false, hasInOutMark: false },
                                { id: 'A1-2-02', zone: 'A', rack: 1, level: 2, slot: 2, capacity: 10, used: 7, productType: '普通', isFrozen: false, hasInOutMark: false },
                                { id: 'A1-2-03', zone: 'A', rack: 1, level: 2, slot: 3, capacity: 10, used: 6, productType: '干货', isFrozen: false, hasInOutMark: false },
                                { id: 'A1-2-04', zone: 'A', rack: 1, level: 2, slot: 4, capacity: 10, used: 2, productType: '普通', isFrozen: true, hasInOutMark: true }
                            ]
                        },
                        {
                            id: 'level_3',
                            name: '三层',
                            slots: [
                                { id: 'A1-3-01', zone: 'A', rack: 1, level: 3, slot: 1, capacity: 10, used: 10, productType: '干货', isFrozen: false, hasInOutMark: false },
                                { id: 'A1-3-02', zone: 'A', rack: 1, level: 3, slot: 2, capacity: 10, used: 8, productType: '普通', isFrozen: false, hasInOutMark: false },
                                { id: 'A1-3-03', zone: 'A', rack: 1, level: 3, slot: 3, capacity: 10, used: 9, productType: '干货', isFrozen: false, hasInOutMark: false },
                                { id: 'A1-3-04', zone: 'A', rack: 1, level: 3, slot: 4, capacity: 10, used: 0, productType: null, isFrozen: false, hasInOutMark: false }
                            ]
                        }
                    ]
                },
                {
                    id: 'rack_2',
                    name: '货架2',
                    levels: [
                        {
                            id: 'level_1',
                            name: '一层',
                            slots: [
                                { id: 'A2-1-01', zone: 'A', rack: 2, level: 1, slot: 1, capacity: 10, used: 4, productType: '普通', isFrozen: false, hasInOutMark: false },
                                { id: 'A2-1-02', zone: 'A', rack: 2, level: 1, slot: 2, capacity: 10, used: 6, productType: '干货', isFrozen: false, hasInOutMark: false },
                                { id: 'A2-1-03', zone: 'A', rack: 2, level: 1, slot: 3, capacity: 10, used: 3, productType: '普通', isFrozen: false, hasInOutMark: false },
                                { id: 'A2-1-04', zone: 'A', rack: 2, level: 1, slot: 4, capacity: 10, used: 7, productType: '干货', isFrozen: false, hasInOutMark: false }
                            ]
                        },
                        {
                            id: 'level_2',
                            name: '二层',
                            slots: [
                                { id: 'A2-2-01', zone: 'A', rack: 2, level: 2, slot: 1, capacity: 10, used: 5, productType: '普通', isFrozen: false, hasInOutMark: false },
                                { id: 'A2-2-02', zone: 'A', rack: 2, level: 2, slot: 2, capacity: 10, used: 8, productType: '干货', isFrozen: false, hasInOutMark: false },
                                { id: 'A2-2-03', zone: 'A', rack: 2, level: 2, slot: 3, capacity: 10, used: 0, productType: null, isFrozen: true, hasInOutMark: false },
                                { id: 'A2-2-04', zone: 'A', rack: 2, level: 2, slot: 4, capacity: 10, used: 2, productType: '普通', isFrozen: false, hasInOutMark: false }
                            ]
                        },
                        {
                            id: 'level_3',
                            name: '三层',
                            slots: [
                                { id: 'A2-3-01', zone: 'A', rack: 2, level: 3, slot: 1, capacity: 10, used: 9, productType: '干货', isFrozen: false, hasInOutMark: false },
                                { id: 'A2-3-02', zone: 'A', rack: 2, level: 3, slot: 2, capacity: 10, used: 7, productType: '普通', isFrozen: false, hasInOutMark: false },
                                { id: 'A2-3-03', zone: 'A', rack: 2, level: 3, slot: 3, capacity: 10, used: 5, productType: '干货', isFrozen: false, hasInOutMark: false },
                                { id: 'A2-3-04', zone: 'A', rack: 2, level: 3, slot: 4, capacity: 10, used: 1, productType: '普通', isFrozen: false, hasInOutMark: true }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            id: 'zone_b',
            name: 'B库区 - 冷链存储区',
            allowedProductTypes: ['冷链'],
            racks: [
                {
                    id: 'rack_1',
                    name: '货架1',
                    levels: [
                        {
                            id: 'level_1',
                            name: '一层',
                            slots: [
                                { id: 'B1-1-01', zone: 'B', rack: 1, level: 1, slot: 1, capacity: 12, used: 10, productType: '冷链', isFrozen: false, hasInOutMark: false },
                                { id: 'B1-1-02', zone: 'B', rack: 1, level: 1, slot: 2, capacity: 12, used: 8, productType: '冷链', isFrozen: false, hasInOutMark: false },
                                { id: 'B1-1-03', zone: 'B', rack: 1, level: 1, slot: 3, capacity: 12, used: 5, productType: '冷链', isFrozen: false, hasInOutMark: false },
                                { id: 'B1-1-04', zone: 'B', rack: 1, level: 1, slot: 4, capacity: 12, used: 0, productType: null, isFrozen: false, hasInOutMark: false }
                            ]
                        },
                        {
                            id: 'level_2',
                            name: '二层',
                            slots: [
                                { id: 'B1-2-01', zone: 'B', rack: 1, level: 2, slot: 1, capacity: 12, used: 11, productType: '冷链', isFrozen: false, hasInOutMark: false },
                                { id: 'B1-2-02', zone: 'B', rack: 1, level: 2, slot: 2, capacity: 12, used: 9, productType: '冷链', isFrozen: false, hasInOutMark: false },
                                { id: 'B1-2-03', zone: 'B', rack: 1, level: 2, slot: 3, capacity: 12, used: 7, productType: '冷链', isFrozen: false, hasInOutMark: false },
                                { id: 'B1-2-04', zone: 'B', rack: 1, level: 2, slot: 4, capacity: 12, used: 3, productType: '普通', isFrozen: false, hasInOutMark: false }
                            ]
                        },
                        {
                            id: 'level_3',
                            name: '三层',
                            slots: [
                                { id: 'B1-3-01', zone: 'B', rack: 1, level: 3, slot: 1, capacity: 12, used: 12, productType: '冷链', isFrozen: false, hasInOutMark: false },
                                { id: 'B1-3-02', zone: 'B', rack: 1, level: 3, slot: 2, capacity: 12, used: 10, productType: '冷链', isFrozen: false, hasInOutMark: false },
                                { id: 'B1-3-03', zone: 'B', rack: 1, level: 3, slot: 3, capacity: 12, used: 8, productType: '冷链', isFrozen: false, hasInOutMark: false },
                                { id: 'B1-3-04', zone: 'B', rack: 1, level: 3, slot: 4, capacity: 12, used: 0, productType: null, isFrozen: true, hasInOutMark: false }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            id: 'zone_c',
            name: 'C库区 - 危险品存储区',
            allowedProductTypes: ['危险品'],
            racks: [
                {
                    id: 'rack_1',
                    name: '货架1',
                    levels: [
                        {
                            id: 'level_1',
                            name: '一层',
                            slots: [
                                { id: 'C1-1-01', zone: 'C', rack: 1, level: 1, slot: 1, capacity: 8, used: 6, productType: '危险品', isFrozen: false, hasInOutMark: false },
                                { id: 'C1-1-02', zone: 'C', rack: 1, level: 1, slot: 2, capacity: 8, used: 4, productType: '危险品', isFrozen: false, hasInOutMark: false },
                                { id: 'C1-1-03', zone: 'C', rack: 1, level: 1, slot: 3, capacity: 8, used: 0, productType: null, isFrozen: false, hasInOutMark: false },
                                { id: 'C1-1-04', zone: 'C', rack: 1, level: 1, slot: 4, capacity: 8, used: 2, productType: '危险品', isFrozen: false, hasInOutMark: false }
                            ]
                        },
                        {
                            id: 'level_2',
                            name: '二层',
                            slots: [
                                { id: 'C1-2-01', zone: 'C', rack: 1, level: 2, slot: 1, capacity: 8, used: 7, productType: '危险品', isFrozen: false, hasInOutMark: false },
                                { id: 'C1-2-02', zone: 'C', rack: 1, level: 2, slot: 2, capacity: 8, used: 5, productType: '危险品', isFrozen: false, hasInOutMark: false },
                                { id: 'C1-2-03', zone: 'C', rack: 1, level: 2, slot: 3, capacity: 8, used: 3, productType: '危险品', isFrozen: false, hasInOutMark: false },
                                { id: 'C1-2-04', zone: 'C', rack: 1, level: 2, slot: 4, capacity: 8, used: 1, productType: '危险品', isFrozen: false, hasInOutMark: false }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            id: 'zone_empty',
            name: '边界-空库区',
            allowedProductTypes: ['干货', '普通'],
            racks: []
        },
        {
            id: 'zone_zero_cap',
            name: '边界-容量为0库区',
            allowedProductTypes: ['普通'],
            racks: [
                {
                    id: 'rack_1',
                    name: '货架1',
                    levels: [
                        {
                            id: 'level_1',
                            name: '一层',
                            slots: [
                                { id: 'ZERO-1-01', zone: 'ZERO', rack: 1, level: 1, slot: 1, capacity: 0, used: 0, productType: null, isFrozen: false, hasInOutMark: false },
                                { id: 'ZERO-1-02', zone: 'ZERO', rack: 1, level: 1, slot: 2, capacity: 0, used: 5, productType: '普通', isFrozen: false, hasInOutMark: false }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            id: 'zone_over_cap',
            name: '边界-容量超限库区',
            allowedProductTypes: ['干货'],
            racks: [
                {
                    id: 'rack_1',
                    name: '货架1',
                    levels: [
                        {
                            id: 'level_1',
                            name: '一层',
                            slots: [
                                { id: 'OVER-1-01', zone: 'OVER', rack: 1, level: 1, slot: 1, capacity: 10, used: 15, productType: '干货', isFrozen: false, hasInOutMark: false },
                                { id: 'OVER-1-02', zone: 'OVER', rack: 1, level: 1, slot: 2, capacity: 10, used: 8, productType: '干货', isFrozen: false, hasInOutMark: false }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            id: 'zone_unknown_type',
            name: '边界-未知货品类型库区',
            allowedProductTypes: ['干货', '普通'],
            racks: [
                {
                    id: 'rack_1',
                    name: '货架1',
                    levels: [
                        {
                            id: 'level_1',
                            name: '一层',
                            slots: [
                                { id: 'UNKNOWN-1-01', zone: 'UNKNOWN', rack: 1, level: 1, slot: 1, capacity: 10, used: 5, productType: '未知类型', isFrozen: false, hasInOutMark: false },
                                { id: 'UNKNOWN-1-02', zone: 'UNKNOWN', rack: 1, level: 1, slot: 2, capacity: 10, used: 0, productType: null, isFrozen: false, hasInOutMark: false },
                                { id: 'UNKNOWN-1-03', zone: 'UNKNOWN', rack: 1, level: 1, slot: 3, capacity: 10, used: 3, productType: '', isFrozen: false, hasInOutMark: false }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            id: 'zone_frozen_goods',
            name: '边界-冻结库位有货库区',
            allowedProductTypes: ['普通'],
            racks: [
                {
                    id: 'rack_1',
                    name: '货架1',
                    levels: [
                        {
                            id: 'level_1',
                            name: '一层',
                            slots: [
                                { id: 'FROZEN-1-01', zone: 'FROZEN', rack: 1, level: 1, slot: 1, capacity: 10, used: 5, productType: '普通', isFrozen: true, hasInOutMark: false },
                                { id: 'FROZEN-1-02', zone: 'FROZEN', rack: 1, level: 1, slot: 2, capacity: 10, used: 0, productType: null, isFrozen: true, hasInOutMark: false }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            id: 'zone_boundary_90',
            name: '边界-库区占用率刚好90%',
            allowedProductTypes: ['干货'],
            racks: [
                {
                    id: 'rack_1',
                    name: '货架1',
                    levels: [
                        {
                            id: 'level_1',
                            name: '一层',
                            slots: [
                                { id: 'B90-1-01', zone: 'B90', rack: 1, level: 1, slot: 1, capacity: 10, used: 9, productType: '干货', isFrozen: false, hasInOutMark: false }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            id: 'zone_boundary_90_plus',
            name: '边界-库区占用率超过90%',
            allowedProductTypes: ['干货'],
            racks: [
                {
                    id: 'rack_1',
                    name: '货架1',
                    levels: [
                        {
                            id: 'level_1',
                            name: '一层',
                            slots: [
                                { id: 'B90P-1-01', zone: 'B90P', rack: 1, level: 1, slot: 1, capacity: 100, used: 91, productType: '干货', isFrozen: false, hasInOutMark: false }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            id: 'zone_boundary_95',
            name: '边界-单库位占用率刚好95%',
            allowedProductTypes: ['普通'],
            racks: [
                {
                    id: 'rack_1',
                    name: '货架1',
                    levels: [
                        {
                            id: 'level_1',
                            name: '一层',
                            slots: [
                                { id: 'B95-1-01', zone: 'B95', rack: 1, level: 1, slot: 1, capacity: 100, used: 95, productType: '普通', isFrozen: false, hasInOutMark: false }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            id: 'zone_boundary_95_plus',
            name: '边界-单库位占用率超过95%',
            allowedProductTypes: ['普通'],
            racks: [
                {
                    id: 'rack_1',
                    name: '货架1',
                    levels: [
                        {
                            id: 'level_1',
                            name: '一层',
                            slots: [
                                { id: 'B95P-1-01', zone: 'B95P', rack: 1, level: 1, slot: 1, capacity: 100, used: 96, productType: '普通', isFrozen: false, hasInOutMark: false }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
};

// 货品类型颜色配置
const productTypeColors = {
    '干货': { primary: '#48bb78', secondary: '#38a169', tertiary: '#2f855a', class: 'dry-goods' },
    '普通': { primary: '#667eea', secondary: '#764ba2', tertiary: '#6b46c1', class: 'normal' },
    '冷链': { primary: '#4299e1', secondary: '#3182ce', tertiary: '#2b6cb0', class: 'cold-chain' },
    '危险品': { primary: '#ed8936', secondary: '#dd6b20', tertiary: '#c05621', class: 'dangerous' }
};