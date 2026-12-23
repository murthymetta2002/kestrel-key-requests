const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const script=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
const nodes=new Map();
function el(id){if(!nodes.has(id))nodes.set(id,{id,value:'',textContent:'',innerHTML:'',checked:false,style:{},dataset:{},validation:'',classList:{toggle(){}},addEventListener(){},setCustomValidity(v){this.validation=v},reportValidity(){},focus(){}});return nodes.get(id)}
const ctx={document:{getElementById:el,querySelectorAll:()=>[]},window:{scrollTo(){}},console};vm.createContext(ctx);vm.runInContext(script,ctx);const run=s=>vm.runInContext(s,ctx);
function role(name){run(`setRole('${name}')`)}
function submit(i){role('requester');run(`loadCase(${i})`);el('form').onsubmit({preventDefault(){}});el('submitDraft').onclick()}
function review(){role('admin');run('renderDetail()');el('reason').value='Reviewed and decided.'}
function matching(choice='Separate key justified'){el('duplicateOutcome').value=choice;el('matchReason').value='Separate purpose or integration confirmed.'}
// Routine request, explicit review, then owner confirmation.
submit(0);assert.equal(run('state.request.status'),'Awaiting review');assert.match(el('statusBody').innerHTML,/Manager notification \(simulated\)/);review();matching();el('approve').onclick();assert.equal(run('state.request.status'),'Approved');role('requester');el('confirmWorking').onclick();assert.equal(run('state.working'),true);
// Broad access cannot be approved until Security records a review.
submit(1);review();el('approve').onclick();assert.match(el('reviewError').textContent,/security review/i);role('security');el('securityNote').value='Admin access appears broader than needed.';el('recordSecurity').onclick();assert.equal(run('state.securityReview.status'),'Reviewed');review();el('reason').value='Use read-only permissions.';el('changes').onclick();assert.equal(run('state.request.status'),'Changes requested');role('requester');el('editRequest').onclick();el('permissions').value='Read release notes';el('risk').value='Routine';el('form').onsubmit({preventDefault(){}});el('submitDraft').onclick();assert.equal(run('state.request.permissions'),'Read release notes');review();matching();el('approve').onclick();assert.equal(run('state.request.status'),'Approved');assert.match(el('statusBody').innerHTML,/Use read-only permissions/);
// Duplicate case records a specific outcome.
submit(2);review();matching('Needs investigation');el('approve').onclick();assert.match(el('reviewError').textContent,/Investigation/);matching('Existing integration fits');el('approve').onclick();assert.equal(run('state.request.status'),'Existing integration recommended');
// Urgent case records IT escalation and Security follow-up.
submit(3);review();el('escalate').onclick();assert.equal(run('state.escalated'),true);assert.match(JSON.stringify(run('state.history')),/IT escalation \(simulated\)/);matching();el('approve').onclick();assert.equal(run('state.followup'),'Pending');role('security');el('followupNote').value='Temporary access reviewed.';el('completeFollowup').onclick();assert.equal(run('state.followup'),'Complete');
// Ownership transfer and the owner/admin split for turn-off.
role('admin');el('newOwner').value='Maya';el('newFallback').value='Platform';el('transferReason').value='Handoff';el('transferButton').onclick();assert.equal(run("records.find(x=>x.id==='K03').owner"),'Maya');assert.match(el('transferHistory').innerHTML,/Handoff/);
role('requester');assert.equal(el('startRetire').disabled,false);assert.equal(el('retireButton').disabled,true);el('retireRequest').value='Replaced';el('startRetire').onclick();role('admin');assert.equal(el('startRetire').disabled,true);assert.equal(el('retireButton').disabled,false);el('retireButton').onclick();assert.match(el('retireResult').textContent,/dependency check/);el('checkDependency').checked=true;el('retireReason').value='Replacement validated';el('retireButton').onclick();assert.equal(run('state.retirement.status'),'Disabled (simulated)');
assert.equal(run("isBroad('Routine','Admin across repositories')"),true);assert.equal(run("matchesFor('Slack').length"),2);
console.log('Passed: three role views, four scenarios, security review, notifications, ownership and retirement.');
