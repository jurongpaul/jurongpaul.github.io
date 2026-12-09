const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const chinese = document.documentElement.lang === 'zh-Hans';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
$('#yr').textContent = new Date().getFullYear();

/* ---------- text scramble ---------- */
const GLYPHS = '!<>-_\\/[]{}=+*^?#01ABCDEFX';
function scramble(el) {
  if (reduce) return;
  const final = el.dataset.final || (el.dataset.final = el.textContent);
  let frame = 0; const total = 22;
  clearInterval(el._t);
  el._t = setInterval(() => {
    el.textContent = [...final].map((ch, i) => ch === ' ' ? ' ' : (i < frame / total * final.length ? ch : GLYPHS[Math.random() * GLYPHS.length | 0])).join('');
    if (++frame > total) { clearInterval(el._t); el.textContent = final; }
  }, 30);
}

/* ---------- Industry use cases ---------- */
const UC = chinese ? [
  { icon: 'finance', k: '金融服务', d: '加快文档密集、合规要求高的工作流程，关键决定由人员把关。',
    a: [['客户身份核验与开户智能体', '提取并核验客户资料，标记需人工复核的异常项。'], ['合规报告助手', '使用内部数据起草定期报告，并标注来源。'], ['客户服务智能体', '全天候回答来自不同渠道的账户和产品问题。']],
    f: ['开户资料', '提取、核验、标记', '审核更快、更一致'] },
  { icon: 'retail', k: '零售与电商', d: '帮助顾客找到合适的商品，也让团队更准确地了解需求。',
    a: [['购物助手', '回答产品问题，提供对比与推荐。'], ['需求与库存分析助手', '汇总销售数据，提示库存风险。'], ['评论分析智能体', '梳理客户反馈中的常见主题与行动建议。']],
    f: ['客户问题', '搜索商品目录并分析', '帮助顾客做购买决定'] },
  { icon: 'logistics', k: '物流与供应链', d: '减少货运、单据与合作伙伴之间的人工协调。',
    a: [['货运异常智能体', '监控物流信息，在发生延迟时起草通知。'], ['贸易单据处理', '读取发票和运输单据，将关键信息录入系统。'], ['运营报告助手', '自动生成日常运营摘要。']],
    f: ['物流跟踪事件', '识别、排序、通知', '减少遗漏的异常'] },
  { icon: 'health', k: '医疗健康', d: '在医护人员监督下减轻行政负担，让团队有更多时间照护患者。',
    a: [['诊所行政助手', '处理预约咨询、提醒和常规问题。'], ['文档摘要助手', '汇总长篇记录，供具备资质的人员审阅。'], ['流程知识助手', '从内部标准操作流程中查找答案。']],
    f: ['患者咨询', '理解、分流、回复', '减少行政工作'] },
  { icon: 'professional', k: '专业服务', d: '利用机构内部知识辅助调研、起草与审阅。',
    a: [['提案起草智能体', '根据过往项目和模板生成初稿。'], ['合同审阅助手', '提取主要条款，标记与标准条款的差异，供律师审核。'], ['机构知识检索', '从内部文档中检索先例和专业知识。']],
    f: ['客户需求简报', '调研、起草、引用', '更快获得初稿'] },
  { icon: 'manufacturing', k: '制造业', d: '让工作人员及时获得维护、质量管理和采购所需的信息。',
    a: [['设备维护助手', '依据手册与维护记录回答技术人员的问题。'], ['质量报告分析', '从检验和缺陷报告中识别规律。'], ['采购流程智能体', '自动比对报价并处理采购申请中的常规步骤。']],
    f: ['设备故障报告', '诊断、检索、建议', '更快解决问题'] },
] : [
  { icon: 'finance', k: 'Financial Services', d: 'Speed up document-heavy, compliance-sensitive work while keeping people in control of every decision.',
    a: [['KYC & onboarding agent', 'Extracts and checks customer documents, then flags exceptions for review.'], ['Compliance reporting assistant', 'Drafts recurring reports from internal data with cited sources.'], ['Client service agent', 'Answers account and product questions across channels, 24/7.']],
    f: ['Onboarding documents', 'Extract · verify · flag', 'Faster, consistent reviews'] },
  { icon: 'retail', k: 'Retail & E-commerce', d: 'Help customers find the right products and give teams sharper insight into demand.',
    a: [['Shopping assistant', 'Guides customers with product Q&A, comparisons and recommendations.'], ['Demand & inventory insights', 'Summarises sales signals and highlights stock risks.'], ['Review analysis agent', 'Turns customer feedback into themes and actions.']],
    f: ['Customer questions', 'Search catalogue · reason', 'Better buying decisions'] },
  { icon: 'logistics', k: 'Logistics & Supply Chain', d: 'Reduce manual coordination across shipments, documents and partners.',
    a: [['Shipment exception agent', 'Monitors tracking data and drafts updates when delays occur.'], ['Trade document processing', 'Reads invoices and shipping documents into your systems.'], ['Ops reporting assistant', 'Produces daily operations summaries automatically.']],
    f: ['Tracking events', 'Detect · prioritise · notify', 'Fewer missed exceptions'] },
  { icon: 'health', k: 'Healthcare', d: 'Lighten administrative load so staff can spend more time on care — always with clinician oversight.',
    a: [['Clinic admin assistant', 'Handles appointment questions, reminders and routine enquiries.'], ['Document summarisation', 'Summarises long records for review by qualified staff.'], ['SOP knowledge assistant', 'Gives staff instant answers from internal procedures.']],
    f: ['Patient enquiries', 'Understand · route · respond', 'Less admin workload'] },
  { icon: 'professional', k: 'Professional Services', d: 'Put your firm’s knowledge to work on research, drafting and review.',
    a: [['Proposal drafting agent', 'Assembles first drafts from past work and templates.'], ['Contract review assistant', 'Highlights key clauses and deviations for lawyers to check.'], ['Firm knowledge search', 'Finds precedents and expertise across documents.']],
    f: ['Client brief', 'Research · draft · cite', 'Faster first drafts'] },
  { icon: 'manufacturing', k: 'Manufacturing', d: 'Connect maintenance, quality and procurement knowledge to the people who need it.',
    a: [['Maintenance copilot', 'Answers technician questions from manuals and service history.'], ['Quality report analysis', 'Finds patterns across inspection and defect reports.'], ['Procurement workflow agent', 'Automates quote comparison and purchase request steps.']],
    f: ['Machine fault report', 'Diagnose · retrieve · advise', 'Quicker resolution'] },
];
const ICON = {
  finance: '<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  retail: '<path d="M4 7h16l-1.5 12h-13z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
  logistics: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>',
  health: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M9 11h6M12 8v6"/>',
  professional: '<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',
  manufacturing: '<path d="M3 20V9l5 3V9l5 3V6l8 4v10z"/><path d="M7 16h2M12 16h2M17 16h2"/>',
};

