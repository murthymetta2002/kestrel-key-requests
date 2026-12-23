const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const html = fs.readFileSync('index.html', 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const elements = new Map();
const el = id => {
  if (!elements.has(id)) elements.set(id, {
    id, value: '', textContent: '', innerHTML: '', checked: false, dataset: {},
    classList: {toggle() {}}, addEventListener() {}, setCustomValidity(s) {this.validation = s;},
    reportValidity() {}, focus() {}
  });
  return elements.get(id);
};
const context = {document:{getElementById:el, querySelectorAll:()=>[]},window:{scrollTo(){}}, console};
vm.createContext(context);
vm.runInContext(script, context);
const run = expr => vm.runInContext(expr, context);
function submit(i) { run(`loadCase(${i})`); el('form').onsubmit({preventDefault(){}}); }
function reason(s = 'Reviewed with the owner.') {el('reason').value = s;}

submit(0); assert.match(el('statusBody').innerHTML, /Awaiting review/);
run('renderDetail()'); reason(); el('matchesReviewed').checked = true; el('matchReason').value = 'Existing records do not cover this regional dashboard.'; el('approve').onclick();
assert.match(el('statusBody').innerHTML, /Approved/);
run('loadCase(3)'); el('context').value=''; el('form').onsubmit({preventDefault(){}});
assert.equal(run('submitted.id'), 'R01');
assert.match(el('context').validation, /incident context/i);
run('loadCase(0)'); assert.equal(el('context').validation, '');

submit(1); run('renderDetail()'); reason(); el('approve').onclick();
assert.match(el('reviewError').textContent, /security review/i);
el('securityReviewed').checked = true; el('approve').onclick();
el('matchesReviewed').checked = false; el('approve').onclick();
assert.match(el('reviewError').textContent, /related records/i);
el('matchesReviewed').checked = true; el('matchReason').value = 'Current key serves a different reporting integration.'; el('approve').onclick();
assert.match(el('statusBody').innerHTML, /Approved/);

submit(2); run('renderDetail()'); reason(); el('matchesReviewed').checked = false; el('approve').onclick();
assert.match(el('reviewError').textContent, /related records/i);
el('changes').onclick(); assert.match(el('statusBody').innerHTML, /Changes requested/);

submit(3); run('renderDetail()'); assert.match(el('detail').innerHTML, /Urgent production request/);
reason('Need a different permission.'); el('decline').onclick(); assert.match(el('statusBody').innerHTML, /Declined/);

el('checkDependency').checked = false; el('retireReason').value = ''; el('retireButton').onclick();
assert.match(el('retireResult').textContent, /Confirm the dependency/);
el('checkDependency').checked = true; el('retireReason').value = 'Replacement service confirmed.'; el('retireButton').onclick();
assert.match(el('retireResult').textContent, /has not been disabled/);
run("loadCase(0)"); el('tool').value = 'Slack'; el('tool').listeners?.input?.();
assert.equal(run("matchesFor('Slack').length"), 2);
assert.equal(run("isBroad('Routine','Admin across repositories')"), true);
assert.equal(run("isBroad('Routine','Read sales records')"), false);
console.log('Workflow checks passed: four requests, approval guards, decisions, and retirement guard.');
