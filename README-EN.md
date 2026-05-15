[中文 README](README.md)

# EasyEDA Pro Netlist Format

This repository provides the format specification and sample files for EasyEDA Pro schematic netlist files (`.enet`).

## Files

| File | Description |
|------|-------------|
| [easyeda-pro-netlist-format-en.md](easyeda-pro-netlist-format-en.md) | Netlist format specification (English) |
| [easyeda-pro-netlist-format.md](easyeda-pro-netlist-format.md) | Netlist format specification (中文) |
| [sample/easyeda-pro-netlist-sample-lite.enet](sample/easyeda-pro-netlist-sample-lite.enet) | Simple sample netlist (3 components) |
| [sample/easyeda-pro-netlist-sample-complex.enet](sample/easyeda-pro-netlist-sample-complex.enet) | Complex sample netlist (496 components, RK3566 dev board) |

## Format Summary

The `.enet` file is JSON-based and contains the following top-level fields:

- **version** — Format version (currently `2.0.0`)
- **components** — Component collection with properties and pin-net connections
- **designRule** — Design rules (track physics, net rules)
- **differentialPair** — Differential pair definitions
- **netClass** — Net class definitions
- **equalLengthNetGroup** — Equal-length net group definitions

See the [format specification](easyeda-pro-netlist-format-en.md) for detailed field descriptions.

## Links

- [EasyEDA Pro](https://pro.easyeda.com/)
- [EasyEDA Documentation](https://prodocs.easyeda.com/)
