[English README](README-EN.md)

# 嘉立创EDA专业版网表格式

本仓库提供嘉立创EDA专业版（EasyEDA Pro）原理图网表文件（`.enet`）的格式规范说明与示例文件。

## 文件说明

| 文件 | 说明 |
|------|------|
| [easyeda-pro-netlist-format.md](easyeda-pro-netlist-format.md) | 网表格式规范（中文） |
| [easyeda-pro-netlist-format-en.md](easyeda-pro-netlist-format-en.md) | 网表格式规范（English） |
| [example/easyeda-pro-netlist-example-lite.enet](example/easyeda-pro-netlist-example-lite.enet) | 简单示例网表（3个元器件） |
| [example/easyeda-pro-netlist-example-complex.enet](example/easyeda-pro-netlist-example-complex.enet) | 复杂示例网表（496个元器件，RK3566开发板） |

## 格式概要

`.enet` 文件为 JSON 格式，包含以下顶层字段：

- **version** — 格式版本号（当前 `2.0.0`）
- **components** — 元器件集合，包含属性和引脚网络连接
- **designRule** — 设计规则（走线物理规则、网络规则）
- **differentialPair** — 差分对定义
- **netClass** — 网络类定义
- **equalLengthNetGroup** — 等长网络组定义

详细字段说明请参阅 [格式规范文档](easyeda-pro-netlist-format.md)。

## 验证工具

使用 `enet-format-verify.mjs` 脚本可以检测 `.enet` 文件是否符合格式规范，并输出详细错误报告。

### 前置条件

- [Node.js](https://nodejs.org/) >= 14

### 使用方法

```bash
node enet-format-verify.mjs <file.enet>
```

### 示例

```bash
# 验证示例文件
node enet-format-verify.mjs example/easyeda-pro-netlist-example-lite.enet

# 验证自己的网表文件
node enet-format-verify.mjs path/to/your-netlist.enet
```

### 输出说明

验证通过时输出统计摘要：

```
Validating: example/easyeda-pro-netlist-example-lite.enet

Result: PASS

Summary:
  Components: 3
  Nets: 3
  Track physics rules: 2
```

验证失败时输出错误列表，包含具体路径定位：

```
Validating: bad-netlist.enet

Result: FAIL (2 errors)

Errors:
  [components.gge1.props.Designator] missing required property "Designator"
  [designRule.trackPhysics.rule1.strokeValue.common] min (0.5) > default (0.2)
```

## 相关链接

- [嘉立创EDA专业版](https://pro.easyeda.com/)
- [嘉立创EDA专业版文档](https://prodocs.easyeda.com/)

