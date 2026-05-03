# 仓库库位容量3D可视化工具

一个用于仓库库位容量可视化的前端工具，支持3D/2D视图切换、库位详情查看、统计分析和风险识别。

---

## 启动方式

### 方法一：Python 内置服务器（推荐）
```bash
# 在项目目录下执行
python -m http.server 8080

# 然后在浏览器访问
http://localhost:8080/
```

### 方法二：直接打开 HTML
直接双击 `index.html` 在浏览器中打开（部分浏览器可能限制本地文件的相对路径引用）

### 测试页面
```
http://localhost:8080/test_runner_v2.html  (推荐，无缓存问题)
http://localhost:8080/test_runner.html
```

---

## 项目结构

```
warehouse_3d_capacity_visualizer/
├── index.html         # 主页面（可视化界面）
├── styles.css         # 样式文件（含3D变换）
├── data.js            # 仓库数据（可修改）
├── app.js             # 主应用逻辑
├── test_runner.html   # 验证测试运行器
├── test_runner_v2.html # 独立测试运行器（推荐）
├── test_cases.js      # 测试用例定义
└── README.md          # 本文档
```

---

## 数据字段说明

### 库位 (Slot) 字段

| 字段名 | 类型 | 说明 | 示例 |
|--------|------|------|------|
| `id` | string | 库位唯一编号 | `"A1-1-01"` |
| `zone` | string | 库区标识 | `"A"` |
| `rack` | number | 货架序号 | `1` |
| `level` | number | 层数 | `1` |
| `slot` | number | 库位序号 | `1` |
| `capacity` | number | 总容量（立方米） | `10` |
| `used` | number | 已占用体积（立方米） | `8` |
| `productType` | string\|null | 货品类型 | `"干货"`, `"冷链"`, `null` |
| `isFrozen` | boolean | 是否冻结 | `true` / `false` |
| `hasInOutMark` | boolean | 是否有出入库标记 | `true` / `false` |

### 货品类型 (Product Type)

| 类型 | 说明 | 颜色 |
|------|------|------|
| `干货` | 干货类货品 | 绿色 |
| `普通` | 普通货品 | 紫色 |
| `冷链` | 冷链/冷藏货品 | 蓝色 |
| `危险品` | 危险化学品 | 橙色 |

---

## 数据结构

### 整体结构

```javascript
warehouseData = {
    zones: [  // 库区列表
        {
            id: 'zone_a',              // 库区ID
            name: 'A库区 - 常规存储区', // 库区名称
            allowedProductTypes: ['干货', '普通'], // 允许的货品类型
            racks: [  // 货架列表
                {
                    id: 'rack_1',      // 货架ID
                    name: '货架1',      // 货架名称
                    levels: [  // 层数列表
                        {
                            id: 'level_1',    // 层ID
                            name: '一层',      // 层名称
                            slots: [  // 库位列表
                                { /* 库位字段 */ }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
}
```

### 层级关系

```
warehouseData.zones[]      (库区)
         ↓
      .racks[]              (货架)
         ↓
      .levels[]             (层)
         ↓
      .slots[]              (库位)
```

---

## 统计规则

### 1. 总容量 (Total Capacity)

**计算公式：**
```
总容量 = Σ(库区中所有库位的 capacity 之和)
```

**边界处理：**
- 空库区（racks = [] 或 racks = null）：总容量 = 0
- 库位 capacity = 0：正常累加（结果为 0）

**示例（A库区）：**
```
A库区有 2货架 × 3层 × 4库位 = 24个库位
每个库位 capacity = 10 m³
总容量 = 24 × 10 = 240 m³
```

---

### 2. 已占用体积 (Total Used)

**计算公式：**
```
已占用体积 = Σ(库区中所有库位的 used 之和)
```

**边界处理：**
- 空库区：已占用体积 = 0
- 库位 used > capacity：正常累加（但会触发"容量超限"风险）

