import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const filePath = process.argv[2];
if (!filePath) {
  console.error('Usage: node enet-format-verify.mjs <file.enet>');
  process.exit(1);
}

const errors = [];
function addError(path, message) {
  errors.push({ path, message });
}

let data;
try {
  const raw = readFileSync(resolve(filePath), 'utf-8');
  data = JSON.parse(raw);
} catch (e) {
  if (e.code === 'ENOENT') {
    console.error(`Error: file not found: ${filePath}`);
  } else if (e instanceof SyntaxError) {
    console.error(`Error: invalid JSON - ${e.message}`);
  } else {
    console.error(`Error: ${e.message}`);
  }
  process.exit(1);
}

const TOP_LEVEL_FIELDS = ['version', 'components', 'designRule', 'differentialPair', 'netClass', 'equalLengthNetGroup'];

for (const field of TOP_LEVEL_FIELDS) {
  if (!(field in data)) {
    addError(field, `missing required top-level field "${field}"`);
  }
}

if (typeof data.version === 'string') {
  if (!/^\d+\.\d+\.\d+$/.test(data.version)) {
    addError('version', `invalid version format "${data.version}", expected semver (e.g. "2.0.0")`);
  }
} else if ('version' in data) {
  addError('version', `expected string, got ${typeof data.version}`);
}

const nets = new Set();

if (data.components && typeof data.components === 'object') {
  for (const [compId, comp] of Object.entries(data.components)) {
    const base = `components.${compId}`;

    if (!comp || typeof comp !== 'object') {
      addError(base, 'expected an object');
      continue;
    }

    if (!('props' in comp)) {
      addError(`${base}.props`, 'missing required field "props"');
    } else if (typeof comp.props !== 'object' || comp.props === null) {
      addError(`${base}.props`, 'expected an object');
    } else {
      if (!comp.props['Unique ID']) {
        addError(`${base}.props["Unique ID"]`, 'missing required property "Unique ID"');
      }
      if (!comp.props['Designator']) {
        addError(`${base}.props.Designator`, 'missing required property "Designator"');
      }
    }

    if (!('pinInfoMap' in comp)) {
      addError(`${base}.pinInfoMap`, 'missing required field "pinInfoMap"');
    } else if (typeof comp.pinInfoMap !== 'object' || comp.pinInfoMap === null) {
      addError(`${base}.pinInfoMap`, 'expected an object');
    } else {
      for (const [pinKey, pin] of Object.entries(comp.pinInfoMap)) {
        const pinBase = `${base}.pinInfoMap.${pinKey}`;

        if (!pin || typeof pin !== 'object') {
          addError(pinBase, 'expected an object');
          continue;
        }

        for (const field of ['name', 'number', 'net']) {
          if (!(field in pin)) {
            addError(`${pinBase}.${field}`, `missing required field "${field}"`);
          } else if (typeof pin[field] !== 'string') {
            addError(`${pinBase}.${field}`, `expected string, got ${typeof pin[field]}`);
          }
        }

        if (typeof pin.number === 'string' && pin.number !== pinKey) {
          addError(`${pinBase}.number`, `value "${pin.number}" does not match key "${pinKey}"`);
        }

        if (!('props' in pin)) {
          addError(`${pinBase}.props`, 'missing required field "props"');
        } else if (typeof pin.props !== 'object' || pin.props === null) {
          addError(`${pinBase}.props`, 'expected an object');
        } else if (!('Pin Number' in pin.props)) {
          addError(`${pinBase}.props["Pin Number"]`, 'missing required property "Pin Number"');
        }

        if (typeof pin.net === 'string' && pin.net !== '') {
          nets.add(pin.net);
        }
      }
    }
  }
} else if ('components' in data) {
  addError('components', `expected an object, got ${typeof data.components}`);
}

if (data.designRule && typeof data.designRule === 'object') {
  const dr = data.designRule;

  if (dr.trackPhysics && typeof dr.trackPhysics === 'object') {
    for (const [ruleName, rule] of Object.entries(dr.trackPhysics)) {
      const ruleBase = `designRule.trackPhysics.${ruleName}`;

      if (!rule || typeof rule !== 'object') {
        addError(ruleBase, 'expected an object');
        continue;
      }

      for (const field of ['name', 'isDefault', 'unit', 'strokeValue']) {
        if (!(field in rule)) {
          addError(`${ruleBase}.${field}`, `missing required field "${field}"`);
        }
      }

      if (rule.strokeValue && typeof rule.strokeValue === 'object') {
        const common = rule.strokeValue.common;
        if (!common || typeof common !== 'object') {
          addError(`${ruleBase}.strokeValue.common`, 'missing or invalid "common" object');
        } else {
          for (const field of ['min', 'max', 'default']) {
            if (!(field in common)) {
              addError(`${ruleBase}.strokeValue.common.${field}`, `missing required field "${field}"`);
            } else if (typeof common[field] !== 'number') {
              addError(`${ruleBase}.strokeValue.common.${field}`, `expected number, got ${typeof common[field]}`);
            }
          }
          if (typeof common.min === 'number' && typeof common.max === 'number' && typeof common.default === 'number') {
            if (common.min > common.default) {
              addError(`${ruleBase}.strokeValue.common`, `min (${common.min}) > default (${common.default})`);
            }
            if (common.default > common.max) {
              addError(`${ruleBase}.strokeValue.common`, `default (${common.default}) > max (${common.max})`);
            }
          }
        }
      }
    }
  }

  if (dr.netRule && typeof dr.netRule === 'object') {
    for (const [netName, rule] of Object.entries(dr.netRule)) {
      const ruleBase = `designRule.netRule.${netName}`;

      if (!rule || typeof rule !== 'object') {
        addError(ruleBase, 'expected an object');
        continue;
      }

      if (!('net' in rule)) {
        addError(`${ruleBase}.net`, 'missing required field "net"');
      } else if (rule.net !== netName) {
        addError(`${ruleBase}.net`, `value "${rule.net}" does not match key "${netName}"`);
      }

      if (!('ruleMap' in rule)) {
        addError(`${ruleBase}.ruleMap`, 'missing required field "ruleMap"');
      } else if (typeof rule.ruleMap !== 'object' || rule.ruleMap === null) {
        addError(`${ruleBase}.ruleMap`, 'expected an object');
      }
    }
  }
}

for (const field of ['differentialPair', 'netClass', 'equalLengthNetGroup']) {
  if (field in data && (typeof data[field] !== 'object' || data[field] === null || Array.isArray(data[field]))) {
    addError(field, `expected an object, got ${Array.isArray(data[field]) ? 'array' : typeof data[field]}`);
  }
}

console.log(`\nValidating: ${filePath}\n`);

if (errors.length === 0) {
  const componentCount = data.components ? Object.keys(data.components).length : 0;
  const netCount = nets.size;
  const trackPhysicsCount = data.designRule?.trackPhysics ? Object.keys(data.designRule.trackPhysics).length : 0;

  console.log('Result: PASS');
  console.log(`\nSummary:`);
  console.log(`  Components: ${componentCount}`);
  console.log(`  Nets: ${netCount}`);
  console.log(`  Track physics rules: ${trackPhysicsCount}`);
} else {
  console.log(`Result: FAIL (${errors.length} error${errors.length > 1 ? 's' : ''})\n`);
  console.log('Errors:');
  for (const { path, message } of errors) {
    console.log(`  [${path}] ${message}`);
  }
  process.exit(1);
}
