[中文 README](README.md)

# EasyEDA Pro Netlist Format

This repository provides the format specification and example files for EasyEDA Pro schematic netlist files (`.enet`).

## Files

| File | Description |
|------|-------------|
| [easyeda-pro-netlist-format-en.md](easyeda-pro-netlist-format-en.md) | Netlist format specification (English) |
| [easyeda-pro-netlist-format.md](easyeda-pro-netlist-format.md) | Netlist format specification (中文) |
| [example/easyeda-pro-netlist-example-lite.enet](example/easyeda-pro-netlist-example-lite.enet) | Simple example netlist (3 components) |
| [example/easyeda-pro-netlist-example-complex.enet](example/easyeda-pro-netlist-example-complex.enet) | Complex example netlist (496 components, RK3566 dev board) |

## Format Summary

The `.enet` file is JSON-based and contains the following top-level fields:

- **version** — Format version (currently `2.0.0`)
- **components** — Component collection with properties and pin-net connections
- **designRule** — Design rules (track physics, net rules)
- **differentialPair** — Differential pair definitions
- **netClass** — Net class definitions
- **equalLengthNetGroup** — Equal-length net group definitions

See the [format specification](easyeda-pro-netlist-format-en.md) for detailed field descriptions.

## Validation Tool

Use the `enet-format-verify.mjs` script to check whether an `.enet` file conforms to the format specification, with detailed error reporting.

### Prerequisites

- [Node.js](https://nodejs.org/) >= 14

### Usage

```bash
node enet-format-verify.mjs <file.enet>
```

### Examples

```bash
# Validate an example file
node enet-format-verify.mjs example/easyeda-pro-netlist-example-lite.enet

# Validate your own netlist file
node enet-format-verify.mjs path/to/your-netlist.enet
```

### Output

On success, a summary is printed:

```
Validating: example/easyeda-pro-netlist-example-lite.enet

Result: PASS

Summary:
  Components: 3
  Nets: 3
  Track physics rules: 2
```

On failure, errors are listed with path locations:

```
Validating: bad-netlist.enet

Result: FAIL (2 errors)

Errors:
  [components.gge1.props.Designator] missing required property "Designator"
  [designRule.trackPhysics.rule1.strokeValue.common] min (0.5) > default (0.2)
```

## Links

- [EasyEDA Pro](https://pro.easyeda.com/)
- [EasyEDA Documentation](https://prodocs.easyeda.com/)