**示例（A库区）：**
```
货架1: 一层16 + 二层24 + 三层27 = 67 m³
货架2: 一层20 + 二层15 + 三层22 = 57 m³
已占用体积 = 67 + 57 = 124 m³
```

---

### 3. 占用率 (Utilization Rate)

**计算公式：**
```
如果 总容量 > 0:
    占用率 = (已占用体积 ÷ 总容量) × 100%
否则:
    占用率 = 0%  (避免除零错误)
保留2位小数
```

**边界处理：**
- 总容量 = 0：占用率 = 0%（不会出现 NaN 或 Infinity）
- 空库区：占用率 = 0%

**示例（A库区）：**
```
占用率 = (124 ÷ 240) × 100% = 51.67%
```

---

### 4. 冻结库位数量 (Frozen Count)

**计算公式：**
```
冻结库位数量 = 库区中 isFrozen = true 的库位数量
```

**边界处理：**
- 空库区：冻结库位数量 = 0

**示例（A库区）：**
```
A1-2-04: isFrozen = true
A2-2-03: isFrozen = true
冻结库位数量 = 2 个
```

---

### 5. 货品类型占比 (Product Type Distribution)

**计算公式：**
```
某类型体积 = Σ(该货品类型的所有库位的 used 之和)
```

**边界处理：**
- productType = null：不计入任何类型（表示空库位）
- productType = ""（空字符串）：不计入，但会触发"货品类型异常"风险
- productType = "未知类型"：不计入已知类型，但会触发"货品类型异常"风险

**示例（A库区）：**
```
干货: A1-1-01(8) + A1-1-02(5) + A1-2-01(9) + ... = 82 m³
普通: A1-1-04(3) + A1-2-02(7) + A1-2-04(2) + ... = 42 m³
```

---

## 风险规则

### 风险规则总览

| 风险类型 | 触发条件 | 严重程度 |
|----------|----------|----------|
| 库区高占用率 | 占用率 > 90% | 警告 |
| 货品类型不匹配 | 货品不在库区允许列表中 | 警告 |
| 冻结库位有出入库标记 | isFrozen=true 且 hasInOutMark=true | 警告 |
| 单库位高占用 | 单库位占用率 > 95% | 提示 |
| **容量超限** | **used > capacity** | **警告** |
| **货品类型异常** | **类型不在已知列表中 或 类型为空字符串** | **警告** |
| **冻结库位有货** | **isFrozen=true 且 used > 0** | **警告** |

---

### 规则 1：库区高占用率预警

**阈值：** `占用率 > 90%`

**边界值定义：**
- 占用率 **刚好 90%**：**不算**高占用
- 占用率 **> 90%**（如 90.1%、91%）：**算**高占用

**判定逻辑：**
```javascript
// 配置定义
const RISK_CONFIG = {
    zoneHighUtilizationThreshold: 90,
    zoneHighUtilizationOperator: '>'  // 注意：是 > 不是 >=
};

// 判定逻辑
const utilizationRate = totalCapacity > 0 ? (totalUsed / totalCapacity) * 100 : 0;
let isZoneHighUtilization = false;
if (RISK_CONFIG.zoneHighUtilizationOperator === '>') {
    isZoneHighUtilization = utilizationRate > RISK_CONFIG.zoneHighUtilizationThreshold;
} else {
    isZoneHighUtilization = utilizationRate >= RISK_CONFIG.zoneHighUtilizationThreshold;
}
```

**测试用例验证：**
| 测试场景 | 占用率 | 预期结果 |
|----------|--------|----------|
| 刚好90% | 90% | 不算高占用 |
| 超过90% | 91% | 算高占用 |

---

### 规则 2：货品类型与库区不匹配

**已知货品类型列表：**
```javascript
const knownProductTypes = ['干货', '普通', '冷链', '危险品'];
```

**各库区允许的货品类型：**