const tabsEl = $('#tabs'), ucBody = $('#ucBody'), ind = $('#ind');
let ucIdx = 0;
UC.forEach((u, i) => {
  const b = document.createElement('button'); b.className = 'tab'; b.type = 'button';
  b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[u.icon]}</svg>${u.k}`;
  b.setAttribute('aria-pressed', String(i === 0));
  b.onclick = () => showUC(i);
  tabsEl.appendChild(b);
});
const tabs = () => [...tabsEl.querySelectorAll('.tab')];
function moveInd() { const t = tabs()[ucIdx]; if (!t || !t.offsetWidth) return; ind.style.left = t.offsetLeft + 'px'; ind.style.width = t.offsetWidth + 'px'; }
function renderUC(i) {
  const u = UC[i];
  const [input, agent, outcome] = chinese ? ['输入', '智能体', '结果'] : ['Input', 'Agent', 'Outcome'];
  ucBody.innerHTML = `<div class="uc-text"><h3>${u.k}</h3><p>${u.d}</p>
    <div class="flow"><div><em>${input}</em>${u.f[0]}</div><div class="mid"><em>${agent}</em>${u.f[1]}</div><div><em>${outcome}</em>${u.f[2]}</div></div></div>
    <div class="agents">${u.a.map(([t, s], k) => `<div class="agent" style="transition-delay:${k * 70}ms"><b>${t}</b><span>${s}</span></div>`).join('')}</div>`;
}
let ucBusy = false;
async function showUC(i) {
  tabs().forEach((tab, k) => {
    tab.classList.toggle('on', k === i);
    tab.setAttribute('aria-pressed', String(k === i));
  });
  const changed = i !== ucIdx;
  ucIdx = i; moveInd();
  if (!changed || ucBusy) { if (changed) renderUC(i); return; }
  ucBusy = true;
  ucBody.classList.add('out'); await sleep(reduce ? 0 : 320);
  renderUC(ucIdx); void ucBody.offsetWidth; ucBody.classList.remove('out');
  ucBusy = false;
}
tabsEl.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const n = (ucIdx + (e.key === 'ArrowRight' ? 1 : -1) + UC.length) % UC.length; showUC(n); tabs()[n].focus(); }
});
addEventListener('resize', moveInd);
renderUC(0); tabs()[0].classList.add('on');

/* ---------- Architecture diagram ---------- */
const NODES = {
  input:   { x: 95,  y: 200, t: 'Request',      s: 'INPUT',     h: 'Request & Context', p: 'A user, system event or schedule triggers the agent, along with the context it needs about who is asking and why.', c: ['Chat', 'Email', 'API events', 'Schedules'] },
  planner: { x: 330, y: 200, t: 'Planner',      s: 'LLM CORE',  h: 'Reasoning & Planning', p: 'A large language model breaks the goal into steps, decides which tools to use, and adapts the plan as results come in.', c: ['Task decomposition', 'Reflection', 'Multi-agent'] },
  tools:   { x: 610, y: 62,  t: 'Tools & APIs', s: 'ACT',       h: 'Tools & Integrations', p: 'The agent takes real actions through secure connections to your business systems — not just answers.', c: ['CRM', 'ERP', 'Databases', 'Web search'] },
  memory:  { x: 610, y: 200, t: 'Memory · RAG', s: 'KNOW',      h: 'Memory & Knowledge', p: 'Retrieval-augmented generation grounds answers in your documents and data, with sources the user can check.', c: ['Vector DB', 'Documents', 'Session memory'] },
  guard:   { x: 610, y: 338, t: 'Guardrails',   s: 'CONTROL',   h: 'Guardrails & Oversight', p: 'Policies, permissions and human approval steps keep the agent safe, compliant and on task.', c: ['Access control', 'Approvals', 'Audit logs'] },
  output:  { x: 905, y: 200, t: 'Outcome',      s: 'OUTPUT',    h: 'Outcome & Evaluation', p: 'Results are delivered where work happens, then measured so the agent keeps improving over time.', c: ['Reports', 'Actions', 'Metrics', 'Feedback loop'] },
};
if (chinese) {
  const labels = {
    input:   { t: '请求', s: '输入', h: '请求与上下文', p: '用户、系统事件或定时任务可以触发智能体，同时传入任务所需的上下文。', c: ['聊天', '电子邮件', 'API 事件', '定时任务'] },
    planner: { t: '规划器', s: '大模型核心', h: '推理与规划', p: '大语言模型把目标拆成多个步骤，决定调用哪些工具，并根据执行结果调整计划。', c: ['任务拆解', '复盘', '多智能体'] },
    tools:   { t: '工具与 API', s: '执行', h: '工具与系统集成', p: '智能体通过安全接口连接业务系统，并在系统中执行操作。', c: ['CRM', 'ERP', '数据库', '网络搜索'] },
    memory:  { t: '记忆 · RAG', s: '知识', h: '记忆与知识', p: '通过检索增强生成，让回答以企业文档和数据为依据，并提供可核对的来源。', c: ['向量数据库', '文档', '会话记忆'] },
    guard:   { t: '安全规则', s: '控制', h: '安全规则与监督', p: '使用策略、权限和人工审批，确保智能体在规定范围内执行任务。', c: ['访问控制', '审批', '审计日志'] },
    output:  { t: '结果', s: '输出', h: '交付与评估', p: '将结果送回团队日常使用的系统，跟踪表现并持续改进。', c: ['报告', '操作', '指标', '反馈循环'] },
  };
  for (const [key, label] of Object.entries(labels)) Object.assign(NODES[key], label);
}
const EDGES = [['input', 'planner'], ['planner', 'tools'], ['planner', 'memory'], ['planner', 'guard'], ['tools', 'output'], ['memory', 'output'], ['guard', 'output']];
const NW = 184, NH = 78, SVGNS = 'http://www.w3.org/2000/svg';
const edgesG = $('#edges'), nodesG = $('#nodes'), pktG = $('#pkts');
function edgePath(a, b) {
  const A = NODES[a], B = NODES[b], x1 = A.x + NW / 2, x2 = B.x - NW / 2, mx = (x1 + x2) / 2;
  return `M${x1},${A.y} C${mx},${A.y} ${mx},${B.y} ${x2},${B.y}`;
}
EDGES.forEach(([a, b], i) => {
  const d = edgePath(a, b);
  const base = document.createElementNS(SVGNS, 'path'); base.setAttribute('d', d); base.setAttribute('class', 'edge'); edgesG.appendChild(base);
  const fl = document.createElementNS(SVGNS, 'path'); fl.setAttribute('d', d); fl.setAttribute('class', 'edge flow'); fl.id = 'e' + i; fl.dataset.a = a; fl.dataset.b = b; edgesG.appendChild(fl);
  if (!reduce) {
    const c = document.createElementNS(SVGNS, 'circle'); c.setAttribute('r', 4); c.setAttribute('class', 'pkt');
    const am = document.createElementNS(SVGNS, 'animateMotion');
    am.setAttribute('dur', (2 + (i % 3) * .5) + 's'); am.setAttribute('repeatCount', 'indefinite'); am.setAttribute('begin', (i * .35) + 's'); am.setAttribute('path', d);
    c.appendChild(am); pktG.appendChild(c);
  }
});
Object.entries(NODES).forEach(([k, n]) => {
  const g = document.createElementNS(SVGNS, 'g'); g.setAttribute('class', 'node'); g.dataset.k = k; g.setAttribute('tabindex', '0');
  g.setAttribute('role', 'button'); g.setAttribute('aria-label', n.t);
  g.innerHTML = `<rect x="${n.x - NW / 2}" y="${n.y - NH / 2}" width="${NW}" height="${NH}" rx="14"/>
    <text class="s" x="${n.x}" y="${n.y - 9}">${n.s}</text><text x="${n.x}" y="${n.y + 20}">${n.t}</text>`;
  g.addEventListener('mouseenter', () => setNode(k, true)); g.addEventListener('click', () => setNode(k, true)); g.addEventListener('focus', () => setNode(k, true));
  g.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setNode(k, true);
    }
  });
  nodesG.appendChild(g);
});
const ORDER = Object.keys(NODES); let nodeIdx = 0, archHold = 0;
const archBody = $('#archBody');
async function setNode(k, user) {
  if (user) archHold = Date.now();
  nodeIdx = ORDER.indexOf(k);
  $$('#nodes .node').forEach(group => {
    const current = group.dataset.k === k;
    group.classList.toggle('on', current);
    group.setAttribute('aria-pressed', String(current));
  });
  $$('#edges .flow').forEach(p => p.classList.toggle('lit', p.dataset.a === k || p.dataset.b === k));
  const n = NODES[k];
  archBody.classList.add('out'); await sleep(reduce ? 0 : 200);
  if (nodeIdx !== ORDER.indexOf(k)) return;
  archBody.innerHTML = `<div class="label">${n.s}</div><h3>${n.h}</h3><p>${n.p}</p><div class="chips">${n.c.map(c => `<span class="chip">${c}</span>`).join('')}</div>`;
  archBody.classList.remove('out');
}
setNode('input');
if (!reduce) setInterval(() => { if (Date.now() - archHold > 8000) setNode(ORDER[(nodeIdx + 1) % ORDER.length]); }, 3200);

/* ---------- full-page navigation ---------- */
const sections = $$('.fp-sec');
const content = sections.map(section => section.querySelector(':scope > .wrap'));
const dots = $$('#dots a');
const navLinks = $$('#links a');
const languageLink = $('#language-link');
const currentService = $('#current-service');
const header = $('#topbar');
const contactTopic = $('#topic');
const macSection = $('#mac-mini');
const macScroll = $('#mac-mini-scroll');
const macAnchorBar = $('.mac-anchor-bar');
const macChapters = $$('.mac-anchor-links a');
const macChapter = target => target?.matches('.mac-band[id]') && macScroll.contains(target);
const hashTarget = (hash = location.hash) => document.getElementById(hash.slice(1));
const sectionIndex = target => sections.indexOf(target?.closest('.fp-sec'));
const animations = ['fwd-in', 'fwd-out', 'back-in', 'back-out'];
let cur = Math.max(0, sectionIndex(hashTarget()));
let fp = false;
let booted = false;
let busy = false;
let pendingHash = false;
let transition = 0;

if (new URLSearchParams(location.search).get('topic') === 'mac-mini') contactTopic.value = 'mac-mini';
contactTopic.addEventListener('change', () => {
  if (sections[cur].id === 'contact') updateUI();
});

const live = id => !fp || sections[cur].id === id ||
  sections.some(section => section.id === id && animations.some(animation => section.classList.contains(animation)));

function activate(i) {
  const section = sections[i];
  section.querySelectorAll('[data-fx]').forEach((element, index) => {
    element.style.setProperty('--d', index * 0.07 + 's');
    element.classList.add('in');
  });
  section.querySelectorAll('[data-scramble]').forEach(element => scramble(element));
  if (section.id === 'agent-development') requestAnimationFrame(moveInd);
}

function resetFx(section) {
  section.querySelectorAll('[data-fx]').forEach(element => {
    element.style.setProperty('--d', '0s');
    element.classList.remove('in');
  });
}

function updateUI() {
  const section = sections[cur];
  const owner = section.dataset.service;
  for (const link of navLinks) {
    if (link.hash === '#' + owner) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  const selected = navLinks.find(link => link.hasAttribute('aria-current'));
  currentService.textContent = selected?.textContent ?? '';
  currentService.hidden = !selected;

  dots.forEach((link, i) => link.classList.toggle('on', i === cur));
  $('#sig').style.top = dots[cur].offsetTop - 2 + 'px';
  const target = hashTarget();
  languageLink.hash = sectionIndex(target) === cur ? target.id : cur === 0 ? '' : section.id;
  languageLink.search = section.id === 'contact' && contactTopic.value === 'mac-mini' ? '?topic=mac-mini' : '';
  for (const link of macChapters) {
    if (section === macSection && link.hash === location.hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  if (fp) $('#progress').style.width = (cur / (sections.length - 1) * 100) + '%';
}

function alignMac(target, forward = true) {
  if (fp) {
    if (macChapter(target)) macScroll.scrollTop = target.offsetTop - macAnchorBar.offsetHeight;
    else macScroll.scrollTop = forward ? 0 : macScroll.scrollHeight;
  } else {
    const destination = macChapter(target) ? target : macSection;
    destination.scrollIntoView();
  }
}

async function goTo(index, target) {
  if (!booted || busy) return;
  const i = Math.max(0, Math.min(sections.length - 1, index));
  const incoming = sections[i];
  const chapter = macChapter(target) ? target : null;
  if (!fp) {
    (chapter || incoming).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    chapter?.focus({ preventScroll: true });
    if (i === cur) updateUI();
    return;
  }
  if (i === cur) {
    if (incoming === macSection && target) alignMac(target);
    chapter?.focus({ preventScroll: true });
    updateUI();
    return;
  }
  const outgoing = sections[cur];
  const forward = i > cur;
  const thisTransition = ++transition;
  busy = true;
  outgoing.classList.remove(...animations);
  incoming.classList.remove(...animations);
  resetFx(incoming);
  outgoing.classList.add(forward ? 'fwd-out' : 'back-out');
  incoming.classList.add('cur', forward ? 'fwd-in' : 'back-in');
  if (incoming === macSection) alignMac(target, forward || Boolean(target));
  chapter?.focus({ preventScroll: true });
  cur = i;
  updateUI();
  setTimeout(() => { if (thisTransition === transition) activate(i); }, 420);
  await sleep(1180);
  if (thisTransition !== transition) return;
  outgoing.classList.remove('cur', ...animations);
  resetFx(outgoing);
  incoming.classList.remove(...animations);
  busy = false;
  if (pendingHash) navigateToHash();
}

function fitsFullPage() {
  return sections.every((section, i) => {
    if (section === macSection) return true;
    const style = getComputedStyle(section);
    const top = parseFloat(style.getPropertyValue('--page-top-gap'));
    const bottom = parseFloat(style.getPropertyValue('--page-bottom-gap'));
    return content[i].offsetHeight + header.offsetHeight + top + bottom <= innerHeight;
  });
}

function decideMode() {
  const want = !reduce && innerWidth >= 1024 && innerHeight >= 740 && fitsFullPage();
  if (want === fp) {
    moveInd();
    return;
  }
  fp = want;
  document.body.classList.toggle('fp', fp);
  transition++;
  busy = false;
  sections.forEach(section => section.classList.remove('cur', ...animations));
  if (fp) {
    window.scrollTo(0, 0);
    sections[cur].classList.add('cur');
    sections.forEach((section, i) => { if (i !== cur) resetFx(section); });
    if (booted) activate(cur);
    if (sections[cur] === macSection) alignMac(hashTarget());
  } else if (booted) {
    $$('[data-fx]').forEach(element => element.classList.add('in'));
    if (sections[cur] === macSection) alignMac(hashTarget());
    else sections[cur].scrollIntoView();
  }
  updateUI();
  moveInd();
  if (pendingHash) navigateToHash();
}

const layoutObserver = new ResizeObserver(() => {
  if (fp && !fitsFullPage()) requestAnimationFrame(decideMode);
});
content.filter(Boolean).forEach(element => layoutObserver.observe(element));

function canScrollMac(direction) {
  return sections[cur] === macSection && (direction > 0
    ? macScroll.scrollHeight - macScroll.clientHeight - macScroll.scrollTop > 1
    : macScroll.scrollTop > 1);
}

let lastWheel = 0, wheelLock = false, wheelDistance = 0, macGesture = false;
addEventListener('wheel', event => {
  if (!fp || event.ctrlKey || event.deltaY === 0) return;
  event.preventDefault();
  const now = Date.now();
  if (now - lastWheel > 220) {
    wheelLock = false;
    wheelDistance = 0;
    macGesture = false;
  }
  lastWheel = now;
  if (busy || wheelLock) return;
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
  const distance = event.deltaY * unit;
  if (canScrollMac(distance)) {
    macScroll.scrollTop += distance;
    wheelDistance = 0;
    macGesture = true;
    return;
  }
  // An ongoing scroll gesture should stop at the end of the subscription.
  if (macGesture) return;
  wheelDistance += distance;
  if (Math.abs(wheelDistance) > 35) {
    wheelLock = true;
    goTo(cur + (wheelDistance > 0 ? 1 : -1));
    wheelDistance = 0;
  }
}, { passive: false });

addEventListener('keydown', event => {
  if (!fp || event.defaultPrevented || document.activeElement.closest('input,textarea,select,button,summary')) return;
  const offsets = { ArrowDown: 1, PageDown: 1, ' ': event.shiftKey ? -1 : 1, ArrowUp: -1, PageUp: -1 };
  const direction = offsets[event.key];
  if (direction) {
    event.preventDefault();
    if (busy) return;
    if (canScrollMac(direction)) {
      const distance = event.key.startsWith('Arrow') ? 48 : macScroll.clientHeight * .85;
      macScroll.scrollTop += direction * distance;
    } else goTo(cur + direction);
  } else if (event.key === 'Home' || event.key === 'End') {
    event.preventDefault();
    const first = event.key === 'Home';
    if (macScroll.contains(document.activeElement)) macScroll.scrollTop = first ? 0 : macScroll.scrollHeight;
    else goTo(first ? 0 : sections.length - 1);
  }
});

let touchStart;
addEventListener('touchstart', event => {
  touchStart = event.touches.length === 1 ? {
    y: event.touches[0].clientY,
    canMoveUp: canScrollMac(-1), canMoveDown: canScrollMac(1)
  } : undefined;
}, { passive: true });
addEventListener('touchend', event => {
  if (!fp || touchStart === undefined) return;
  const distance = touchStart.y - event.changedTouches[0].clientY;
  const handledByMac = distance > 0 ? touchStart.canMoveDown : touchStart.canMoveUp;
  touchStart = undefined;
  if (!handledByMac && Math.abs(distance) > 50) goTo(cur + (distance > 0 ? 1 : -1));
}, { passive: true });
addEventListener('touchcancel', () => { touchStart = undefined; });

function navigateToHash() {
  pendingHash = busy;
  if (busy) return;
  const target = hashTarget();
  goTo(Math.max(0, sectionIndex(target)), target);
}

$$('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
  const i = sectionIndex(hashTarget(link.hash));
  if (i < 0 || !booted || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (link.dataset.topic) contactTopic.value = link.dataset.topic;
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  navigateToHash();
}));

addEventListener('hashchange', navigateToHash);
addEventListener('scroll', () => {
  if (fp || !booted) return;
  const length = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.width = (length > 0 ? scrollY / length * 100 : 0) + '%';
  const readingLine = Math.max(header.offsetHeight + 56, innerHeight * .25);
  let index = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top < readingLine) index = i;
  });
  if (index !== cur) {
    cur = index;
    updateUI();
  }
}, { passive: true });

const revealObserver = new IntersectionObserver(entries => {
  if (fp) return;
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    target.classList.add('in');
    if (target.matches('[data-scramble]')) scramble(target);
    if (target.closest('#agent-development')) moveInd();
    revealObserver.unobserve(target);
  }
}, { threshold: .12 });

let resizeTimer;
addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(decideMode, 150);
});

/* ---------- boot ---------- */
async function boot() {
  decideMode();
  const overlay = $('#boot');
  if (reduce || cur !== 0) {
    overlay.remove();
    booted = true;
    document.body.classList.add('ready');
    $$('[data-fx]').forEach(element => element.classList.add('in'));
    updateUI();
    if (sections[cur] === macSection) {
      const target = hashTarget();
      alignMac(target);
      if (document.readyState !== 'complete') {
        addEventListener('load', () => requestAnimationFrame(() => {
          if (hashTarget() === target && sections[cur] === macSection) alignMac(target);
        }), { once: true });
      }
    } else if (!fp && cur !== 0) {
      const section = sections[cur];
      const target = hashTarget();
      section.scrollIntoView();
      if (target !== section && document.readyState !== 'complete') {
        // Native fragment scrolling can still run during load and land below the section title.
        addEventListener('load', () => requestAnimationFrame(() => {
          if (!fp && hashTarget() === target) section.scrollIntoView();
        }), { once: true });
      }
    }
    moveInd();
    return;
  }

  const steps = chinese
    ? ['> 启动 ZBAOTECH', '> 加载业务服务', '> 准备智能体演示', '> 系统已就绪']
    : ['> init zbao.core', '> loading AI services', '> connecting agent runtime', '> system ready'];
  const log = $('#bootLog'), bar = $('#bootBar'), percent = $('#bootPct');
  let shown = 0;
  await new Promise(resolve => {
    const start = performance.now();
    function frame(time) {
      const fraction = Math.min(1, (time - start) / 1900);
      const progress = 1 - Math.pow(1 - fraction, 2);
      bar.style.width = progress * 100 + '%';
      percent.textContent = String(Math.round(progress * 100)).padStart(3, '0') + '%';
      const visibleSteps = Math.min(steps.length, Math.floor(progress * steps.length + 0.25));
      while (shown < visibleSteps) {
        log.innerHTML += steps[shown] + (shown === steps.length - 1 ? '' : ' <span class="ok">[ok]</span>') + '\n';
        shown++;
      }
      if (fraction < 1) requestAnimationFrame(frame);
      else resolve();
    }
    requestAnimationFrame(frame);
  });
  await sleep(300);
  document.body.classList.add('ready');
  updateUI();
  overlay.classList.add('out');
  const first = sections[0];
  if (fp) {
    first.classList.add('fwd-in');
    setTimeout(() => first.classList.remove('fwd-in'), 1200);
  }
  setTimeout(() => {
    if (fp) activate(0);
    else $$('[data-fx],.contact [data-scramble]').forEach(element => revealObserver.observe(element));
    moveInd();
  }, 380);
  await sleep(1000);
  overlay.remove();
  booted = true;
}
boot();

/* ---------- Mac mini remote session demo ---------- */
const macDemo = $('[data-mac-demo]');
const macDemoControls = macDemo.querySelector('.mac-demo-controls');
const macDemoButtons = [...macDemoControls.querySelectorAll('button')];
macDemoControls.hidden = false;
macDemoControls.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const view = button.dataset.view;
  macDemo.dataset.view = view;
  for (const candidate of macDemoButtons) {
    const active = candidate === button;
    candidate.setAttribute('aria-pressed', String(active));
    if (candidate.dataset.view !== 'workspace') {
      document.getElementById(candidate.getAttribute('aria-controls')).hidden = view !== 'workspace' && !active;
    }
  }
});

/* ---------- cursor glow ---------- */
const glow = $('#glow');
let gx = innerWidth / 2, gy = innerHeight / 2, tx = gx, tyy = gy;
addEventListener('mousemove', e => { tx = e.clientX; tyy = e.clientY; glow.style.opacity = 1; });
(function loopGlow() { gx += (tx - gx) * .12; gy += (tyy - gy) * .12; glow.style.left = gx + 'px'; glow.style.top = gy + 'px'; requestAnimationFrame(loopGlow); })();

/* ---------- magnetic buttons ---------- */
if (!reduce) $$('.btn').forEach(b => {
  b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .3}px)`; });
  b.addEventListener('mouseleave', () => { b.style.transform = ''; });
});

