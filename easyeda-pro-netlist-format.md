# 嘉立创EDA专业版网表格式规范 (.enet)

## 概述

`.enet` 文件是嘉立创EDA专业版（EasyEDA Pro）原理图导出的网表文件格式，采用 JSON 结构，包含元器件信息、引脚网络连接、设计规则、差分对、网络类和等长组等完整的电路网表数据。

## 文件结构

```json
{
    "version": "2.0.0",
    "components": { ... },
    "designRule": { ... },
    "differentialPair": { ... },
    "netClass": { ... },
    "equalLengthNetGroup": { ... }
}
```

## 顶层字段说明

| 字段 | 类型 | 说明 |
|------|------|------|
| `version` | string | 网表格式版本号，当前为 `"2.0.0"` |
| `components` | object | 元器件集合，键为元器件唯一ID |
| `designRule` | object | 设计规则，包含走线物理规则和网络规则 |
| `differentialPair` | object | 差分对定义 |
| `netClass` | object | 网络类定义 |
| `equalLengthNetGroup` | object | 等长网络组定义 |

---

## components（元器件）

`components` 是一个对象，键为元器件的唯一标识符（如 `"gge1"`、`"gge305"`），值为元器件对象。

### 元器件对象结构

```json
{
    "props": { ... },
    "pinInfoMap": { ... }
}
```

### props（元器件属性）

元器件属性为键值对形式，所有值均为字符串类型。以下为核心属性字段：

| 属性名 | 说明 | 示例 |
|--------|------|------|
| `Unique ID` | 元器件唯一标识符 | `"gge1"` |
| `Designator` | 位号 | `"R1"`、`"U2"`、`"C1"` |
| `Value` | 元器件值 | `"10K"`、`"10uF"` |
| `Name` | 显示名称，支持引用表达式 | `"={Value}"` |
| `Symbol` | 原理图符号ID | `"3e63f2ea70e34886"` |
| `Device` | 器件ID | `"3e3f04fda5fb7bbf"` |
| `Footprint` | 封装ID | `"1f3de8432ab794cb"` |
| `DeviceName` | 器件名称 | `"Res_0603"` |
| `FootprintName` | 封装名称 | `"R0603"` |
| `Add into BOM` | 是否加入BOM | `"yes"` / `"no"` |
| `Convert to PCB` | 是否转换到PCB | `"yes"` / `"no"` |
| `Description` | 元器件描述 | |
| `Supplier Footprint` | 供应商封装描述 | `"0603"` |
| `3D Model` | 3D模型ID | |
| `3D Model Title` | 3D模型名称 | `"R0603"` |
| `3D Model Transform` | 3D模型变换参数 | `"31.8897,63.7794,0,90,0,0,0,0,0"` |
| `Multi-Part Group` | 多部件分组标识（多Part器件） | |
| `Reuse Block` | 复用块标识 | |
| `Group ID` | 分组ID | |
| `Channel ID` | 通道ID | `"$1I2"` |
| `NO_CONNECT` | 是否存在未连接引脚 | `"yes"` |

#### 供应商相关属性

| 属性名 | 说明 | 示例 |
|--------|------|------|
| `Supplier` | 供应商名称 | `"LCSC"` |
| `Supplier Part` | 供应商料号 | `"C307423"` |
| `Manufacturer` | 制造商名称 | `"SAMSUNG"` |
| `Manufacturer Part` | 制造商料号 | `"CL05A475MQ5NRNC"` |
| `JLCPCB Part Class` | 嘉立创SMT贴片分类 | `"Extended Part"` |
| `LCSC Part Name` | 立创商城器件名称 | |

#### 仿真相关属性

| 属性名 | 说明 |
|--------|------|
| `Sim Model` | 仿真模型 |
| `Sim Model Title` | 仿真模型名称 |
| `Sim Model Path` | 仿真模型路径 |
| `NGSpice Model` | NGSpice模型 |
| `NGSpice Model Title` | NGSpice模型名称 |
| `NGspice Model Path` | NGSpice模型路径 |

#### 器件参数属性（可选，因器件类型而异）

不同类型的元器件可能包含特定的参数属性，例如：

- 电阻：`Tolerance`（容差）、`Temperature Coefficient`（温度系数）
- 电容：`Voltage Rated`（额定电压）、`Tolerance`
- 电感：`Saturation Current (Isat)`、`DC Resistance (DCR)`
- MOSFET：`Drain Source Voltage (Vdss)`、`Continuous Drain Current (Id)`、`Drain Source On Resistance (RDS(on)@Vgs,Id)`
- 晶振：`Frequency Tolerance`、`Load Capacitance`
- 连接器：`Number of Contacts`、`Pitch`、`Gender`