| 库区 | allowedProductTypes | 说明 |
|------|---------------------|------|
| A库区 | `['干货', '普通']` | 常规存储区 |
| B库区 | `['冷链']` | 冷链存储区 |
| C库区 | `['危险品']` | 危险品存储区 |

**判定逻辑：**
```javascript
if (slot.productType && slot.productType !== '' && 
    !zone.allowedProductTypes.includes(slot.productType)) {
    // 触发风险：货品类型不匹配
}
```

**注意：**
- 此规则检查货品是否与**库区允许类型**匹配
- 另一规则"货品类型异常"检查货品是否在**已知类型列表**中

---

### 规则 3：冻结库位存在出入库标记

**判定逻辑：**
```javascript
if (slot.isFrozen === true && slot.hasInOutMark === true) {
    // 触发风险：冻结库位有出入库操作
}
```

---

### 规则 4：单库位高占用预警

**阈值：** `单库位占用率 > 95%`

**边界值定义：**
- 占用率 **刚好 95%**：**不算**高占用
- 占用率 **> 95%**（如 95.1%、96%）：**算**高占用

**判定逻辑：**
```javascript
// 配置定义
const RISK_CONFIG = {
    slotHighUtilizationThreshold: 95,
    slotHighUtilizationOperator: '>'  // 注意：是 > 不是 >=
};

// 计算逻辑
const slotUtilization = slot.capacity > 0 ? (slot.used / slot.capacity) * 100 : 0;
let isHighSlotUtilization = false;
if (RISK_CONFIG.slotHighUtilizationOperator === '>') {
    isHighSlotUtilization = slotUtilization > RISK_CONFIG.slotHighUtilizationThreshold;
} else {
    isHighSlotUtilization = slotUtilization >= RISK_CONFIG.slotHighUtilizationThreshold;
}
```

**测试用例验证：**
| 测试场景 | 占用率 | 预期结果 |
|----------|--------|----------|
| 刚好95% | 95% | 不算高占用 |
| 超过95% | 96% | 算高占用 |

---

### 规则 5：容量超限风险 🔺 新增

**触发条件：** `used > capacity`

**判定逻辑：**
```javascript
if (slot.used > slot.capacity) {
    // 触发风险：容量超限
}
```

**边界处理：**
- capacity = 0 且 used > 0：**触发**（因为 5 > 0）
- capacity = 0 且 used = 0：**不触发**
- used = capacity：**不触发**

**测试用例验证：**
| 测试场景 | capacity | used | 预期结果 |
|----------|----------|------|----------|
| 正常情况 | 10 | 8 | 不触发 |
| 超限情况 | 10 | 15 | 触发 |
| capacity为0 | 0 | 5 | 触发 |
| 刚好满 | 10 | 10 | 不触发 |

---

### 规则 6：货品类型异常风险 🔺 新增

**触发条件：**
1. `productType` 不在已知类型列表中 **OR**
2. `productType === ''`（空字符串）

**已知类型列表：** `['干货', '普通', '冷链', '危险品']`

**判定逻辑：**
```javascript
// 条件1：类型不在已知列表中
if (slot.productType && slot.productType !== '' && 
    !RISK_CONFIG.knownProductTypes.includes(slot.productType)) {
    // 触发风险：未知货品类型
}

// 条件2：类型为空字符串
if (slot.productType === '') {
    // 触发风险：货品类型为空
}
```

**边界处理：**
| productType 值 | 是否触发 | 说明 |
|----------------|----------|------|
| `null` | ❌ 不触发 | 表示空库位，正常 |
| `""`（空字符串） | ✅ 触发 | 异常，类型不能为空 |
| `"干货"` | ❌ 不触发 | 在已知列表中 |
| `"未知类型"` | ✅ 触发 | 不在已知列表中 |

---

### 规则 7：冻结库位有货风险 🔺 新增

**触发条件：** `isFrozen = true 且 used > 0`

**判定逻辑：**
```javascript
if (slot.isFrozen && slot.used > 0) {
    // 触发风险：冻结库位不应有货品占用
}
```