/* ---------- card highlight ---------- */
$$('.card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    card.style.setProperty('--mx', x + 'px'); card.style.setProperty('--my', y + 'px');
  });
});

/* ---------- contact ---------- */
const track = $('#track'); track.innerHTML += track.innerHTML;
$('#form').addEventListener('submit', event => {
  event.preventDefault();
  const name = $('#name').value;
  const email = $('#email').value;
  const company = $('#company').value;
  const service = contactTopic.selectedOptions[0].textContent;
  const message = $('#msg').value;
  const subject = chinese ? `[${service}] ${name} 的咨询申请` : `[${service}] Enquiry from ${name}`;
  const body = chinese
    ? `姓名：${name}\n邮箱：${email}\n公司：${company}\n服务：${service}\n\n${message}`
    : `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nService: ${service}\n\n${message}`;
  location.href = `mailto:info@zbaotech.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

/* ---------- terminal ---------- */
const lines = chinese ? [
  ['c-mut', '$ zbao-agent run --task "每周运营报告"'],
  ['c-cyan', '▸ 规划     '], ['', '将任务拆成 4 个步骤'],
  ['c-vio', '▸ 调用工具 '], ['', 'crm.query(period="last_7d")'],
  ['c-vio', '▸ 调用工具 '], ['', 'erp.fetch_inventory()'],
  ['c-cyan', '▸ 分析     '], ['', '识别趋势与异常'],
  ['c-vio', '▸ 审批     '], ['', '向主管发出审批请求'],
  ['c-grn', '✓ 完成     '], ['', '报告已发送给团队'],
] : [
  ['c-mut', '$ zbao-agent run --task "weekly ops report"'],
  ['c-cyan', '▸ planning  '], ['', 'breaking task into 4 steps'],
  ['c-vio', '▸ tool_call '], ['', 'crm.query(period="last_7d")'],
  ['c-vio', '▸ tool_call '], ['', 'erp.fetch_inventory()'],
  ['c-cyan', '▸ reasoning '], ['', 'detecting trends & anomalies'],
  ['c-vio', '▸ guardrail '], ['', 'approval requested → manager'],
  ['c-grn', '✓ complete  '], ['', 'report delivered to team'],
];
const term = $('#term');
let li = 0, ci = 0, html = '';
function type() {
  if (li >= lines.length) { term.innerHTML = html + '<span class="caret"></span>'; setTimeout(() => { li = 0; ci = 0; html = ''; type(); }, 3500); return; }
  const [cls, txt] = lines[li];
  if (ci <= txt.length) {
    const part = txt.slice(0, ci);
    term.innerHTML = html + (cls ? `<span class="${cls}">${part}</span>` : part) + '<span class="caret"></span>';
    ci++; setTimeout(type, li === 0 ? 28 : 14);
  } else {
    html += cls ? `<span class="${cls}">${txt}</span>` : txt;
    if (li === 0) html += '\n\n'; else if (cls === '') html += '\n';
    li++; ci = 0; setTimeout(type, cls === '' ? 260 : 40);
  }
}
if (reduce) {
  term.innerHTML = lines.map(([cls, text], i) => {
    const content = cls ? `<span class="${cls}">${text}</span>` : text;
    return content + (i === 0 ? '\n\n' : cls ? '' : '\n');
  }).join('');
} else {
  type();
}

/* ---------- hero neural network ---------- */
(function () {
  const cv = $('#net'), ctx = cv.getContext('2d'), DPR = Math.min(devicePixelRatio || 1, 2);
  let W, H, pts = [], packets = []; const mouse = { x: -999, y: -999 }, LINK = 140;
  function resize() {
    W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const n = Math.min(95, Math.floor(W * H / 15000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.4 + .8 }));
    packets = [];
  }
  const host = cv.parentElement;
  host.addEventListener('mousemove', e => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  host.addEventListener('mouseleave', () => { mouse.x = mouse.y = -999; });
  host.addEventListener('click', e => {
    const r = cv.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
    pts.map((p, i) => [Math.hypot(p.x - mx, p.y - my), i]).sort((a, b) => a[0] - b[0]).slice(0, 6).forEach(([, i]) => packets.push({ a: i, b: Math.random() * pts.length | 0, t: 0, s: .015 }));
  });
  function frame() {
    if (live('top')) {
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
      const near = [];
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) { near.push([i, j]); ctx.strokeStyle = `rgba(62,230,255,${.16 * (1 - d / LINK)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const p = pts[i], dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (dm < 190) { ctx.strokeStyle = `rgba(139,92,255,${.55 * (1 - dm / 190)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        ctx.fillStyle = dm < 190 ? 'rgba(200,180,255,.95)' : 'rgba(150,220,255,.7)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      if (near.length && packets.length < 18 && Math.random() < .12) {
        const [a, b] = near[Math.random() * near.length | 0];
        packets.push(Math.random() < .5 ? { a, b, t: 0, s: .02 + Math.random() * .02 } : { a: b, b: a, t: 0, s: .02 + Math.random() * .02 });
      }
      packets = packets.filter(k => k.t <= 1);
      for (const k of packets) {
        k.t += k.s;
        const a = pts[k.a], b = pts[k.b]; if (!a || !b) { k.t = 2; continue; }
        const x = a.x + (b.x - a.x) * k.t, y = a.y + (b.y - a.y) * k.t;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 9); g.addColorStop(0, 'rgba(62,230,255,1)'); g.addColorStop(1, 'rgba(62,230,255,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 9, 0, Math.PI * 2); ctx.fill();
        if (k.t >= 1 && Math.random() < .5) { const nx = near.find(([i, j]) => i === k.b || j === k.b); if (nx) packets.push({ a: k.b, b: nx[0] === k.b ? nx[1] : nx[0], t: 0, s: k.s }); }
      }
    }
    if (!reduce) requestAnimationFrame(frame);
  }
  addEventListener('resize', resize); resize(); frame();
})();

/* ---------- particle sphere that morphs into the logo ---------- */
(function () {
  const cv = $('#orb'), ctx = cv.getContext('2d'), DPR = Math.min(devicePixelRatio || 1, 2);
  let S = 0, rot = 0, tilt = .35, target = .35; const pts = [], N = 420;
  // logo outline targets (hexagon + Z), sampled evenly along the paths
  const poly = (v, closed) => { const segs = []; for (let i = 0; i < v.length - (closed ? 0 : 1); i++) segs.push([v[i], v[(i + 1) % v.length]]); return segs; };
  const sample = (segs, n) => {
    const len = segs.map(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1])), tot = len.reduce((x, y) => x + y, 0), out = [];
    for (let k = 0; k < n; k++) { let d = (k + .5) / n * tot, i = 0; while (d > len[i]) d -= len[i++]; const [a, b] = segs[i], t = d / len[i]; out.push([(a[0] + (b[0] - a[0]) * t - 32) / 27, (a[1] + (b[1] - a[1]) * t - 32) / 27]); }
    return out;
  };
  const inPoly = (p, v) => { let c = false; for (let i = 0, j = v.length - 1; i < v.length; j = i++) { const [xi, yi] = v[i], [xj, yj] = v[j]; if ((yi > p[1]) !== (yj > p[1]) && p[0] < (xj - xi) * (p[1] - yi) / (yj - yi) + xi) c = !c; } return c; };
  const fillPts = (v, n) => { const out = []; while (out.length < n) { const p = [12 + Math.random() * 40, 12 + Math.random() * 40]; if (inPoly(p, v)) out.push([(p[0] - 32) / 24, (p[1] - 32) / 24]); } return out; };
  const logo = [...fillPts([[20, 12], [52, 12], [52, 24], [12, 24], [12, 20]], 150), ...fillPts([[36, 24], [52, 24], [28, 40], [12, 40]], 120), ...fillPts([[12, 40], [52, 40], [52, 44], [44, 52], [12, 52]], N - 270)];
  for (let i = 0; i < N; i++) { const y = 1 - i / (N - 1) * 2, rad = Math.sqrt(1 - y * y), th = i * 2.39996; pts.push([Math.cos(th) * rad, y, Math.sin(th) * rad]); }
  logo.sort((a, b) => b[1] - a[1]);   // sphere points run top→bottom, so match by height for a clean morph
  function resize() { S = cv.offsetWidth || 400; cv.width = S * DPR; cv.height = S * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
  cv.parentElement.addEventListener('mousemove', e => { const r = cv.getBoundingClientRect(); target = ((e.clientY - r.top) / r.height - .5) * 1.2; });
  const ease = x => x * x * (3 - 2 * x);
  function frame(t) {
    if (cv.offsetWidth && live('deployment')) {
      if (cv.offsetWidth !== S) resize();
      ctx.clearRect(0, 0, S, S);
      rot += .004; tilt += (target - tilt) * .05;
      const c = ((t || 0) / 1000) % 13;          // 5.5s sphere → morph → 4s logo → morph back
      const m = reduce ? 0 : c < 5.5 ? 0 : c < 7 ? ease((c - 5.5) / 1.5) : c < 11.5 ? 1 : ease(1 - (c - 11.5) / 1.5);
      const R = S * .3, cx = S / 2, cy = S / 2, cr = Math.cos(rot), sr = Math.sin(rot), ct = Math.cos(tilt), st = Math.sin(tilt);
      const br = 1 + Math.sin((t || 0) / 900) * .03;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.2);
      g.addColorStop(0, 'rgba(139,92,255,.35)'); g.addColorStop(.5, 'rgba(62,230,255,.08)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.2, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < N; i++) {
        const [x, y, z] = pts[i], [lx, ly] = logo[i];
        const x1 = x * cr - z * sr, z1 = x * sr + z * cr, y1 = y * ct - z1 * st, z2 = y * st + z1 * ct;
        const depth = (z2 + 1) / 2 * (1 - m) + m, k = (y + 1) / 2;
        const px = cx + (x1 * br * (1 - m) + lx * 1.12 * m) * R, py = cy + (y1 * br * (1 - m) + ly * 1.12 * m) * R;
        ctx.fillStyle = `rgba(${62 + 77 * k | 0},${230 - 138 * k | 0},255,${.15 + depth * .85})`;
        ctx.beginPath(); ctx.arc(px, py, .6 + depth * 1.5, 0, Math.PI * 2); ctx.fill();
      }
      if (m < 1) { ctx.font = `800 ${Math.round(S * .06)}px Inter, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = `rgba(230,236,255,${.92 * (1 - m)})`; ctx.fillText('AI', cx, cy); }
    }
    if (!reduce) requestAnimationFrame(frame);
  }
  addEventListener('resize', resize); resize(); requestAnimationFrame(frame);
})();

