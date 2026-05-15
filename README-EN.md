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

## Links

- [EasyEDA Pro](https://pro.easyeda.com/)
- [EasyEDA Documentation](https://prodocs.easyeda.com/)