**与"冻结库位有出入库标记"的区别：**

| 规则 | 触发条件 | 含义 |
|------|----------|------|
| 冻结库位有出入库标记 | isFrozen=true **且** hasInOutMark=true | 冻结后仍有操作记录 |
| 冻结库位有货 | isFrozen=true **且** used > 0 | 冻结状态下仍有货品 |

**测试用例验证：**
| 测试场景 | isFrozen | used | 预期结果 |
|----------|----------|------|----------|
| 冻结且有货 | true | 5 | 触发 |
| 冻结空库位 | true | 0 | 不触发 |
| 未冻结有货 | false | 5 | 不触发 |

---

## 边界情况处理说明 🔺 新增

### 1. 空库区处理

**场景：** `racks = []` 或 `racks = null`

**处理结果：**
| 统计项 | 结果 |
|--------|------|
| 总容量 | 0 |
| 已占用体积 | 0 |
| 占用率 | 0% |
| 冻结库位数量 | 0 |

**测试验证：** ✅ 已覆盖（zone_empty 库区）

---

### 2. Capacity = 0 处理

**场景：** 库位 `capacity = 0`

**处理结果：**
| 场景 | 占用率 | 容量超限风险 |
|------|--------|--------------|
| capacity=0, used=0 | 0% | 不触发 |
| capacity=0, used=5 | 0%（避免除零） | 触发（5 > 0） |

**关键点：**
- 占用率计算使用 `totalCapacity > 0 ? ... : 0` 避免除零
- capacity=0 且 used>0 会触发"容量超限"风险

**测试验证：** ✅ 已覆盖（zone_zero_cap 库区）

---

### 3. 边界值定义总结

| 规则 | 阈值 | 操作符 | 刚好等于阈值时 |
|------|------|--------|----------------|
| 库区高占用率 | 90% | `>` | 不算 |
| 单库位高占用 | 95% | `>` | 不算 |

**测试用例：**
- ✅ 库区占用率刚好 90% → 不算高占用
- ✅ 库区占用率 91% → 算高占用
- ✅ 单库位占用率刚好 95% → 不算高占用
- ✅ 单库位占用率 96% → 算高占用

---

### 4. 货品类型边界

| 场景 | 统计处理 | 风险处理 |
|------|----------|----------|
| `productType = null` | 不计入任何类型 | 无风险（空库位正常） |
| `productType = ""` | 不计入任何类型 | 触发"货品类型异常" |
| `productType = "未知类型"` | 不计入已知类型 | 触发"货品类型异常" |
| `productType = "干货"`（已知类型） | 计入"干货"类型 | 无风险 |

---

## 测试验证

### 测试页面
```
http://localhost:8080/test_runner_v2.html  (推荐，独立版本)
```

### 测试用例统计

| 类别 | 数量 | 说明 |
|------|------|------|
| 统计规则验证 | 24 项 | A/B/C库区 + 空库区 + capacity=0库区 |
| 风险规则验证 | 23 项 | 原有规则 + 新增边界规则 |
| **总计** | **47 项** | |

### 新增边界测试覆盖项

| 边界场景 | 测试数量 | 测试库区 |
|----------|----------|----------|
| 空库区（统计） | 4 项 | zone_empty |
| capacity=0（统计） | 3 项 | zone_zero_cap |
| 容量超限风险 | 2 项 | zone_over_cap, zone_zero_cap |
| 货品类型异常 | 3 项 | zone_unknown_type |
| 冻结库位有货 | 2 项 | zone_frozen_goods |
| 库区占用率边界(90%) | 2 项 | zone_boundary_90, zone_boundary_90_plus |
| 单库位占用率边界(95%) | 2 项 | zone_boundary_95, zone_boundary_95_plus |

### 测试结果（2026-05-02 运行）

**页面显示统计：**
| 状态 | 数量 | 百分比 |
|------|------|--------|
| ✅ 通过 | **47** | **100%** |
| ❌ 失败 | **0** | **0%** |

