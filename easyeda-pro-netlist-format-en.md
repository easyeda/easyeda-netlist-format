# EasyEDA Pro Netlist Format Specification (.enet)

## Overview

The `.enet` file is the netlist format exported from EasyEDA Pro schematics. It uses a JSON structure containing component information, pin-net connections, design rules, differential pairs, net classes, and equal-length groups.

## File Structure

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

## Top-Level Fields

| Field | Type | Description |
|-------|------|-------------|
| `version` | string | Netlist format version, currently `"2.0.0"` |
| `components` | object | Component collection, keyed by unique component ID |
| `designRule` | object | Design rules including track physics and net rules |
| `differentialPair` | object | Differential pair definitions |
| `netClass` | object | Net class definitions |
| `equalLengthNetGroup` | object | Equal-length net group definitions |

---

## components

`components` is an object where each key is a unique component identifier (e.g., `"gge1"`, `"gge305"`) and each value is a component object.

### Component Object Structure

```json
{
    "props": { ... },
    "pinInfoMap": { ... }
}
```

### props (Component Properties)

Component properties are key-value pairs with all values as strings. Below are the core property fields:

| Property | Description | Example |
|----------|-------------|---------|
| `Unique ID` | Unique component identifier | `"gge1"` |
| `Designator` | Reference designator | `"R1"`, `"U2"`, `"C1"` |
| `Value` | Component value | `"10K"`, `"10uF"` |
| `Name` | Display name, supports expression references | `"={Value}"` |
| `Symbol` | Schematic symbol ID | `"3e63f2ea70e34886"` |
| `Device` | Device ID | `"3e3f04fda5fb7bbf"` |
| `Footprint` | Footprint ID | `"1f3de8432ab794cb"` |
| `DeviceName` | Device name | `"Res_0603"` |
| `FootprintName` | Footprint name | `"R0603"` |
| `Add into BOM` | Whether to include in BOM | `"yes"` / `"no"` |
| `Convert to PCB` | Whether to transfer to PCB | `"yes"` / `"no"` |
| `Description` | Component description | |
| `Supplier Footprint` | Supplier footprint description | `"0603"` |
| `3D Model` | 3D model ID | |
| `3D Model Title` | 3D model name | `"R0603"` |
| `3D Model Transform` | 3D model transform parameters | `"31.8897,63.7794,0,90,0,0,0,0,0"` |
| `Multi-Part Group` | Multi-part group identifier (for multi-part components) | |
| `Reuse Block` | Reuse block identifier | |
| `Group ID` | Group ID | |
| `Channel ID` | Channel ID | `"$1I2"` |
| `NO_CONNECT` | Whether the component has unconnected pins | `"yes"` |

#### Supplier Properties

| Property | Description | Example |
|----------|-------------|---------|
| `Supplier` | Supplier name | `"LCSC"` |
| `Supplier Part` | Supplier part number | `"C307423"` |
| `Manufacturer` | Manufacturer name | `"SAMSUNG"` |
| `Manufacturer Part` | Manufacturer part number | `"CL05A475MQ5NRNC"` |
| `JLCPCB Part Class` | JLCPCB SMT part classification | `"Extended Part"` |
| `LCSC Part Name` | LCSC part name | |

#### Simulation Properties

| Property | Description |
|----------|-------------|
| `Sim Model` | Simulation model |
| `Sim Model Title` | Simulation model name |
| `Sim Model Path` | Simulation model path |
| `NGSpice Model` | NGSpice model |
| `NGSpice Model Title` | NGSpice model name |
| `NGspice Model Path` | NGSpice model path |

#### Device-Specific Parameter Properties (Optional)

Different component types may include specific parameter properties, for example:

- Resistors: `Tolerance`, `Temperature Coefficient`
- Capacitors: `Voltage Rated`, `Tolerance`
- Inductors: `Saturation Current (Isat)`, `DC Resistance (DCR)`
- MOSFETs: `Drain Source Voltage (Vdss)`, `Continuous Drain Current (Id)`, `Drain Source On Resistance (RDS(on)@Vgs,Id)`
- Crystals: `Frequency Tolerance`, `Load Capacitance`
- Connectors: `Number of Contacts`, `Pitch`, `Gender`

These properties come from the device database and vary by component type.

---

### pinInfoMap (Pin Information)

`pinInfoMap` is an object where each key is a pin identifier and each value is a pin information object.

#### Pin Information Object Structure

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

| Field | Type | Description |
|-------|------|-------------|
| `name` | string | Pin name |
| `number` | string | Pin number (same as the key) |
| `net` | string | Net name connected to this pin; empty string means unconnected |
| `props` | object | Pin properties, typically contains `"Pin Number"` |

#### Net Naming Conventions

- User-defined nets: e.g., `"VCC"`, `"GND"`, `"+12V"`, `"EDP_TX_D0P"`
- Auto-generated nets: prefixed with `$`, format `$<sheet_number>N<sequence>`, e.g., `"$1N2"`, `"$10N639"`
- Empty string `""` indicates an unconnected pin (NC)

---

## designRule (Design Rules)

### Structure

```json
{
    "designRule": {
        "trackPhysics": { ... },
        "netRule": { ... }
    }
}
```

### trackPhysics (Track Physics Rules)

Defines track width rules under different copper thickness conditions.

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

| Field | Type | Description |
|-------|------|-------------|
| `name` | string | Rule name |
| `isDefault` | boolean | Whether this is the default rule |
| `unit` | string | Unit (`"mm"`) |
| `strokeValue` | object | Track width values |
| `strokeValue.common.min` | number | Minimum track width |
| `strokeValue.common.max` | number | Maximum track width |
| `strokeValue.common.default` | number | Default track width |

### netRule (Net Rules)

Specifies which design rules apply to each net.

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

| Field | Type | Description |
|-------|------|-------------|
| `net` | string | Net name |
| `ruleMap` | object | Rule mapping; key is rule type, value is rule name (empty string means use default rule) |

---

## differentialPair (Differential Pairs)

Defines differential pair signals in the schematic. Keys are differential pair names, values are differential pair configuration objects.

When no differential pairs are defined, this field is an empty object `{}`.

---

## netClass (Net Classes)

Defines net classifications for grouping nets and applying unified rules. Keys are net class names, values are net class configuration objects.

When no net classes are defined, this field is an empty object `{}`.

---

## equalLengthNetGroup (Equal-Length Net Groups)

Defines net groups with length-matching constraints for high-speed signal routing. Keys are group names, values are group configuration objects.

When no equal-length groups are defined, this field is an empty object `{}`.

---

## Complete Example (Simplified)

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
