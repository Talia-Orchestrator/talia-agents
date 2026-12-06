'use strict';
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..', 'packages');
const dirs = fs.readdirSync(root).filter(name => fs.statSync(path.join(root, name)).isDirectory()).sort();
const canonical = ['app-architetto', 'app-frontend', 'app-backend', 'app-devops', 'app-e2e-tester', 'contentwriter', 'deepresearcher', 'ecommerce-researcher', 'imagestudio', 'officeworker', 'pptmaker', 'productdeveloper', 'seogeoagent', 'uidesigner', 'videostudio'];
test('source keeps all legacy agents while including the published development team specialists', () => {
  assert.equal(dirs.length, 25);
  for (const name of [...canonical, 'assistant', 'general-researcher']) assert.ok(dirs.includes(name));
  const ids = new Set();
  for (const dir of dirs) {
    const metadata = JSON.parse(fs.readFileSync(path.join(root, dir, 'talia-extension.json'), 'utf8'));
    const agent = JSON.parse(fs.readFileSync(path.join(root, dir, 'agent.json'), 'utf8'));
    assert.equal(metadata.kind, 'agent');
    assert.equal(metadata.publisher, 'talia-agents');
    assert.ok(metadata.id.startsWith('talia-agents/'));
    assert.equal(ids.has(metadata.id), false);
    ids.add(metadata.id);
    assert.ok(Array.isArray(agent.skill_list));
    assert.ok(fs.statSync(path.join(root, dir, 'LICENSE')).isFile());
    assert.ok(fs.statSync(path.join(root, dir, 'NOTICE')).isFile());
  }
  assert.ok(fs.existsSync(path.join(root, 'ecommerceresearcher', 'agent.json')));
  assert.ok(fs.existsSync(path.join(root, 'ecommerce-researcher', 'agent.json')));
});


test('UIDesigner declares its shared Impeccable dependency with matching versions', () => {
  const dir = path.join(root, 'uidesigner');
  const metadata = JSON.parse(fs.readFileSync(path.join(dir, 'talia-extension.json'), 'utf8'));
  const agent = JSON.parse(fs.readFileSync(path.join(dir, 'agent.json'), 'utf8'));
  assert.equal(metadata.version, agent.version);
  assert.ok(agent.skill_list.includes('talia-skills/impeccable-ui'));
  assert.ok(metadata.dependencies.some(item => item.kind === 'skill' && item.id === 'talia-skills/impeccable-ui'));
});

test('Security Engineer declares its IT/security skills, category and authorized scope', () => {
  const dir = path.join(root, 'security-engineer');
  const metadata = JSON.parse(fs.readFileSync(path.join(dir, 'talia-extension.json'), 'utf8'));
  const agent = JSON.parse(fs.readFileSync(path.join(dir, 'agent.json'), 'utf8'));
  const skills = ['security-threat-modeling', 'security-code-review', 'security-dependency-audit', 'security-pentest', 'security-reporting'].map(id => `talia-skills/${id}`);
  assert.equal(metadata.version, agent.version);
  assert.equal(metadata.category, 'it-security');
  assert.equal(agent.category, 'it-security');
  for (const id of [...skills, 'talia-skills/deliverable-review']) {
    assert.ok(agent.skill_list.includes(id), id);
    assert.ok(metadata.dependencies.some(item => item.kind === 'skill' && item.id === id), id);
  }
  assert.equal(agent.skill_list.length, metadata.dependencies.length);
  // Il perimetro autorizzato precede ogni fase operativa del workflow.
  assert.ok(agent.workflow.startsWith('### 0. Perimetro autorizzato'));
  assert.match(agent.workflow, /senza limiti artificiali/);
  assert.match(agent.workflow, /verifica titolarità o autorizzazione scritta/);
  assert.match(agent.workflow, /Mai tecniche distruttive, denial of service, attacchi di massa/);
  assert.ok(fs.statSync(path.join(dir, 'README.md')).isFile());
});