**控制台输出验证：**
```
测试结果: {total: 47, pass: 47, fail: 0, statsTests: Array(24), riskTests: Array(23)}
```

---

### 统计测试详情

**A库区（zone_a）验证：**

| 测试项 | 预期值 | 实际值 | 状态 |
|--------|--------|--------|------|
| 总容量 | 240 m³ | 240 m³ | ✅ PASS |
| 已占用体积 | 124 m³ | 124 m³ | ✅ PASS |
| 占用率 | 51.67% | 51.67% | ✅ PASS |
| 冻结库位数量 | 2 个 | 2 个 | ✅ PASS |
| 干货占比体积 | 82 m³ | 82 m³ | ✅ PASS |
| 普通占比体积 | 42 m³ | 42 m³ | ✅ PASS |

**B库区（zone_b）验证：**

| 测试项 | 预期值 | 实际值 | 状态 |
|--------|--------|--------|------|
| 总容量 | 144 m³ | 144 m³ | ✅ PASS |
| 已占用体积 | 83 m³ | 83 m³ | ✅ PASS |
| 占用率 | 57.64% | 57.64% | ✅ PASS |
| 冻结库位数量 | 1 个 | 1 个 | ✅ PASS |
| 冷链占比体积 | 80 m³ | 80 m³ | ✅ PASS |
| 普通占比体积(放错) | 3 m³ | 3 m³ | ✅ PASS |

**C库区（zone_c）验证：**

| 测试项 | 预期值 | 实际值 | 状态 |
|--------|--------|--------|------|
| 总容量 | 64 m³ | 64 m³ | ✅ PASS |
| 已占用体积 | 28 m³ | 28 m³ | ✅ PASS |
| 占用率 | 43.75% | 43.75% | ✅ PASS |
| 冻结库位数量 | 0 个 | 0 个 | ✅ PASS |
| 危险品占比体积 | 28 m³ | 28 m³ | ✅ PASS |

**空库区（zone_empty）验证 🔺 新增：**

| 测试项 | 预期值 | 实际值 | 状态 |
|--------|--------|--------|------|
| 总容量 | 0 m³ | 0 m³ | ✅ PASS |
| 已占用体积 | 0 m³ | 0 m³ | ✅ PASS |
| 占用率 | 0% | 0% | ✅ PASS |
| 冻结库位数量 | 0 个 | 0 个 | ✅ PASS |

**容量为0库区（zone_zero_cap）验证 🔺 新增：**

| 测试项 | 预期值 | 实际值 | 状态 |
|--------|--------|--------|------|
| 总容量 | 0 m³ | 0 m³ | ✅ PASS |
| 已占用体积 | 5 m³ | 5 m³ | ✅ PASS |
| 占用率 | 0%（无NaN） | 0% | ✅ PASS |

---

### 风险测试详情

**原有规则验证：**

| 测试项 | 预期 | 实际 | 状态 |
|--------|------|------|------|
| A库区占用率超过90%? | 否 | 否 | ✅ PASS |
| A1-2-04 冻结库位有出入库标记? | 是 | 是 | ✅ PASS |
| A1-3-01 单库位占用率超过95%? | 是 | 是 | ✅ PASS |
| B1-2-04 货品类型放错库区? | 是 | 是 | ✅ PASS |
| ... | ... | ... | ✅ PASS |

**新增边界规则验证 🔺 新增：**

**容量超限规则：**
| 测试项 | 预期 | 实际 | 状态 |
|--------|------|------|------|
| OVER-1-01: used=15 > capacity=10? | 是 | 是 | ✅ PASS |
| OVER-1-02: used=8 <= capacity=10? | 否 | 否 | ✅ PASS |
| ZERO-1-02: capacity=0, used=5? | 是 | 是 | ✅ PASS |