这些属性来源于器件数据库，不同器件类型的可用属性不同。

---

### pinInfoMap（引脚信息）

`pinInfoMap` 是一个对象，键为引脚标识符，值为引脚信息对象。

#### 引脚信息对象结构

```json
{
    "name": "VDD_CPU_1",
    "number": "1C12",
    "net": "VDD_CPU",
    "props": {
        "Pin Number": "1C12"
    }
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `name` | string | 引脚名称 |
| `number` | string | 引脚编号（与键相同） |
| `net` | string | 该引脚连接的网络名称，空字符串表示未连接 |
| `props` | object | 引脚属性，通常包含 `"Pin Number"` |

#### 网络命名规则

- 用户命名网络：如 `"VCC"`、`"GND"`、`"+12V"`、`"EDP_TX_D0P"`
- 自动生成网络：以 `$` 开头，格式为 `$<页面编号>N<序号>`，如 `"$1N2"`、`"$10N639"`
- 空字符串 `""` 表示引脚未连接（NC）

---

## designRule（设计规则）

### 结构

```json
{
    "designRule": {
        "trackPhysics": { ... },
        "netRule": { ... }
    }
}
```

### trackPhysics（走线物理规则）

定义不同铜厚条件下的走线宽度规则。

```json
{
    "copperThickness1oz": {
        "name": "copperThickness1oz",
        "isDefault": true,
        "unit": "mm",
        "strokeValue": {
            "common": {
                "min": 0.127,
                "max": 2.54,
                "default": 0.254
            }
        }
    }
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `name` | string | 规则名称 |
| `isDefault` | boolean | 是否为默认规则 |
| `unit` | string | 单位（`"mm"`） |
| `strokeValue` | object | 走线宽度值 |
| `strokeValue.common.min` | number | 最小走线宽度 |
| `strokeValue.common.max` | number | 最大走线宽度 |
| `strokeValue.common.default` | number | 默认走线宽度 |

### netRule（网络规则）

为每个网络指定适用的设计规则。

```json
{
    "VCC": {
        "net": "VCC",
        "ruleMap": {
            "TrackPhysics": ""
        }
    }
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `net` | string | 网络名称 |
| `ruleMap` | object | 规则映射，键为规则类型，值为规则名称（空字符串表示使用默认规则） |

---

## differentialPair（差分对）

定义原理图中的差分对信号。键为差分对名称，值为差分对配置对象。

当原理图中未定义差分对时，该字段为空对象 `{}`。

---

## netClass（网络类）

定义网络分类，用于对网络进行分组管理和统一设置规则。键为网络类名称，值为网络类配置对象。

当原理图中未定义网络类时，该字段为空对象 `{}`。

---

## equalLengthNetGroup（等长网络组）

定义需要等长约束的网络组，用于高速信号的等长布线。键为等长组名称，值为等长组配置对象。

当原理图中未定义等长组时，该字段为空对象 `{}`。

---

## 完整示例（简化版）

```json
{
    "version": "2.0.0",
    "components": {
        "gge1": {
            "props": {
                "Unique ID": "gge1",
                "Add into BOM": "yes",
                "Convert to PCB": "yes",
                "Designator": "R1",
                "Symbol": "3e63f2ea70e34886",
                "Device": "3e3f04fda5fb7bbf",
                "Footprint": "1f3de8432ab794cb",
                "Value": "10K",
                "Name": "={Value}",
                "DeviceName": "Res_0603",
                "FootprintName": "R0603",
                "Channel ID": "$1I2"
            },
            "pinInfoMap": {
                "1": {
                    "name": "1",
                    "number": "1",
                    "net": "$1N2",
                    "props": {
                        "Pin Number": "1"
                    }
                },
                "2": {
                    "name": "2",
                    "number": "2",
                    "net": "VCC",
                    "props": {
                        "Pin Number": "2"
                    }
                }
            }
        }
    },
    "designRule": {
        "trackPhysics": {
            "copperThickness1oz": {
                "name": "copperThickness1oz",
                "isDefault": true,
                "unit": "mm",
                "strokeValue": {
                    "common": {
                        "min": 0.127,
                        "max": 2.54,
                        "default": 0.254
                    }
                }
            }
        },
        "netRule": {
            "VCC": {
                "net": "VCC",
                "ruleMap": {
                    "TrackPhysics": ""
                }
            }
        }
    },
    "differentialPair": {},
    "netClass": {},
    "equalLengthNetGroup": {}
}
```