/* ---------- flowing wave lines (closing CTA) ---------- */
(function () {
  const cv = $('#wave'), ctx = cv.getContext('2d'), DPR = Math.min(devicePixelRatio || 1, 2);
  let W = 0, H = 0;
  function resize() { W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
  const LINES = 16;
  function frame(t) {
    if (cv.offsetWidth && live('contact')) {
      if (cv.offsetWidth !== W) resize();
      ctx.clearRect(0, 0, W, H);
      const time = (t || 0) / 1000;
      for (let l = 0; l < LINES; l++) {
        const k = l / (LINES - 1);
        const grd = ctx.createLinearGradient(0, 0, W, 0);
        grd.addColorStop(0, `rgba(62,230,255,${.05 + k * .25})`); grd.addColorStop(.5, `rgba(139,92,255,${.08 + k * .3})`); grd.addColorStop(1, `rgba(62,230,255,${.04 + k * .2})`);
        ctx.strokeStyle = grd; ctx.lineWidth = 1.2; ctx.beginPath();
        for (let x = 0; x <= W; x += 8) {
          const y = H * .55 + Math.sin(x * .004 + time * .7 + l * .35) * (30 + l * 4) + Math.sin(x * .011 - time * 1.1 + l) * 12 + (l - LINES / 2) * 9;
          x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }
    if (!reduce) requestAnimationFrame(frame);
  }
  addEventListener('resize', resize); resize(); requestAnimationFrame(frame);
})();