**货品类型异常规则：**
| 测试项 | 预期 | 实际 | 状态 |
|--------|------|------|------|
| UNKNOWN-1-01: 类型="未知类型"? | 是 | 是 | ✅ PASS |
| UNKNOWN-1-02: 类型=null（空库位）? | 否 | 否 | ✅ PASS |
| UNKNOWN-1-03: 类型=""（空字符串）? | 是 | 是 | ✅ PASS |

**冻结库位有货规则：**
| 测试项 | 预期 | 实际 | 状态 |
|--------|------|------|------|
| FROZEN-1-01: isFrozen=true, used=5? | 是 | 是 | ✅ PASS |
| FROZEN-1-02: isFrozen=true, used=0? | 否 | 否 | ✅ PASS |

**边界值规则（90%、95%）：**
| 测试项 | 预期 | 实际 | 状态 |
|--------|------|------|------|
| 库区占用率刚好90% - 算高占用? | 否 | 否 | ✅ PASS |
| 库区占用率91% - 算高占用? | 是 | 是 | ✅ PASS |
| 单库位占用率刚好95% - 算高占用? | 否 | 否 | ✅ PASS |
| 单库位占用率96% - 算高占用? | 是 | 是 | ✅ PASS |

---

## 附录：配置常量定义

### RISK_CONFIG（app.js 和 test_runner_v2.html 中）

```javascript
const RISK_CONFIG = {
    zoneHighUtilizationThreshold: 90,      // 库区高占用阈值
    zoneHighUtilizationOperator: '>',       // 操作符：> 表示超过才触发
    slotHighUtilizationThreshold: 95,       // 单库位高占用阈值
    slotHighUtilizationOperator: '>',       // 操作符：> 表示超过才触发
    knownProductTypes: ['干货', '普通', '冷链', '危险品']  // 已知货品类型
};
```

### 边界值含义说明

| 配置项 | 值 | 含义 |
|--------|-----|------|
| `zoneHighUtilizationOperator: '>'` | `>` | 占用率 **> 90%** 才算，刚好90%不算 |
| `slotHighUtilizationOperator: '>'` | `>` | 占用率 **> 95%** 才算，刚好95%不算 |

如果需要改为"大于等于"触发，只需修改操作符为 `'>='`。

---

## 附录：示例数据速查表

### 各库区核心指标

| 指标 | A库区 | B库区 | C库区 | 空库区 | capacity=0库区 |
|------|-------|-------|-------|--------|----------------|
| 总容量 | 240 m³ | 144 m³ | 64 m³ | 0 m³ | 0 m³ |
| 已占用 | 124 m³ | 83 m³ | 28 m³ | 0 m³ | 5 m³ |
| 占用率 | 51.67% | 57.64% | 43.75% | 0% | 0% |
| 冻结库位 | 2 个 | 1 个 | 0 个 | 0 个 | 0 个 |
| 库位总数 | 24 个 | 12 个 | 8 个 | 0 个 | 2 个 |

### 风险点速查（示例数据中）

| 风险类型 | 涉及库位 | 说明 |
|----------|----------|------|
| 冻结库位有出入库标记 | A1-2-04 | isFrozen=true, hasInOutMark=true |
| 货品类型不匹配 | B1-2-04 | 普通货品放冷链库区 |
| 单库位高占用 | A1-3-01 | 10/10=100% |
| 单库位高占用 | B1-3-01 | 12/12=100% |
| 容量超限 | OVER-1-01 | 15/10（used>capacity） |
| 容量超限 | ZERO-1-02 | 5/0（capacity=0, used>0） |
| 货品类型异常 | UNKNOWN-1-01 | 类型="未知类型" |
| 货品类型异常 | UNKNOWN-1-03 | 类型=""（空字符串） |
| 冻结库位有货 | FROZEN-1-01 | isFrozen=true, used=5>0 |

---

## 后续计划

- [ ] 添加筛选功能（按库区、货品类型、冻结状态等）
- [ ] 补充自动化测试
- [ ] 支持数据导入/导出
- [ ] 添加库位编辑功能
