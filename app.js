'use strict';
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const productData = {
  gateway: {title:'统一接入，让 AI 能力触手可及',description:'为企业应用提供统一的模型接入与管理思路，连接多样化模型能力，让开发更简单，让调用更可控。',features:['多模型统一接入与灵活路由','密钥、权限与资源配额管理','调用日志与用量可观测']},
  guard: {title:'双向防护，让智能交互更可信',description:'围绕模型输入与输出建立风险防护思路，识别潜在提示注入、敏感信息与不适宜内容，构筑业务的安全边界。',features:['模型输入与输出风险检测','敏感信息识别与脱敏策略','业务场景安全策略配置']},
  knowledge: {title:'连接企业知识，激活组织智慧',description:'探索以企业文档和专业知识为基础的智能问答，让分散的信息成为可检索、可理解、可复用的知识资源。',features:['企业文档整理与知识检索','结合知识来源的辅助问答','按业务与角色划分访问权限']},
  governance: {title:'贯穿全生命周期，让创新稳步向前',description:'从需求梳理、风险评估到上线前验证与持续优化，为企业智能应用提供安全治理方案思路。',features:['应用风险梳理与安全评估','数据与内容安全策略建议','上线前验证与持续治理规划']}
};
const scenarioData = {
  finance: {title:'在严谨的业务中，探索可信的智能',description:'面向知识密集、数据敏感的业务，探索智能问答、专业知识检索与内容辅助生成，让效率与风险管控相互平衡。',points:['专业知识辅助检索','敏感信息保护','业务交互留痕']},
  enterprise: {title:'让组织知识，成为日常工作的助力',description:'连接企业内部文档、制度与业务知识，探索面向员工的智能助手，减少重复检索与沟通，让团队更专注于创造价值。',points:['内部知识智能问答','业务流程辅助','角色与权限管理']},
  education: {title:'连接知识与好奇，让学习更有方向',description:'围绕教学资源、科研文档与知识服务，探索内容检索、学习辅助与研究支持，让智能能力在适当的边界内发挥价值。',points:['教学资源检索','知识内容辅助整理','内容安全管理']}
};
function fillList(selector, items) {
  $(selector).replaceChildren(...items.map(text => {const li = document.createElement('li'); li.textContent = text; return li;}));
}
function activateProduct(key) {
  const data = productData[key]; if (!data) return;
  $('[id="product-title"]').textContent = data.title;
  $('#product-description').textContent = data.description;
  fillList('#product-features', data.features);
  $$('[data-product]').forEach(button => {const active = button.dataset.product === key; button.classList.toggle('active',active); button.setAttribute('aria-selected',String(active)); button.tabIndex = active ? 0 : -1;});
  $('#product-panel').setAttribute('aria-labelledby',`tab-${key}`);
}
function activateScenario(key) {
  const data = scenarioData[key]; if (!data) return;
  $('#scenario-title').textContent = data.title;
  $('#scenario-description').textContent = data.description;
  fillList('#scenario-points',data.points);
  $$('[data-scenario]').forEach(button => {const active = button.dataset.scenario === key; button.classList.toggle('active',active); button.setAttribute('aria-selected',String(active)); button.tabIndex = active ? 0 : -1;});
  $('#scenario-panel').setAttribute('aria-labelledby',`scene-${key}`);
}
function bindTabs(selector, attribute, activate) {
  const tabs = $$(selector);
  tabs.forEach((button,index) => {
    button.addEventListener('click', () => activate(button.dataset[attribute]));
    button.addEventListener('keydown',event => {
      let next;
      if(event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index+1)%tabs.length;
      if(event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index-1+tabs.length)%tabs.length;
      if(event.key === 'Home') next = 0;
      if(event.key === 'End') next = tabs.length-1;
      if(next !== undefined) {event.preventDefault(); activate(tabs[next].dataset[attribute]); tabs[next].focus();}
    });
  });
}
bindTabs('[data-product]','product',activateProduct);
bindTabs('[data-scenario]','scenario',activateScenario);
activateProduct('gateway'); activateScenario('finance');
$$('[data-footer-product]').forEach(link => link.addEventListener('click',() => activateProduct(link.dataset.footerProduct)));
const menu = $('#menu-toggle');
function closeMenu() {$('#primary-nav').classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','打开导航菜单');}
menu.addEventListener('click',() => {const open = menu.getAttribute('aria-expanded') !== 'true';$('#primary-nav').classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'关闭导航菜单':'打开导航菜单');});
$$('#primary-nav a').forEach(link => link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event => {if(event.key === 'Escape') closeMenu();});
document.addEventListener('click', event => {if(!event.target.closest('.header')) closeMenu();});
window.matchMedia('(min-width: 851px)').addEventListener('change',closeMenu);
const dialog = $('#consult-dialog');
$$('[data-consult]').forEach(button => button.addEventListener('click',() => {closeMenu();$('#form-feedback').textContent = '';dialog.showModal();}));
$('#close-dialog').addEventListener('click',() => dialog.close());
dialog.addEventListener('click',event => {if(event.target !== dialog) return;const rect = dialog.getBoundingClientRect();if(event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();});
$('#consult-form').addEventListener('submit',event => {
  event.preventDefault();
  const form = event.currentTarget; if(!form.reportValidity()) return;
  const values = new FormData(form);
  const text = ['星智公司 · 咨询需求','本文件仅在您的设备生成，尚未发送给任何公司或服务器。请自行保管并通过核实后的正式渠道发送。','',`称呼：${String(values.get('name')).trim()}`,`公司 / 组织：${String(values.get('company')).trim()}`,`联系方式：${String(values.get('contact')).trim()}`,`咨询方向：${values.get('need')}`,'',`导出时间：${new Date().toLocaleString('zh-CN')}`].join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF',text],{type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');link.href = url;link.download = '星智公司-咨询需求.txt';document.body.append(link);link.click();link.remove();setTimeout(() => URL.revokeObjectURL(url),1000);
  $('#form-feedback').textContent = '已发起本地文件下载，请检查浏览器下载记录。需求尚未发送；请自行保管文件并通过正式渠道联系。';
});
$('#year').textContent = String(new Date().getFullYear());
$('#back-top').addEventListener('click',() => window.scrollTo({top:0,behavior:reducedMotion?'auto':'smooth'}));
let scheduled = false;
function updateScroll() {
  scheduled = false; $('#back-top').classList.toggle('visible',window.scrollY > 500);
  const links = $$('#primary-nav a');let current = '#home';
  links.forEach(link => {const section = $(link.getAttribute('href')); if(section && section.getBoundingClientRect().top <= 160) current = link.getAttribute('href');});
  links.forEach(link => {const active = link.getAttribute('href') === current;link.classList.toggle('active',active);if(active) link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
}
window.addEventListener('scroll',() => {if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll);}},{passive:true});updateScroll();
if('IntersectionObserver' in window && !reducedMotion) {
  document.documentElement.classList.add('js-motion');
  const observer = new IntersectionObserver(entries => {entries.forEach(entry => {if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}});},{threshold:0.08});
  $$('.reveal').forEach(element => observer.observe(element));
}
