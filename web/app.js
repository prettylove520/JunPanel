'use strict';
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const el = (tag, cls = '', text = '') => { const n = document.createElement(tag); n.className = cls; n.textContent = text; return n; };
const paths = {
  dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="11" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="18" width="7" height="3" rx="1"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18Z"/>',
  apps: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><path d="M14 17.5h7m-3.5-3.5v7"/>',
  box: '<path d="m12 3 9 5v9l-9 5-9-5V8Z"/><path d="m3 8 9 5 9-5M12 13v9M8 5l9 5"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
  folder: '<path d="M3 7V5a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm0 2h18"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0"/>',
  terminal: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 9 3 3-3 3m7 0h5"/>',
  activity: '<path d="M2 12h4l3-8 6 16 3-8h4"/>',
  shield: '<path d="m12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6Z"/><path d="m8 12 3 3 5-6"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4m-4 5v2"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
  logout: '<path d="M10 4H4v16h6m4-12 4 4-4 4m-6-4h12"/>',
  menu: '<path d="M3 5h18M3 12h18M3 19h18"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.5"/>',
  plus: '<path d="M12 4v16M4 12h16"/>',
  refresh: '<path d="M21 4v6h-6M3 20v-6h6M4 8a8 8 0 0 1 13-4l4 6M3 14l4 6a8 8 0 0 0 13-4"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',
  memory: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10v4m4-4v4m4-4v4m4-4v4M6 18v3m6-3v3m6-3v3"/>',
  bell: '<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9Z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  upload: '<path d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4"/>',
  disk: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="12" cy="10" r="4"/><path d="m12 10 6 6M6 18h1"/>',
  network: '<path d="M7 3v18m-4-4 4 4 4-4M17 21V3m-4 4 4-4 4 4"/>',
  file: '<path d="M5 2h9l5 5v15H5Zm9 0v6h5M8 12h8m-8 4h8"/>',
  trash: '<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16Zm9-13 4 4"/>',
  play: '<path d="m7 3 14 9-14 9Z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
  cert: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 9h10M7 13h5"/><circle cx="16" cy="17" r="2.5"/><path d="m14.8 19.2-.8 2.8 2-1 2 1-.8-2.8"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
};
function icon(name) { const span = el('span', 'icon'); span.innerHTML = `<svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.info}</svg>`; return span; }
$$('[data-icon]').forEach(n => n.replaceChildren(icon(n.dataset.icon)));
const state = { csrf: '', user: '', demo: false, totp: false, route: 'overview', epoch: 0, filePath: '/', catalog: [], apps: [], sites: [], timers: [], socket: null };
// route: [title, description, icon, group]
const routes = {
  overview: ['概览', '', 'dashboard', 'overview'],
  apps: ['全部应用', '一键部署常用应用：端口只绑定本机，安装后可在“网站”中绑定域名。', 'apps', 'apps'],
  installed: ['已安装', '通过 JunPanel 安装的应用。卸载会保留数据卷与凭据，可以恢复部署，也可以彻底删除。', 'apps', 'apps'],
  sites: ['网站', '静态网站与反向代理，交给系统 Caddy 并自动签发 HTTPS。', 'globe', 'sites'],
  certs: ['证书', 'Caddy 自动签发和续期的 HTTPS 证书。', 'cert', 'sites'],
  databases: ['数据库', '管理应用商店安装的数据库，执行查询、建库与备份。', 'database', 'databases'],
  containers: ['容器', '系统 Docker 中的全部容器，包括安装面板之前创建的容器。', 'box', 'containers'],
  projects: ['编排', '编写 docker-compose 文件并部署，也可以整组管理已有的 Compose 项目。', 'layers', 'containers'],
  images: ['镜像', '本机 Docker 镜像。仍被容器使用的镜像不能删除。', 'image', 'containers'],
  networks: ['网络', 'Docker 网络。仍有容器（包括已停止的）连接时不能删除。', 'network', 'containers'],
  volumes: ['卷', 'Docker 数据卷，保存容器的持久数据。删除后数据无法恢复。', 'disk', 'containers'],
  terminal: ['终端', '打开运行中容器的 /bin/sh，处理必要的维护。', 'terminal', 'containers'],
  files: ['文件', '管理 /srv/junpanel 内的文件，删除的文件先进入回收站。', 'folder', 'files'],
  schedules: ['计划任务', '按时间表自动备份或重启应用，只保留最近几份备份。', 'clock', 'schedules'],
  backups: ['备份', '为网站文件、应用数据和数据库留一份副本，需要时恢复。', 'disk', 'backups'],
  firewall: ['防火墙', '封禁 IP、关闭端口。面板只管理自己的一张规则表，不改动服务器上已有的防火墙。', 'shield', 'firewall'],
  alerts: ['告警', '磁盘、证书、容器和服务出问题时提醒你，并推送到 Webhook。', 'bell', 'alerts'],
  jobs: ['任务', '每一次部署、备份和容器操作的执行记录。', 'activity', 'logs'],
  audit: ['操作日志', '谁在什么时间、从哪里做了什么修改，以及结果。', 'file', 'logs'],
  logins: ['登录日志', '登录、退出和再次验证密码失败的记录。', 'lock', 'logs'],
  syslog: ['服务日志', 'Caddy、面板、Docker 等服务最近的运行日志，遇到问题先看这里。', 'terminal', 'logs'],
  security: ['安全', '管理员密码、两步验证与面板的权限边界。', 'shield', 'settings'],
  access: ['公网入口', '用域名或服务器 IP 通过 HTTPS 访问面板。', 'globe', 'settings'],
  upgrade: ['版本升级', '检查新版本，校验后在面板内一键升级。', 'refresh', 'settings'],
};
// Sidebar menu, in 1Panel order. [group, label, icon, badge id]
const menu = [
  ['overview', '概览', 'dashboard'],
  ['apps', '应用商店', 'apps', 'app-update-badge'],
  ['sites', '网站', 'globe', 'site-badge'],
  ['databases', '数据库', 'database'],
  ['containers', '容器', 'box'],
  ['files', '文件', 'folder'],
  ['schedules', '计划任务', 'clock'],
  ['backups', '备份', 'disk'],
  ['alerts', '告警', 'bell', 'alert-badge'],
  ['firewall', '防火墙', 'shield'],
  ['logs', '日志', 'activity', 'job-badge'],
  ['settings', '面板设置', 'settings', 'upgrade-badge'],
];
const groupRoutes = g => Object.keys(routes).filter(r => routes[r][3] === g);
const groupLabel = g => (menu.find(m => m[0] === g) || [])[1] || '';
// The menu reads in sections, with panel settings in their own section at the end.
const menuSections = [['', ['overview']], ['应用与站点', ['apps', 'sites', 'databases', 'containers', 'files']], ['运维', ['schedules', 'backups', 'alerts', 'firewall', 'logs']], ['系统', ['settings']]];
(function buildNav() {
  const nav = $('#nav');
  const link = g => {
    const [, label, symbol, badge] = menu.find(m => m[0] === g);
    const b = el('button', 'nav-link'); b.type = 'button'; b.dataset.group = g; b.dataset.route = groupRoutes(g)[0];
    b.append(icon(symbol), el('span', '', label));
    if (badge) { const n = el('span', `nav-badge${badge === 'site-badge' ? ' count' : ''}`); n.id = badge; n.hidden = true; b.append(n); }
    return b;
  };
  menuSections.forEach(([title, groups]) => { const sec = el('div', 'nav-section'); if (title) sec.append(el('div', 'nav-heading', title)); groups.forEach(g => sec.append(link(g))); nav.append(sec); });
})();
const view = $('#view');
const bytes = n => { if (n == null || !Number.isFinite(Number(n))) return '—'; let i = 0; n = Number(n); while (n >= 1024 && i < 4) { n /= 1024; i++; } return `${n.toFixed(i ? (n < 10 ? 1 : 0) : 0)} ${['B','KB','MB','GB','TB'][i]}`; };
const percent = n => n == null ? '采样中' : `${Number(n).toFixed(1)}%`;
const date = s => s ? new Date(s).toLocaleString('zh-CN', { hour12: false }) : '—';
const uptime = s => s ? `${Math.floor(s / 86400)} 天 ${Math.floor(s % 86400 / 3600)} 小时` : '—';
// Toasts live in a popover so they sit in the top layer, above an open modal dialog.
function toast(message, error = false) { const box = $('#toasts'), n = el('div', `toast${error ? ' error' : ''}`, message); n.setAttribute('role', error ? 'alert' : 'status'); box.append(n); try { if (!box.matches(':popover-open')) box.showPopover(); } catch {} setTimeout(() => { n.remove(); if (!box.children.length) try { box.hidePopover(); } catch {} }, 5500); }
const destructive = /^(删除|卸载|移除|永久删除|清空回收站)$/;
function button(text, fn, kind = 'secondary', symbol) { const b = el('button', `button ${kind}`, text); b.type = 'button'; if (kind.includes('quiet') && destructive.test(text)) b.classList.add('danger-text'); if (symbol) b.prepend(icon(symbol)); b.addEventListener('click', async () => { try { await fn(b); } catch(e) { toast(e.message, true); } }); return b; }
function tag(text, cls = '') { return el('span', `tag ${cls}`, text); }
function empty(message, sub = '', act = null) { const n = el('div', 'empty'); n.append(icon('layers'), el('h3', '', message), el('p', 'muted', sub)); if (act) n.append(act); return n; }
function note(message, warning = false) { const n = el('div', warning ? 'info warning' : 'info'); n.append(icon('info'), el('span', '', message)); return n; }
function line(name, value) { const n = el('div', 'details-row'); n.append(el('span', 'muted', name), el('span', '', value)); return n; }
function panel(title, right) { const n = el('section', 'panel'), h = el('div', 'panel-header'); h.append(el('h2', '', title)); if (right) h.append(right); n.append(h); return n; }
function field(label, value = '', options = {}) { const n = el('div', 'field'), id = `f-${crypto.randomUUID()}`, input = el(options.area ? 'textarea' : options.select ? 'select' : 'input'); input.id = id; input.value = value; if (!options.area && !options.select) input.type = options.type || 'text'; if (options.required !== false) input.required = true; if (options.placeholder) input.placeholder = options.placeholder; if (options.max) input.maxLength = options.max; if (options.area) input.rows = options.rows || 5; if (options.select) options.select.forEach(([v,t]) => { const o = el('option','',t); o.value = v; input.append(o); }); input.value = value; const l = el('label','',label); l.htmlFor = id; n.append(l); if (options.type === 'password') { const wrap = el('div','pw-wrap'), eye = el('button','pw-toggle','显示'); eye.type = 'button'; eye.setAttribute('aria-label','显示或隐藏密码'); eye.setAttribute('aria-pressed','false'); eye.onclick = () => { const shown = input.type === 'password'; input.type = shown ? 'text' : 'password'; eye.textContent = shown ? '隐藏' : '显示'; eye.setAttribute('aria-pressed', String(shown)); input.focus(); }; wrap.append(input, eye); n.append(wrap); } else n.append(input); if (options.help) n.append(el('p','help',options.help)); return { n, input, val: () => input.value.trim() }; }
// The version this page was served with. After the panel is upgraded, every response carries
// the new version; reload once so an open tab does not keep running the old interface.
const pageVersion = $('meta[name=junpanel-version]')?.content || '';
function checkVersion(served) {
  if (!served || !pageVersion || served === pageVersion) return;
  let tried = null; try { tried = sessionStorage.getItem('junpanel-reloaded-for'); } catch {}
  if (tried === served) return;
  try { sessionStorage.setItem('junpanel-reloaded-for', served); } catch {}
  location.reload();
}
const rendering = new Set();
class Superseded extends Error {}
async function api(path, data, method) {
  const epoch = state.epoch;
  const opts = { method: method || (data === undefined ? 'GET' : 'POST'), headers: {}, credentials: 'same-origin', signal: AbortSignal.timeout(85000) };
  if (opts.method !== 'GET') opts.headers['X-CSRF-Token'] = state.csrf;
  if (data !== undefined) { opts.headers['Content-Type'] = 'application/json'; opts.body = JSON.stringify(data); }
  const response = await fetch(`/api${path}`, opts);
  checkVersion(response.headers.get('X-JunPanel-Version'));
  let value; try { value = await response.json(); } catch { throw new Error('服务响应异常，请检查本机代理状态'); }
  if (!response.ok) { if (response.status === 401 && path !== '/login') showLogin(); throw new Error(value.error || `操作失败 (${response.status})`); }
  if (rendering.has(epoch) && epoch !== state.epoch) throw new Superseded('页面已切换');
  $('#footer-status').replaceChildren(el('span','status-dot'), document.createTextNode(` 已连接 · ${new Date().toLocaleTimeString('zh-CN', { hour12: false })}`));
  return value;
}
const modal = $('#modal');
let modalTimer = null;
function closeModal() { modal.close(); delete modal.dataset.job; clearInterval(modalTimer); modalTimer = null; $('#modal-content').replaceChildren(); $('#modal-footer').replaceChildren(); }
function openModal(title, content, actions = [], large = false) { closeModal(); modal.classList.toggle('large', large); $('#modal-title').textContent = title; $('#modal-content').append(content); $('#modal-footer').append(...actions); modal.showModal(); }
$('#modal-close').onclick = closeModal;
modal.addEventListener('cancel', () => { clearInterval(modalTimer); modalTimer = null; });
function formModal(title, fields, submitText, submit, options = {}) {
  const form = el('form'); if (options.note) form.append(note(options.note, options.warning)); fields.forEach(f => form.append(f.n)); const error = el('div','form-error'); form.append(error);
  const save = button(submitText, () => form.requestSubmit(), options.danger ? 'danger' : 'primary');
  form.onsubmit = async e => { e.preventDefault(); save.disabled = true; save.setAttribute('aria-busy', 'true'); error.textContent = ''; try { await submit(); } catch(e) { error.textContent = e.message; } finally { save.disabled = false; save.removeAttribute('aria-busy'); } };
  openModal(title, form, [button('取消', closeModal), save], options.large);
  return form;
}
function confirm(title, message, fn, danger = false) { const n = el('div'); n.append(el('p','',message)); const b = button('确认操作', async () => { b.disabled = true; b.setAttribute('aria-busy', 'true'); try { await fn(); } finally { b.disabled = false; b.removeAttribute('aria-busy'); } }, danger ? 'danger' : 'primary'); openModal(title, n, [button('取消', closeModal), b]); }
async function mutation(path, data, method) { const result = await api(path, data, method); closeModal(); if (result && result.id && result.state) { toast('任务已开始'); showJob(result.id); } else { toast('操作已完成'); await render(); } return result; }
function clearPage() { state.epoch++; state.timers.forEach(clearInterval); state.timers = []; if (state.socket) { state.socket.close(); state.socket = null; } }
function interval(fn, ms) { state.timers.push(setInterval(() => { if (!document.hidden) fn().catch(e => { $('#connection-error').hidden = false; $('#connection-error').textContent = e.message; }); }, ms)); }
function showLogin() { clearPage(); clearTimeout(appUpdateTimer); showAppUpdates([]); closeModal(); state.csrf = ''; $('#application').hidden = true; $('#login').hidden = false; }
function setSiteBadge(count) { const b = $('#site-badge'); b.hidden = count == null; b.textContent = count ?? ''; }
async function enter(session) { Object.assign(state, session); $('#login').hidden = true; $('#application').hidden = false; $('#demo-banner').hidden = !state.demo; $('#current-user').textContent = state.user; $('#user-avatar').textContent = (state.user || 'J').slice(0, 1).toUpperCase(); $('#login-password').value = ''; try { const v = sessionStorage.getItem('junpanel-upgraded'); if (v) { sessionStorage.removeItem('junpanel-upgraded'); toast(`已升级到 v${v}`); } } catch {} await navigate(location.hash.slice(1).split('?')[0] || 'overview'); const currentCSRF=state.csrf; Promise.allSettled([api('/sites'),api('/apps'),api('/alerts'),api('/upgrade')]).then(([sites,apps,alerts,upgrade])=>{if(state.csrf!==currentCSRF)return;if(sites.status==='fulfilled'){state.sites=inventorySites(sites.value);setSiteBadge(sites.value.error?null:inventorySites(sites.value).length);}if(apps.status==='fulfilled'){state.apps=apps.value; showAppUpdates(apps.value);}if(alerts.status==='fulfilled')setAlertBadge(alerts.value.active.length);if(upgrade.status==='fulfilled')setUpgradeBadge(upgrade.value.available?upgrade.value.latest.version:'');}); }
$('#login-form').onsubmit = async e => { e.preventDefault(); const b = $('#login-submit'); b.disabled = true; $('#login-error').textContent = ''; try { const r = await api('/login', { user: $('#login-user').value, password: $('#login-password').value, otp: $('#login-otp').value }); await enter(r); } catch(e) { $('#login-error').textContent = e.message; } finally { b.disabled = false; } };
$('#show-password').onclick = () => { const i = $('#login-password'); i.type = i.type === 'password' ? 'text' : 'password'; };
$('#logout').onclick = async () => { try { await api('/logout', {}); } finally { showLogin(); } };
$('#mobile-menu').onclick = () => $('#sidebar').classList.toggle('open');
$('#sidebar-mask').onclick = () => $('#sidebar').classList.remove('open');
// The theme setting is "auto" (follow the system, also while the page is open), "light" or "dark".
const themeModes = ['auto', 'light', 'dark'], themeNames = { auto: '跟随系统', light: '浅色', dark: '深色' }, themeIcons = { auto: 'monitor', light: 'sun', dark: 'moon' };
const systemDark = matchMedia('(prefers-color-scheme: dark)');
let themeMode = 'light'; try { const saved = localStorage.getItem('junpanel-theme'); if (themeModes.includes(saved)) themeMode = saved; } catch {}
function applyTheme(mode = themeMode) {
  themeMode = mode;
  document.documentElement.dataset.theme = mode === 'auto' ? (systemDark.matches ? 'dark' : 'light') : mode;
  const toggle = $('#theme-toggle'), title = `主题：${themeNames[mode]}（点击切换）`;
  toggle.replaceChildren(icon(themeIcons[mode])); toggle.title = title; toggle.setAttribute('aria-label', title);
  $$('.chart').forEach(c => c._draw && c._draw());
}
applyTheme();
requestAnimationFrame(() => requestAnimationFrame(() => { document.documentElement.dataset.ready = '1'; }));
systemDark.addEventListener('change', () => { if (themeMode === 'auto') applyTheme(); });
$('#upgrade-pill').onclick = () => upgradeDialog().catch(e => toast(e.message, true));
$('#theme-toggle').onclick = () => { const next = themeModes[(themeModes.indexOf(themeMode) + 1) % themeModes.length]; applyTheme(next); try { localStorage.setItem('junpanel-theme', next); } catch {} toast(`主题：${themeNames[next]}`); };
$$('#nav [data-route]').forEach(b => b.onclick = () => navigate(b.dataset.route));
window.addEventListener('hashchange', () => { const r = location.hash.slice(1).split('?')[0]; if (state.csrf && r !== state.route) navigate(r); });
let lastActivity = 0;
['pointerdown','keydown'].forEach(type => document.addEventListener(type, () => { if (!state.csrf || Date.now() - lastActivity < 60000) return; lastActivity = Date.now(); api('/heartbeat', {}).catch(() => {}); }, { passive: true }));
async function navigate(route) { state.route = routes[route] ? route : 'overview'; history.replaceState(null, '', `#${state.route}`); $('#sidebar').classList.remove('open'); await render(); }
function drawChrome() {
  const r = routes[state.route], group = r[3], siblings = groupRoutes(group), label = groupLabel(group);
  const crumb = $('#breadcrumb'); crumb.replaceChildren();
  if (siblings.length > 1) crumb.append(el('span', '', label), el('span', 'sep', '/'));
  crumb.append(el('strong', '', siblings.length > 1 ? r[0] : label));
  document.title = `${siblings.length > 1 ? r[0] + ' · ' + label : label} · JunPanel`;
  document.body.dataset.route = state.route;
  $$('#nav .nav-link').forEach(n => { const active = n.dataset.group === group; n.classList.toggle('active', active); if (active) n.setAttribute('aria-current', 'page'); else n.removeAttribute('aria-current'); });
  const sub = $('#subnav'); sub.hidden = siblings.length < 2;
  sub.replaceChildren(...siblings.map(s => { const b = el('button', `subnav-item${s === state.route ? ' active' : ''}`, routes[s][0]); if (s === 'installed') { b.id = 'installed-tab'; b.textContent = installedLabel(); } b.type = 'button'; b.onclick = () => navigate(s); return b; }));
  // With tabs the tab row names the page, so the h1 is kept for screen readers only.
  $('#page-title').textContent = label; $('#page-title').classList.toggle('sr-only', siblings.length > 1); $('#rename-host').hidden = true;
  $('#page-description').className = ''; $('#page-description').textContent = r[1]; $('#page-bar').classList.toggle('ov', state.route === 'overview');
}
const renderers = () => ({ overview: overviewPage, apps: appsPage, installed: appsPage, sites: sitesPage, certs: certsPage, databases: databasesPage, containers: containersPage, projects: projectsPage, images: imagesPage, networks: networksPage, volumes: volumesPage, terminal: terminalPage, files: filesPage, schedules: schedulesPage, backups: backupsPage, alerts: alertsPage, firewall: firewallPage, jobs: jobsPage, audit: auditPage, logins: loginsPage, syslog: syslogPage, security: securityPage, access: accessPage, upgrade: upgradePage });
async function render() {
  clearPage(); const epoch = state.epoch; drawChrome(); $('#connection-error').hidden = true;
  $('#page-actions').replaceChildren(); view.replaceChildren(el('div','skeleton','正在加载…'));
  rendering.add(epoch);
  try { const n = await renderers()[state.route](); if (epoch !== state.epoch) return; view.replaceChildren(n); }
  catch(e) { if (epoch !== state.epoch || e instanceof Superseded) return; view.replaceChildren(empty('暂时无法读取', e.message), button('重新连接', render, 'secondary','refresh')); }
  finally { rendering.delete(epoch); }
}
function action(...buttons) { $('#page-actions').append(...buttons); }
function table(headers) { const wrap = el('div','table-wrap'), t = el('table','data-table'), head = el('thead'), row = el('tr'), body = el('tbody'); headers.forEach(h => row.append(el('th','',h))); head.append(row); t.append(head,body); wrap.append(t); return { n: wrap, body }; }
function cells(body, ...values) { const r = el('tr'); values.forEach(v => { const c = el('td'); c.append(v instanceof Node ? v : document.createTextNode(String(v))); r.append(c); }); body.append(r); return r; }
function ops(...buttons) { const n = el('div','table-ops'); n.append(...buttons); return n; }
function titleCell(title, sub, symbol = 'box') { const n = el('div','table-name'), texts = el('div'); texts.append(el('strong','',title), el('small','muted',sub)); n.append(icon(symbol),texts); return n; }
function link(url, text) { const n = el('a','domain-link',text); n.href = url; n.target = '_blank'; n.rel = 'noopener noreferrer'; return n; }
function siteDomains(s) { const n = el('div','domain-links'); s.domains.forEach(d => n.append(link(`https://${d}`, `${d} ↗`))); return n; }
// Bundled logos (web/icons/<template>.svg); any other template shows its initial.
const appIcons = new Set(["actual", "audiobookshelf", "codeserver", "cyberchef", "drawio", "excalidraw", "freshrss", "gitea", "gotify", "homebox", "ittools", "jellyfin", "kavita", "kuma", "linkding", "mealie", "memos", "mysql", "n8n", "navidrome", "nextcloud", "ntfy", "openwebui", "postgres", "redis", "stirlingpdf", "trilium", "vaultwarden", "wordpress"]);
function appLogo(t) {
  const letter = (t.name || t.key || 'A').slice(0, 1).toUpperCase(), n = el('div', `app-logo ${t.key || ''}`, letter);
  if (!appIcons.has(t.key)) return n;
  const img = el('img'); img.src = `/icons/${t.key}.svg`; img.alt = ''; img.width = 26; img.height = 26; img.loading = 'lazy'; img.decoding = 'async';
  img.onerror = () => { n.classList.remove('has-icon'); n.replaceChildren(letter); };
  n.classList.add('has-icon'); n.replaceChildren(img); return n;
}
function meter(value) { const p = el('progress','progress'); p.max = 100; p.value = Math.max(0,Math.min(100,value || 0)); return p; }
const cssVar = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
// series: [[key, label, color variable]]; max = 100 for percentages, 0 to scale to the data (bytes/s).
function chart(history, series, max = 100, withDate = false) {
  const canvas = el('canvas', 'chart'); canvas.setAttribute('aria-label', series.map(s => s[1]).join(' / ') + '，可用左右方向键查看每个时间点'); canvas.setAttribute('role', 'img'); canvas.tabIndex = 0;
  const left = 58, right = 14, top = 30, bottom = 28, H = 240; let hover = null, geo = null;
  const when = (s, full) => new Date(s).toLocaleString('zh-CN', { hour12: false, ...(withDate || full ? { month: '2-digit', day: '2-digit' } : {}), hour: '2-digit', minute: '2-digit', ...(full && !withDate ? { second: '2-digit' } : {}) });
  const value = v => max ? `${Number(v).toFixed(1)}%` : `${bytes(v)}/s`;
  canvas._draw = () => {
    // Layout width, and a bitmap scaled by the page zoom as well as the screen, so a zoomed page stays sharp.
    const rect = canvas.getBoundingClientRect(), w = canvas.clientWidth; if (!w || !rect.width) return; const dpr = (devicePixelRatio || 1) * (rect.width / w), h = H;
    canvas.width = w * dpr; canvas.height = h * dpr; const ctx = canvas.getContext('2d'); ctx.scale(dpr, dpr);
    const muted = cssVar('--muted'), grid = cssVar('--line-soft'), font = getComputedStyle(document.body).fontFamily, mono = cssVar('--font-mono') || 'monospace';
    const all = series.flatMap(([k]) => history.map(p => Number(p[k] || 0))), peak = max || Math.max(1024, ...all) * 1.2, n = history.length;
    ctx.font = `13px ${font}`; ctx.textBaseline = 'middle';
    for (let i = 0; i <= 4; i++) { const y = top + (h - top - bottom) * i / 4; ctx.strokeStyle = grid; ctx.setLineDash(i && i < 4 ? [2, 4] : []); ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(w - right, y); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = muted; ctx.textAlign = 'right'; ctx.fillText(max ? `${Math.round(peak * (1 - i / 4))}%` : `${bytes(peak * (1 - i / 4))}/s`, left - 8, y); }
    let lx = left; series.forEach(([, label, color]) => { ctx.fillStyle = cssVar(color); ctx.beginPath(); ctx.arc(lx + 4, 10, 4, 0, 7); ctx.fill(); ctx.fillStyle = muted; ctx.textAlign = 'left'; ctx.fillText(label, lx + 14, 10); lx += ctx.measureText(label).width + 38; });
    geo = null; if (n < 2) { ctx.textAlign = 'center'; ctx.fillStyle = muted; ctx.fillText('等待更多采样…', (left + w - right) / 2, h / 2); return; }
    const x = i => left + (w - left - right) * i / (n - 1), y = v => h - bottom - Math.min(peak, Number(v || 0)) / peak * (h - top - bottom);
    ctx.fillStyle = muted; ctx.textAlign = 'left'; ctx.fillText(when(history[0].at), left, h - 10); ctx.textAlign = 'right'; ctx.fillText(when(history[n - 1].at), w - right, h - 10);
    series.forEach(([key, , colorVar]) => {
      const color = cssVar(colorVar), pts = history.map((p, i) => [x(i), y(p[key])]);
      ctx.beginPath(); pts.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke();
      ctx.lineTo(w - right, h - bottom); ctx.lineTo(left, h - bottom); ctx.closePath(); const g = ctx.createLinearGradient(0, top, 0, h - bottom); g.addColorStop(0, color + '38'); g.addColorStop(1, color + '00'); ctx.fillStyle = g; ctx.fill();
    });
    geo = { x, y, n };
    if (hover == null || hover >= n) return;
    const hx = x(hover), p = history[hover];
    ctx.strokeStyle = muted; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(hx, top - 4); ctx.lineTo(hx, h - bottom); ctx.stroke(); ctx.setLineDash([]);
    series.forEach(([key, , colorVar]) => { ctx.beginPath(); ctx.arc(hx, y(p[key]), 4.5, 0, 7); ctx.fillStyle = cssVar('--card'); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = cssVar(colorVar); ctx.stroke(); });
    const rows = series.map(([key, label, colorVar]) => [label, value(p[key]), cssVar(colorVar)]), head = when(p.at, true);
    ctx.font = `12px ${mono}`; const bw = Math.max(ctx.measureText(head).width, ...rows.map(r => ctx.measureText(`${r[0]}  ${r[1]}`).width + 16)) + 24, bh = 16 + 20 + rows.length * 20;
    const bx = hx + 14 + bw > w - 4 ? hx - 14 - bw : hx + 14, by = top + 4;
    ctx.fillStyle = cssVar('--card'); ctx.strokeStyle = cssVar('--line'); ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 8); ctx.fill(); ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = muted; ctx.fillText(head, bx + 12, by + 18);
    rows.forEach(([label, text, color], i) => { const ry = by + 18 + 20 * (i + 1); ctx.fillStyle = color; ctx.fillRect(bx + 12, ry - 4, 8, 8); ctx.fillStyle = cssVar('--text'); ctx.fillText(label, bx + 26, ry); ctx.textAlign = 'right'; ctx.fillText(text, bx + bw - 12, ry); ctx.textAlign = 'left'; });
  };
  const at = e => { if (!geo) return; const r = canvas.getBoundingClientRect(), w = canvas.clientWidth, x = (e.clientX - r.left) * (w / r.width), i = Math.round((x - left) / ((w - left - right) / (geo.n - 1))); hover = Math.max(0, Math.min(geo.n - 1, i)); canvas._draw(); };
  canvas.addEventListener('pointermove', at); canvas.addEventListener('pointerdown', at);
  canvas.addEventListener('pointerleave', () => { hover = null; canvas._draw(); });
  canvas.addEventListener('blur', () => { hover = null; canvas._draw(); });
  canvas.addEventListener('keydown', e => { if (!geo || !['ArrowLeft', 'ArrowRight', 'Home', 'End', 'Escape'].includes(e.key)) return; e.preventDefault(); hover = e.key === 'Escape' ? null : e.key === 'Home' ? 0 : e.key === 'End' ? geo.n - 1 : Math.max(0, Math.min(geo.n - 1, (hover ?? geo.n - 1) + (e.key === 'ArrowLeft' ? -1 : 1))); canvas._draw(); });
  const observer = new ResizeObserver(() => { if (!canvas.isConnected) { observer.disconnect(); return; } canvas._draw(); }); observer.observe(canvas); return canvas;
}
// Whether a site answers: asked of the local Caddy by the panel, shown instead of where a site came from.
const healthLabels = { up: ['运行中', 'ok'], error: ['后端异常', 'bad'], down: ['未响应', 'bad'], tls: ['证书未就绪', 'warn'], unknown: ['未检查', ''] };
function healthTag(h) { if (!h) return tag('检查中…', 'blue'); const [text, kind] = healthLabels[h.state] || healthLabels.unknown, t = tag(h.state === 'error' && h.code ? `${text} ${h.code}` : text, kind); if (h.scheme) t.title = `${h.scheme.toUpperCase()} 返回 ${h.code}`; return t; }
function healthNote(h) { return ({ up: h.scheme ? `${h.scheme.toUpperCase()} · 返回 ${h.code}` : '正常', error: `网站后端没有正常响应（${h.code || '无'}）`, down: '本机的 Caddy 没有应答', tls: '证书还没签发好', unknown: '通配符等地址不检查' })[h.state] || ''; }
// With several domains the first one that is not running decides what is shown.
function worstHealth(map, domains) { const list = (domains || []).map(d => map[String(d).toLowerCase()]).filter(Boolean); return list.find(h => h.state !== 'up') || list[0]; }
// Where each domain points, as a small line under the site: this machine, another one (normal behind a relay or CDN), or nowhere.
function dnsLines(domains) { const box = el('div', 'dns-lines'); box.dataset.domains = JSON.stringify(domains); box.append(el('small', 'muted', '正在查询解析…')); return box; }
function fillDNS(boxes, map) {
  boxes.forEach(box => {
    const domains = JSON.parse(box.dataset.domains); box.replaceChildren();
    if (!map) { box.append(el('small', 'muted', '解析查询失败')); return; }
    domains.forEach(d => {
      const v = map[String(d).toLowerCase()]; if (!v) return;
      const text = { local: `${(v.ips || [])[0] || ''} · 指向本机`, other: `${(v.ips || []).join('、')} · 指向其它服务器（经线路机或 CDN 时正常）`, none: '没有解析记录，请检查域名的 A 记录', error: '解析查询失败，稍后再试' }[v.state] || '';
      const line = el('small', `dns-line ${v.state === 'local' ? 'ok' : v.state === 'other' ? 'info' : 'bad'}`, domains.length > 1 ? `${d} → ${text}` : `→ ${text}`); box.append(line);
    });
  });
}
async function loadSiteDNS(boxes) { if (!boxes.length) return; try { const d = await api('/sites/dns'); fillDNS(boxes, d.hosts || {}); } catch (e) { if (!(e instanceof Superseded)) fillDNS(boxes, null); } }
async function loadSiteHealth(apply) { try { const d = await api('/sites/health'); apply(d.hosts || {}); } catch (e) { if (!(e instanceof Superseded)) apply(null); } }
function inventorySites(data) {
  return [...(data.sites || []), ...(data.external_hosts || []).map(host=>({name:host,domains:[host],kind:'existing',readonly:true,sources:(data.caddy_sources || []).filter(source=>(source.hosts || []).includes(host)).map(source=>source.config)}))];
}
function accessLabel() { return location.protocol==='https:'?'HTTPS 加密访问':'本机 / SSH 访问'; }
// The name at the top of the overview: a label kept by the panel, the server's own hostname is not changed.
function renameHost(current, system) {
  const name = field('显示名称', current, { required: false, max: 40, placeholder: system || '本机', help: `只改面板里的称呼，服务器的主机名${system ? `（${system}）` : ''}不会变。留空则恢复使用主机名。` });
  const f = el('form'); f.append(name.n);
  const save = button('保存', async () => { await mutation('/display-name', { name: name.val() }); }, 'primary');
  f.onsubmit = e => { e.preventDefault(); save.click(); };
  openModal('修改显示名称', f, [button('取消', closeModal), save]); name.input.focus();
}
async function overviewPage() {
  const data = await api('/overview'), n = el('div'); let choice = 0, range = 'live', past = null, pastAt = 0, alertsSeen = null;
  const ranges = [['live', '实时'], ['1h', '1 小时'], ['6h', '6 小时'], ['24h', '24 小时'], ['7d', '7 天']];
  async function loadPast() { if (range === 'live') return; const want = range; try { const r = await api(`/history?range=${want}`); if (range === want) { past = r; pastAt = Date.now(); drawMonitor && drawMonitor(); } } catch (e) { toast(e.message, true); } }
  let drawMonitor = null;
  function paint(d) {
    const visibleSites = inventorySites(d), h = d.host || {}, disk = h.disk || {}, containers = d.containers || [], running = containers.filter(c => c.state === 'running').length;
    state.sites = visibleSites; state.apps = d.apps || []; setSiteBadge(d.sites_error || d.caddy_error ? null : visibleSites.length); setAlertBadge(d.alerts_active); setUpgradeBadge(d.update_available);
    n.replaceChildren();
    for (const problem of [d.host_error, d.sites_error, d.apps_error, d.caddy_error, d.docker_error]) if (problem) n.append(note(problem, true));
    const cores = h.cores || 1, load = (h.load || [])[0] || 0, mem = h.mem_total ? h.mem_used / h.mem_total * 100 : 0, used = disk.total ? disk.used / disk.total * 100 : 0;
    const calm = !(d.alerts_active > 0), installed = (d.apps || []).filter(a => !a.removed);
    const caddy = (d.caddy_state || '').trim(), caddyLabel = { active: '运行中', inactive: '已停止', failed: '失败', activating: '启动中', deactivating: '停止中', reloading: '重载中' }[caddy] || '未知';

    // Title row: the host is the subject of the screen; the line under its name is what needs doing.
    const finding = $('#page-description'), acts = el('div');
    finding.className = 'ov-finding'; finding.replaceChildren();
    finding.append(el('span', `lamp ${calm ? 'ok' : 'warn'}`), el('strong', '', calm ? '一切运行正常' : `${d.alerts_active} 条告警待处理`), el('span', '', `已运行 ${uptime(h.uptime)} · ${h.os || 'Linux'} · ${cores} 核`));
    const shownName = d.display_name || h.hostname || '本机', rename = $('#rename-host');
    $('#page-title').textContent = shownName; rename.hidden = false; rename.onclick = () => renameHost(d.display_name || '', h.hostname || '');
    if (!calm) acts.append(button('安装应用', () => navigate('apps'), 'secondary'), button('查看告警', () => navigate('alerts'), 'primary'));
    else acts.append(button('安装应用', () => navigate('apps'), 'primary'));
    if (d.update_available) { const up = button(`升级到 v${d.update_available}`, () => upgradeDialog(), 'secondary'); up.title = `当前版本 v${d.version}`; acts.prepend(up); }
    $('#page-actions').replaceChildren(...acts.children);

    // The way a request travels through this host, drawn like the sign-in sketch; every stop is live and opens its page.
    const route = el('section', 'ov-path'), stops = el('div', 'ov-stops'), stopped = containers.length - running, siteError = d.sites_error || d.caddy_error;
    route.setAttribute('aria-label', '运行链路');
    [['入口', location.protocol === 'https:' ? 'HTTPS' : '本机', accessLabel(), 'ok', ''],
     ['Caddy', caddyLabel, '反向代理与证书', caddy === 'active' ? 'ok' : 'bad', 'sites'],
     ['网站', siteError ? '—' : String(visibleSites.length), siteError ? '读取未完成' : `${visibleSites.filter(s => s.readonly || s.enabled).length} 个启用`, siteError ? 'bad' : 'ok', 'sites'],
     ['应用', d.apps_error ? '—' : String(installed.length), '来自应用商店', d.apps_error ? 'bad' : 'ok', 'installed'],
     ['容器', d.docker_error ? '—' : `${running}/${containers.length}`, d.docker_error ? 'Docker 连接失败' : stopped ? `${stopped} 个已停止` : '全部运行', d.docker_error ? 'bad' : stopped ? 'off' : 'ok', 'containers']
    ].forEach(([label, value, sub, tone, to], i) => {
      if (i) stops.append(el('span', 'ov-link'));
      const s = el(to ? 'button' : 'div', 'ov-stop'), top = el('span', 'ov-stop-label');
      if (to) { s.type = 'button'; s.onclick = () => navigate(to); }
      top.append(el('i', `ov-dot ${tone}`), label); s.append(top, el('strong', 'ov-figure', value), el('small', '', sub)); stops.append(s);
    });
    const alarm = el('button', `ov-stop ov-alarm${calm ? '' : ' bad'}`), alarmTop = el('span', 'ov-stop-label'); alarm.type = 'button'; alarm.onclick = () => navigate('alerts');
    alarmTop.append(el('i', `ov-dot ${calm ? 'ok' : 'bad'}`), '告警'); alarm.append(alarmTop, el('strong', 'ov-figure', String(d.alerts_active || 0)), el('small', '', calm ? '无待处理' : '需要处理'));
    route.append(stops, alarm);

    // Resources: the readings are the chart's switches, so one figure never appears twice.
    const choices = [['CPU', [['cpu', 'CPU', '--primary']], 100], ['内存', [['memory', '内存', '--primary']], 100], ['流量', [['rx', '下行', '--primary'], ['tx', '上行', '--chart-2']], 0], ['磁盘', [['disk', '磁盘 /', '--primary']], 100]];
    if (range === 'live' && choice === 3) choice = 0;
    const usage = el('section', 'panel ov-usage'), uhead = el('div', 'panel-header'), rangeTabs = el('div', 'range-tabs'), readings = el('div', 'ov-kpis'), box = el('div', 'ov-chart');
    rangeTabs.append(...ranges.map(([v, t]) => { const b = button(t, () => { range = v; past = null; paint(d); }, 'quiet small'); b.classList.toggle('active', v === range); b.setAttribute('aria-pressed', String(v === range)); return b; }));
    uhead.append(el('h2', '', '资源'), rangeTabs);
    drawMonitor = () => { const live = range === 'live'; if (!live && (!past || past.range !== range)) { box.replaceChildren(el('p', 'muted ov-quiet', '加载中…')); return; } box.replaceChildren(live || past.points.length ? chart(live ? h.history || [] : past.points, choices[choice][1], choices[choice][2], !live && range !== '1h' && range !== '6h') : empty('还没有历史数据', '面板每分钟记录一次，稍后再来看。')); };
    const kpiButtons = [['CPU', h.cpu == null ? '—' : `${Number(h.cpu).toFixed(1)}%`, `负载 ${Number(load).toFixed(2)} · ${cores} 核`, h.cpu],
      ['内存', `${mem.toFixed(1)}%`, `${bytes(h.mem_used)} / ${bytes(h.mem_total)}`, mem],
      ['网络', `↓ ${bytes(h.rx)}/s`, `↑ ${bytes(h.tx)}/s · 累计 ${bytes(h.rx_total)}`, null],
      ['磁盘 /', `${used.toFixed(1)}%`, `${bytes(disk.used)} / ${bytes(disk.total)}`, used]
    ].map(([label, value, sub, pct], i) => {
      const b = el('button', 'ov-kpi'); b.type = 'button';
      b.append(el('span', 'ov-kpi-label', label), el('strong', 'ov-figure', value));
      if (pct != null) { const m = el('span', `ov-meter${pct >= 90 ? ' bad' : pct >= 75 ? ' warn' : ''}`), f = el('i'); f.style.width = `${Math.max(0, Math.min(100, Number(pct) || 0)).toFixed(1)}%`; m.append(f); b.append(m); }
      b.append(el('small', '', sub));
      b.onclick = () => { if (i === 3 && range === 'live') { range = '1h'; past = null; choice = 3; paint(d); return; } choice = i; mark(); drawMonitor(); };
      return b;
    });
    const mark = () => kpiButtons.forEach((b, i) => { b.classList.toggle('active', i === choice); b.setAttribute('aria-pressed', String(i === choice)); });
    mark(); readings.append(...kpiButtons); drawMonitor();
    if (range !== 'live' && (!past || Date.now() - pastAt > 60000)) loadPast();
    usage.append(uhead, readings, box, el('p', 'chart-caption', range === 'live' ? '实时：每 5 秒采样，保存最近 10 分钟。流量已排除容器虚拟网卡。' : '历史：每分钟记录一次平均值，保存 7 天；时间较长时合并成更粗的点。'));

    // Alerts beside the resources: the screen's finding with its evidence.
    const alertsPanel = panel('待处理告警', button('全部告警', () => navigate('alerts'), 'quiet small')), alertList = el('div');
    const fillAlerts = list => {
      alertList.replaceChildren();
      if (!list) { alertList.append(el('p', 'muted ov-quiet', '正在读取…')); return; }
      if (!list.length) { alertList.append(el('p', 'muted ov-quiet', '没有未解决的告警，面板每 30 秒检查一次。')); return; }
      list.slice(0, 3).forEach(a => { const r = el('button', 'resource-row activity-button'), t = el('div'); r.type = 'button'; t.append(el('strong', 'resource-name', a.title), el('small', '', a.detail)); r.append(t, tag(a.severity === 'critical' ? '严重' : '警告', a.severity === 'critical' ? 'bad' : 'warn')); r.onclick = () => navigate('alerts'); alertList.append(r); });
    };
    alertsPanel.append(alertList);
    if (calm) fillAlerts([]); else { fillAlerts(alertsSeen); api('/alerts').then(r => { alertsSeen = r.active || []; fillAlerts(alertsSeen); }).catch(() => fillAlerts([])); }

    const activity = panel('最近任务', button('全部任务', () => navigate('jobs'), 'quiet small'));
    if (!d.jobs?.length) activity.append(el('p', 'muted ov-quiet', '部署、备份和容器操作会记录在这里。'));
    (d.jobs || []).slice(0, 3).forEach(j => { const b = el('button', 'resource-row activity-button'), l = el('div', 'resource-left'), t = el('div'); b.type = 'button'; t.append(el('strong', 'resource-name', j.title), el('small', '', date(j.started))); l.append(t); b.append(l, jobTag(j)); b.onclick = () => showJob(j.id); activity.append(b); });

    // Sites and containers side by side, four rows each so the pair ends level.
    const sites = panel('网站', button('全部网站', () => navigate('sites'), 'quiet small'));
    if (!visibleSites.length) sites.append(el('p', 'muted ov-quiet', siteError || '这里会显示面板创建的网站和原有 Caddy 域名。'));
    const checked = []; visibleSites.slice(0, 4).forEach(s => { const r = el('div', 'resource-row'), l = el('div', 'resource-left'), t = el('div'), active = s.readonly || s.enabled, sub = el('small', '', s.readonly ? '正在检查…' : s.domains.join(' · ')), slot = el('span'); t.append(el('strong', 'resource-name', s.name), sub); l.append(t); slot.append(active ? healthTag(null) : tag('已停用')); r.append(l, slot); sites.append(r); if (active) checked.push({ s, sub, slot }); });
    if (checked.length) loadSiteHealth(map => checked.forEach(({ s, sub, slot }) => { const hh = map ? worstHealth(map, s.domains) : null; slot.replaceChildren(map ? healthTag(hh || { state: 'unknown' }) : tag('未知')); if (s.readonly) sub.textContent = map ? healthNote(hh || { state: 'unknown' }) : '无法检查'; }));
    const dockerPanel = panel('容器', button('全部容器', () => navigate('containers'), 'quiet small'));
    if (d.docker_error) dockerPanel.append(note(d.docker_error, true));
    else if (!containers.length) dockerPanel.append(el('p', 'muted ov-quiet', '系统 Docker 当前没有任何容器。'));
    else containers.slice(0, 4).forEach(c => { const r = el('div', 'resource-row'), t = el('div'); t.append(el('strong', 'resource-name', c.name), el('small', '', c.image)); r.append(t, containerStatus(c)); dockerPanel.append(r); });

    const info = panel('系统信息'); info.classList.add('sysinfo', 'ov-facts');
    const facts = el('div', 'ov-facts-grid');
    [['发行版本', h.os || 'Linux'], ['内核版本', h.kernel || '—'], ['处理器', `${cores} 核`], ['交换分区', `${bytes(h.swap_used)} / ${bytes(h.swap_total)}`], ['运行时间', uptime(h.uptime)], ['面板版本', d.version ? `v${d.version}` : '—'], ['访问方式', accessLabel()], ['Docker', d.docker_error ? '连接失败' : '运行中']].forEach(([a, b]) => facts.append(line(a, b)));
    info.append(facts);

    const rowA = el('div', 'ov-row ov-row-main'), stack = el('div', 'ov-stack'), rowB = el('div', 'ov-row ov-row-half');
    stack.append(alertsPanel, activity); rowA.append(usage, stack); rowB.append(sites, dockerPanel);
    n.append(route, rowA, rowB, info);
  }
  paint(data);
  const epoch = state.epoch; interval(async () => { const d = await api('/overview'); if (epoch === state.epoch) { paint(d); $('#connection-error').hidden = true; } }, 10000); return n;
}
// The main Caddyfile in an editor: the sites that existed before the panel, or anything it has no form for.
// Saving keeps the old file, lets Caddy validate the new one and only then reloads; a failure puts the old file back.
async function caddyEditor(focus, file) {
  const data = await api(`/caddy/config${file ? `?file=${encodeURIComponent(file)}` : ''}`);
  const area = el('textarea', 'code-editor'); area.value = data.content; area.spellcheck = false; area.wrap = 'off'; area.readOnly = !data.editable; area.setAttribute('aria-label', `Caddy 配置文件 ${data.path}`);
  area.addEventListener('keydown', e => { if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.altKey && !area.readOnly) { e.preventDefault(); area.setRangeText('\t', area.selectionStart, area.selectionEnd, 'end'); } });
  const wrap = el('div', 'field');
  if (data.files.length > 1) {
    const pick = el('select'); pick.setAttribute('aria-label', '选择配置文件');
    data.files.forEach(f => { const o = el('option', '', f === data.files[0] ? `${f}（主配置）` : f); o.value = f; pick.append(o); }); pick.value = data.path;
    pick.onchange = () => { if (area.value === data.content || window.confirm('当前文件的修改还没保存，确定切换吗？')) caddyEditor(null, pick.value); else pick.value = data.path; };
    wrap.append(pick);
  } else wrap.append(el('label', '', data.path));
  wrap.append(area);
  const text = !data.editable
    ? '当前安装的服务权限不允许面板修改这个文件，现在只能查看。把面板升级到最新版本后就可以在这里编辑。'
    : data.main
      ? `保存时面板先备份当前文件，再让 Caddy 校验，通过才重载，失败会自动还原。文件里的“${data.link}”是面板的接入行，不能删除。主配置引用的同目录文件可以在上面切换。`
      : '这是主配置引用的文件。保存时面板先备份当前文件，再让 Caddy 校验，通过才重载，失败会自动还原。';
  const form = formModal('Caddy 配置', [{ n: wrap }], '保存并重载', async () => {
    await api('/caddy/config', { file: data.path, content: area.value, sha: data.sha }); closeModal(); toast('Caddy 配置已保存并重载'); await render();
  }, { large: true, note: text, warning: !data.editable });
  const save = $('#modal-footer').lastElementChild; if (!data.editable) save.disabled = true;
  if (data.backups.length) $('#modal-footer').prepend(button(`历史版本（${data.backups.length}）`, () => caddyHistory(data), 'secondary'));
  if (focus) { const at = data.content.indexOf(focus); if (at >= 0) { const line = data.content.slice(0, at).split('\n').length - 1; area.setSelectionRange(at, at + focus.length); area.scrollTop = Math.max(0, line * 20 - 80); } }
  area.focus({ preventScroll: true });
  return form;
}
function caddyHistory(data) {
  const n = el('div'); n.append(note('每次保存前，面板都会留下上一版（最多保留 30 份）。恢复也是一次保存：会先备份现在的文件，校验通过才生效。'));
  const t = table(['时间', '大小', '操作']);
  data.backups.forEach(b => cells(t.body, date(b.time), bytes(b.size), ops(
    button('查看', async () => { const v = await api(`/caddy/config/backups/${b.id}`); const pre = el('pre', 'log-view', v.content); openModal(`历史版本 ${date(b.time)}`, pre, [button('返回', () => caddyHistory(data)), button('关闭', closeModal)], true); }, 'quiet small'),
    button('恢复', () => confirm('恢复这一版 Caddy 配置', `将用 ${date(b.time)} 的版本替换现在的 Caddy 主配置；现在的文件会先备份，校验通过后才重载。`, async () => { await api('/caddy/config/restore', { id: b.id, sha: data.sha }); closeModal(); toast('已恢复并重载'); await render(); }), 'quiet small'))));
  n.append(t.n); openModal('Caddy 配置历史版本', n, [button('关闭', closeModal)], true);
}
// Moves sites from the main Caddyfile into the panel's own list, so they are edited, stopped and removed like any other site.
function adoptForm(blocks, sha) {
  const list = el('div'); list.append(el('p', '', `将把下面 ${blocks.length} 个网站接管到面板：`));
  const ul = el('ul', 'adopt-list'); blocks.forEach(b => ul.append(el('li', '', `${b.hosts.join('、')} —— ${b.summary}`))); list.append(ul);
  const main=(state.caddySources||[]).find(x=>x.primary)?.config, others=[...new Set(blocks.map(b=>b.file).filter(f=>f&&f!==main))];
  if(others.length)list.append(note(`这些配置来自 ${others.join('、')}。如果有脚本会重新生成这些文件（例如应用自带的 install.sh），接管后再跑它会把旧配置写回去，造成域名重复、Caddy 拒绝重载。接管后请不要再重跑它，或去掉它生成 Caddy 配置的那一步。`,true));
  list.append(el('p', 'muted', '接管后，这些网站出现在下面的“网站”列表里，可以直接编辑域名、设置密码访问、停用或移除。原来的配置块会从 Caddyfile 里去掉，同时备份旧文件（在“Caddy 配置历史版本”里能找回）；校验或重载失败会自动还原，网站不会中断。'));
  confirm('接管到面板', '', async () => { const r = await api('/caddy/adopt', { sha, ids: blocks.map(b => b.id) }); closeModal(); toast(`已接管 ${r.adopted} 个网站`); await render(); });
  const box = $('#modal-content'); box.replaceChildren(list);
}
// Keeps a site where it is in its Caddy file and only lists it in the panel, for sites the panel cannot rewrite faithfully.
function linkForm(blocks, sha) {
  const hosts = [...new Set(blocks.flatMap(b => b.hosts))], list = el('div'); list.append(el('p', '', `将把下面 ${hosts.length} 个域名挂接到面板：`));
  const ul = el('ul', 'adopt-list'); blocks.forEach(b => ul.append(el('li', '', `${b.hosts.join('、')} —— ${b.info || b.reason || '自定义配置'}`))); list.append(ul);
  list.append(el('p', 'muted', '挂接不会改动任何 Caddy 配置文件，网站照常运行；它们会出现在“网站”列表里，点“修改配置”就能编辑，随时可以取消挂接。适合写有自定义证书、路径规则等面板无法改写的网站，也不会和生成这些文件的脚本冲突。'));
  confirm('挂接到面板', '', async () => { const r = await api('/caddy/link', { sha, hosts }); closeModal(); toast(`已挂接 ${r.linked} 个域名`); await render(); });
  const box = $('#modal-content'); box.replaceChildren(list);
}
// A static site adopted with its folder outside the panel's file area: its files belong to its own deployment.
function externalSite(s) { return s.kind==='static' && !!s.root && !!state.siteRoot && !s.root.startsWith(`${state.siteRoot}/sites/`); }
async function sitesPage() {
  const [data,adopt]=await Promise.all([api('/sites'),api('/caddy/adoptable').catch(e=>({error:e.message}))]), rows=data.sites, blockOf=host=>(adopt?.blocks||[]).find(b=>b.hosts.includes(host)), taken=new Set(rows.flatMap(s=>s.domains)), linkedHosts=(adopt?.linked||[]).filter(h=>!taken.has(h)), linkedSet=new Set(linkedHosts), externalHosts=(data.external_hosts||[]).filter(h=>!linkedSet.has(h)), linkedRows=linkedHosts.map(host=>{const bs=(adopt.blocks||[]).filter(b=>b.hosts.includes(host)),block=bs.find(b=>b.hosts[0]===host)||bs[0];return{name:host,domains:[host],kind:'linked',linked:true,block,file:block?.file,info:block?.info};}); state.sites=inventorySites(data); state.siteRoot=data.root; state.caddySources=data.caddy_sources; setSiteBadge(data.error?null:inventorySites(data).length); action(button('创建网站',()=>siteForm(),'primary','plus')); const n=el('div'),slots=[],dnsBoxes=[],watchHealth=()=>{loadSiteDNS(dnsBoxes);if(slots.length)loadSiteHealth(map=>slots.forEach(({domains,slot})=>slot.replaceChildren(map?healthTag(worstHealth(map,domains)||{state:'unknown'}):tag('未知'))));};n.append(note('网站使用系统 Caddy 自动签发 HTTPS。域名需先解析到服务器，80/443 需已可达。面板创建的网站在下面的列表里编辑；面板之前就有的网站，点“修改配置”直接改 Caddy 配置。'));
  if(data.error)n.append(note(data.error,true));
  if(data.caddy_sources?.length){const sources=panel('Caddy 配置来源',tag(`${data.caddy_sources.length} 份配置`,'blue'));sources.classList.add('existing-site-list');sources.append(el('p','muted','从系统主配置及运行中的 Caddy 进程发现。这里只读取配置文件；原有实例不由面板重载，磁盘配置可能与当前内存配置不同。'));for(const source of data.caddy_sources){const row=el('div','resource-row'),text=el('div');text.append(el('strong','resource-name',source.config),el('small','muted',`PID ${source.pids?.length?source.pids.join(', '):'未关联'} · ${source.error?'读取失败':`${source.hosts?.length || 0} 个主机匹配`} · ${source.primary?'面板连接的主配置':'原有实例，只读'}`));if(source.error)text.append(el('p','form-error',source.error));const right=el('div','table-ops');if(source.primary&&!source.error)right.append(button('编辑配置',()=>caddyEditor(),'quiet small'));right.append(tag(source.error?'读取失败':'已读取',source.error?'bad':'ok'));row.append(text,right);sources.append(row);}n.append(sources);}
  if(externalHosts.length){if(adopt?.error)n.append(note(`“接管到面板”暂时不可用：${adopt.error}`,true));const canAdopt=(adopt?.blocks||[]).filter(b=>b.adoptable),canLink=(adopt?.blocks||[]).filter(b=>!b.adoptable&&b.hosts.some(h=>externalHosts.includes(h))),headRight=el('div','table-ops');if(canAdopt.length&&adopt.editable)headRight.append(button(`全部接管到面板（${canAdopt.length}）`,()=>adoptForm(canAdopt,adopt.sha),'secondary small'));if(canLink.length&&adopt&&!adopt.error)headRight.append(button(`全部挂接到面板（${canLink.length}）`,()=>linkForm(canLink,adopt.sha),'secondary small'));headRight.append(tag(`${externalHosts.length} 个域名`,'blue'));const existing=panel('原有 Caddy 网站',headRight);existing.classList.add('existing-site-list');existing.append(el('p','muted','已汇总系统主配置和其他运行中 Caddy 实例的配置。按域名去重；配置存在不代表网站已通过健康检查。'));for(const host of externalHosts){const r=el('div','resource-row'),t=el('div');t.append(el('strong','resource-name',host),el('small','muted','来源：'+((data.caddy_sources || []).filter(source=>(source.hosts || []).includes(host)).map(source=>source.config).join(' · ') || '系统 Caddy')));const slot=el('span'),dns=dnsLines([host]);dnsBoxes.push(dns);t.append(dns);slot.append(healthTag(null));slots.push({domains:[host],slot});const mine=(data.caddy_sources||[]).some(source=>source.primary&&(source.hosts||[]).includes(host)),right=el('div','table-ops'),block=blockOf(host);if(block?.adoptable&&adopt.editable)right.append(button('接管到面板',()=>adoptForm([block],adopt.sha),'quiet small'));else if(block){t.append(el('small','muted',`暂不能接管：${block.reason}。可以“挂接”：配置文件原样保留，只在面板里统一查看和编辑。`));if(adopt&&!adopt.error)right.append(button('挂接到面板',()=>linkForm([block],adopt.sha),'quiet small'));}else if(mine&&adopt&&!adopt.error)t.append(el('small','muted','没能在主 Caddyfile 及它引用的同目录文件里找到这个域名自己的站点块（可能写在其他目录的文件里，或写法太特殊），所以不能接管；点“修改配置”可查看配置。'));if(mine)right.append(button('修改配置',()=>caddyEditor(host,block?.file),'quiet small'));right.append(slot);r.append(t,right);existing.append(r);}n.append(existing);}
  if(!rows.length&&!linkedRows.length){n.append(note(externalHosts.length?'上方是已识别的原有网站。你还没有通过 JunPanel 新建网站；原有网站配置继续保留。':'尚未通过 JunPanel 创建网站，可创建静态网站或反向代理。'));watchHealth();return n;}
  const t=table(['网站 / 域名','类型','目录 / 上游','状态','管理']); [...rows,...linkedRows].forEach(s=>{if(s.linked){const name=el('div','site-title'),dnsBox=dnsLines(s.domains);dnsBoxes.push(dnsBox);name.append(el('strong','',s.name),el('small','muted',s.file?'来源：'+s.file:'配置已不在这些文件里，可以取消挂接'),dnsBox);const controls=[];if(s.block)controls.push(button('修改配置',()=>caddyEditor(s.name,s.file),'quiet small'));controls.push(button('取消挂接',()=>confirm(`取消挂接 ${s.name}`,'只是把它从面板的网站列表里拿掉，Caddy 配置文件不会改动，网站继续运行。',()=>mutation('/caddy/unlink',{hosts:[s.name]})),'quiet small'));const status=el('div','table-ops'),slot=el('span');slot.append(healthTag(null));slots.push({domains:s.domains,slot});status.append(slot);if(!s.block)status.append(tag('配置已不在','bad'));cells(t.body,name,'自定义配置',el('code','',s.info||'—'),status,ops(...controls));return;}const name=el('div','site-title'),dnsBox=dnsLines(s.domains);if(s.enabled&&!s.readonly)dnsBoxes.push(dnsBox);name.append(el('strong','',s.name),siteDomains(s));if(s.enabled&&!s.readonly)name.append(dnsBox);const controls=[button('编辑',()=>siteForm(s),'quiet small'),button(s.enabled?'停用':'启用',()=>confirm(`${s.enabled?'停用':'启用'} ${s.name}`, '配置通过校验后，将重载现有 Caddy。',()=>mutation(`/sites/${s.id}/toggle`,{})),'quiet small')];if(s.kind==='static'&&!externalSite(s))controls.unshift(button('文件',()=>{state.filePath=`/sites/${s.id}`;return navigate('files');},'quiet small'));controls.push(button('移除',()=>confirm(`移除 ${s.name}`,'仅移除站点配置并重载 Caddy；静态文件会保留。',()=>mutation(`/sites/${s.id}`,undefined,'DELETE'),true),'quiet small'));const status=el('div','table-ops');if(s.enabled&&!s.readonly){const slot=el('span');slot.append(healthTag(null));slots.push({domains:s.domains,slot});status.append(slot);}else status.append(tag(s.readonly?'原有配置':s.paused_by_app?'应用已卸载，已停用':'已停用',s.readonly?'blue':''));if(s.auth)status.append(tag('需要密码','blue'));if(s.allow_ips?.length)status.append(tag(`限 ${s.allow_ips.length} 个地址`,'blue'));cells(t.body,name,{static:'静态网站',proxy:'反向代理',redirect:'跳转网站'}[s.kind] || s.kind,el('code','',s.kind==='static'?s.root+(externalSite(s)?'（外部目录）':''):s.kind==='redirect'?`→ ${s.target}${s.keep_path?'（保留路径）':''} · ${s.permanent?301:302}`:s.upstream),status,ops(...controls));});n.append(t.n);watchHealth();return n;
}
function siteForm(site, app) {
  const name=field('网站名称',site?.name || app?.name || '',{max:60}), domains=field('域名',site?.domains.join('\n') || '',{area:true,rows:2,placeholder:'example.com\nwww.example.com',help:site?'改成新域名后保存，旧域名随即失效；别忘了把新域名解析到这台服务器。每行一个域名，中文域名请先转换为 Punycode。':'每行一个域名，中文域名请先转换为 Punycode。'}), kind=field('网站类型',site?.kind || 'proxy',{select:[['static','静态网站'],['proxy','反向代理'],['redirect','跳转网站']]}), upstream=field('上游地址',site?.upstream || (app?`http://127.0.0.1:${app.port}`:'http://127.0.0.1:8080'),{help:'完整的 http(s)://主机:端口；不包含路径。'});
  const target=field('跳转到',site?.target || '',{placeholder:'https://www.example.com',help:'完整的 http(s):// 网址。'}), code=field('跳转方式',site?.permanent?'301':'302',{select:[['302','临时跳转（302）'],['301','永久跳转（301，浏览器会记住）']]}), keep=field('访问路径',site && !site.keep_path?'0':'1',{select:[['1','保留（/a/b 跳到 目标/a/b）'],['0','不保留（都跳到目标地址）']]});
  const authUser=field('访问用户名',site?.auth_user || '',{required:false,max:32,placeholder:'留空表示不需要密码'}), authPass=field('访问密码','',{type:'password',required:false,max:72,placeholder:site?.auth?'留空则保持原密码':'至少 8 位',help:'打开网站时浏览器会要求输入这个用户名和密码。可点右侧“显示”核对输入。'}), authPass2=field('再次输入访问密码','',{type:'password',required:false,max:72,placeholder:'与上面的密码一致'});
  const allow=field('只允许这些 IP 访问',(site?.allow_ips || []).join('\n'),{area:true,rows:2,required:false,placeholder:'留空表示不限制，例如 203.0.113.5 或 10.0.0.0/8',help:'每行一个 IP 或网段。经过线路机等中转访问时，这里看到的是中转机的 IP。'}), compress=field('压缩传输',site?.no_compress?'0':'1',{select:[['1','开启（推荐）'],['0','关闭']]}), blocks=field('屏蔽路径',(site?.block_paths || []).join('\n'),{area:true,rows:2,required:false,placeholder:'/.git\n*.sh',help:'每行一条，访问这些路径一律返回 404。以 / 开头是路径（/.git 只挡这一项，/.git/* 挡其下所有文件），*.sh 这类表示按后缀匹配。'}), cache=field('浏览器缓存',site?.no_cache?'1':'0',{select:[['0','正常'],['1','禁止缓存（每次都向服务器确认，适合频繁更新的文件）']]});
  // These are the new site's own access credentials, not a login: keep browsers and password managers from filling in the panel's saved account.
  authUser.input.autocomplete='off';authUser.input.name='site-access-user';authUser.input.setAttribute('data-lpignore','true');authUser.input.setAttribute('data-1p-ignore','true');authPass2.input.autocomplete='new-password';authPass2.input.name='site-access-secret2';authPass2.input.setAttribute('data-lpignore','true');authPass2.input.setAttribute('data-1p-ignore','true');authPass.input.autocomplete='new-password';authPass.input.name='site-access-secret';authPass.input.setAttribute('data-lpignore','true');authPass.input.setAttribute('data-1p-ignore','true');
  if(site)kind.input.disabled=true;
  const refresh=()=>{const k=kind.val();upstream.n.hidden=k!=='proxy';upstream.input.required=k==='proxy';[target,code,keep].forEach(f=>f.n.hidden=k!=='redirect');target.input.required=k==='redirect';[authUser,authPass,authPass2,allow,compress,blocks,cache].forEach(f=>f.n.hidden=k==='redirect');};kind.input.onchange=refresh;refresh();
  formModal(site?'编辑网站':'创建网站',[name,domains,kind,upstream,target,code,keep,authUser,authPass,authPass2,allow,compress,blocks,cache],'保存并应用',async()=>{const k=kind.val(),redirect=k==='redirect';if(!redirect&&authPass.input.value!==authPass2.input.value)throw new Error('两次输入的访问密码不一致，请点“显示”核对');await mutation('/sites',{id:site?.id || '',name:name.val(),domains:domains.val().split(/[\s,]+/).filter(Boolean),kind:k,upstream:k==='proxy'?upstream.val():'',target:redirect?target.val():'',permanent:code.input.value==='301',keep_path:keep.input.value==='1',auth_user:redirect?'':authUser.val(),auth_password:redirect?'':authPass.input.value,allow_ips:redirect?[]:allow.val().split(/[\s,]+/).filter(Boolean),no_compress:!redirect&&compress.input.value==='0',block_paths:redirect?[]:blocks.val().split(/\s+/).filter(Boolean),no_cache:!redirect&&cache.input.value==='1'});},{note:'面板会检查域名冲突，校验 Caddy 配置，再重载服务。失败时尝试还原本次配置。'+(site&&externalSite(site)?`网站文件在 ${site.root}，由它原有的部署方式管理，面板不管理也不备份其中的文件。`:'')});
}
async function appsPage() {
  const [catalog,apps]=await Promise.all([api('/catalog'),api('/apps')]);state.catalog=catalog;state.apps=apps;showAppUpdates(apps);const [detected,adoptable]=state.route==='apps'?await Promise.all([api('/apps/detected').catch(()=>[]),api('/apps/adoptable').catch(()=>[])]):[[],[]];const n=el('div');action(button('刷新',render,'secondary','refresh'));
  if(state.route==='apps') {
    n.append(note('第一次装应用？点卡片上的“教程”按钮，会列出从安装到使用的每一步。数据库凭据随机生成，保存在管理代理的私有目录。标有“可备份”的应用可以在“备份”页备份和恢复，升级前也会自动备份。'));
    const categories=['全部',...new Set(catalog.map(t=>t.category))];
    const chips=el('div','chips'),grid=el('div','catalog-grid');let category='全部';const draw=()=>{chips.replaceChildren(...categories.map(c=>{const b=button(c,()=>{category=c;draw();},'quiet small');b.classList.add('chip');b.classList.toggle('active',category===c);return b;}));grid.replaceChildren();catalog.filter(t=>category==='全部'||t.category===category).forEach(t=>{const card=el('section','app-card'),head=el('div','app-card-head'),title=el('div');title.append(el('h3','',t.name),el('small','muted',t.category));head.append(appLogo(t),title);if(t.backup)head.append(tag('可备份','ok'));const bottom=el('div','app-card-bottom'),have=t.multi?null:apps.find(x=>x.template===t.key&&!x.removed),found=have||t.multi?null:detected.find(d=>d.template===t.key),proj=found&&found.adoptable?adoptable.find(p=>p.project===found.project):null,install=have?button('已安装',()=>{},'secondary small'):found?(found.adopted?button('已接管',()=>{},'secondary small'):proj?button('接管',()=>adoptApp(proj),'primary small'):button('已在运行',()=>{},'secondary small')):button('安装',()=>installApp(t),'primary small');if(have){install.disabled=true;install.title=`已安装为“${have.name}”，可在“已安装”页管理；卸载后才能再次安装`;card.classList.add('installed');}if(found){if(found.adopted){install.disabled=true;install.title=`项目 ${found.project} 已接管，在“已安装”页管理`;}else if(proj)install.title=`服务器上已有运行的项目 ${found.project}，接管后可在面板里管理`;else{install.disabled=true;install.title=`服务器上已有容器 ${found.container}（不是 Compose 项目，面板无法接管）`;}head.append(tag(found.adopted?'已接管':'服务器上已有',found.adopted?'ok':'blue'));}bottom.append(el('code','',t.image),button('教程',()=>appGuide(t),'quiet small','info'),install);card.append(head,el('p','muted',t.summary),bottom);grid.append(card);});};draw();n.append(chips,grid);
  } else {
    const sites=(await api('/sites').catch(()=>({sites:[]}))).sites||[];
    const adoptables=await api('/apps/adoptable').catch(()=>[]);if(adoptables.length)n.append(adoptBox(adoptables));
    if(!apps.length&&!adoptables.length){const e=empty('还没有安装应用','到“全部应用”中选择一个开始部署。');e.append(button('去安装',()=>navigate('apps'),'primary'));n.append(e);}
    const grid=el('div','installed-grid'),goneGrid=el('div','installed-grid');apps.forEach(a=>{const t=catalog.find(t=>t.key===a.template),card=el('section','installed-card'),head=el('div','installed-header'),name=el('div');name.append(el('h3','',a.name),el('small','muted',a.adopted?'接管的已有项目':(t?.name || a.template)));const update=el('span');update.dataset.appUpdate=a.id;paintAppUpdate(update,a.update_status);name.append(update);head.append(appLogo(t || {key:a.adopted?'':a.template,name:a.name}),name,tag(a.busy?'任务中':a.removed?'已卸载':a.docker_available===false?'状态未知':`${a.running || 0}/${a.containers || 0} 运行`,a.busy?'blue':a.removed?'':a.running?'ok':'warn'));card.append(head,el('div','installed-meta',`项目 ${a.project}${a.port?` · 本机端口 ${a.port}`:''}${a.adopted&&a.image?` · ${a.image}`:''}`));const bound=a.database||!a.port?[]:sites.filter(x=>x.kind==='proxy'&&x.upstream===`http://127.0.0.1:${a.port}`);if(bound.length){const d=el('div','installed-domains');d.append(el('small','muted','域名'));bound.forEach(x=>x.domains.forEach(dm=>d.append(link(`https://${dm}`,dm))));card.append(d);}if(a.last_error)card.append(el('p','error-text',a.last_error));const controls=el('div','installed-actions');if(a.adopted)controls.append(button('连接信息',()=>credentialForm(a),'quiet small'));else controls.append(button('连接信息',()=>credentialForm(a),'quiet small'),button('设置',()=>appSettings(a),'quiet small'),button('使用教程',()=>t?appGuide(t):toast('此应用没有教程',true),'quiet small'));if(a.adopted){if(a.port)controls.append(bound.length?button('更换域名',()=>siteForm(bound[0]),'quiet small'):button('绑定域名',()=>siteForm(null,a),'quiet small'));[['启动','start'],['停止','stop'],['重启','restart'],['取消接管','release']].forEach(([text,v])=>controls.append(button(text,()=>adoptedAction(a,v),'quiet small'+(v==='release'?' danger-text':''))));}else if(a.removed){controls.append(button('恢复部署',()=>appAction(a,'restore'),'quiet small'),button('彻底删除',()=>appAction(a,'purge',t),'quiet small danger-text'));}else{if(!a.database)controls.append(bound.length?button('更换域名',()=>siteForm(bound[0]),'quiet small'):button('绑定域名',()=>siteForm(null,a),'quiet small'));else controls.append(button('管理数据库',()=>navigate('databases'),'quiet small'));[['升级','upgrade'],['启动','start'],['停止','stop'],['重启','restart'],['重新部署','deploy'],['卸载','remove']].forEach(([text,v])=>controls.append(button(text,()=>appAction(a,v,t),'quiet small')));}$$('button',controls).forEach(b=>b.disabled=!!a.busy);card.append(controls);(a.removed?goneGrid:grid).append(card);});const gone=apps.filter(a=>a.removed);if(apps.length&&gone.length<apps.length)n.append(grid);if(gone.length){const d=el('details','gone-apps'),sum=el('summary','',`已卸载（${gone.length}）`);d.append(sum,el('p','muted gone-note','容器已移除，数据卷和连接信息仍保留，可以恢复部署；确认不再需要时点“彻底删除”。'),goneGrid);d.open=gone.length===apps.length;n.append(d);}if(apps.some(a=>a.adopted))n.append(note('“接管”的项目只提供启动、停止、重启、绑定域名和取消接管；它的容器、数据和 compose 文件都由你自己管理，取消接管不会改动它们。'));if(apps.length)n.append(note('“重新部署”使用本地已有镜像；“升级”会拉取镜像的最新版本并重建容器。'));
  }return n;
}
// A step-by-step guide: the common steps first, then the app's own.
// Port, a few common switches and extra environment variables of an installed app; saving redeploys it.
async function appSettings(app) {
  const data = await api(`/apps/${app.id}/settings`), presetKeys = new Set(data.presets.map(p => p.env));
  const port = field('本机端口', String(data.port), { type: 'number', help: '应用监听在 127.0.0.1 的此端口。已绑定域名的网站需要同步修改上游地址。' });
  port.input.min = 1024; port.input.max = 65535;
  const presets = data.presets.map(p => { const f = field(p.label, data.env[p.env] || '', { select: p.options.map(o => [o.value, o.label]), required: false, help: p.help }); return { p, f }; });
  const extra = Object.keys(data.env).filter(k => !presetKeys.has(k)).sort().map(k => `${k}=${data.env[k]}`).join('\n');
  const env = field('额外环境变量', extra, { area: true, rows: 6, required: false, placeholder: 'NAME=value，每行一个', help: '密码类变量显示为 ••••••••，保持不变即不修改。面板自动生成的数据库账号和密码不能在这里改。' });
  env.input.spellcheck = false;
  formModal(`${app.name} · 设置`, [port, ...presets.map(x => x.f), env], '保存并重新部署', async () => {
    const vars = {};
    presets.forEach(({ p, f }) => { if (f.input.value) vars[p.env] = f.input.value; });
    env.input.value.split('\n').map(l => l.trim()).filter(Boolean).forEach(l => { const i = l.indexOf('='); if (i < 1) throw new Error(`格式应为 NAME=value：${l.slice(0, 40)}`); vars[l.slice(0, i).trim()] = l.slice(i + 1); });
    await mutation(`/apps/${app.id}/settings`, { port: Number(port.input.value), env: vars });
  }, { note: '保存后会用新设置重新部署此应用，期间会短暂停止；数据卷不受影响。' });
}
function appGuide(t) {
  const web = !t.database, steps = ['在应用商店点“安装”，名称、标识、端口保持默认即可（端口被占用时换一个）。', '等待任务完成：弹窗顶部变成绿色的“已完成”。大镜像（如 Nextcloud、Open WebUI）要几分钟。'];
  if (web) steps.push('从外面访问：先把域名解析到你的服务器（你用线路机中转时，解析到线路机），再到“应用商店 → 已安装”点这个应用的“绑定域名”，上游地址保持默认，保存后会自动申请 HTTPS 证书。“访问用户名 / 密码”两栏请留空。');
  const n = el('div', 'guide'), ol = el('ol');
  [...steps, ...(t.guide || [])].forEach(text => ol.append(el('li', '', text)));
  n.append(el('p', 'muted', t.summary), ol);
  if (t.note) n.append(note(t.note));
  openModal(`${t.name} · 安装与使用教程`, n, [button('关闭', closeModal)], true);
}
function adoptBox(rows) {
  const box = panel('可接管的已有项目', tag(`${rows.length} 个`, 'blue'));
  box.append(el('p', 'muted', '这些是在面板之外用 Docker Compose 部署、正在这台服务器上的项目。接管后会出现在下面的已安装列表里，可以启停、绑定域名；面板不会改动它们的容器、数据和文件。'));
  rows.forEach(p => {
    const r = el('div', 'resource-row'), t = el('div');
    t.append(el('strong', 'resource-name', p.project), el('small', '', `${p.running} / ${p.containers.length} 运行 · ${p.containers.join('、')}${p.port ? ` · 本机端口 ${p.port}` : ''}`));
    const c = el('div', 'table-ops');
    c.append(button('接管为应用', () => adoptApp(p), 'quiet small'));
    r.append(t, c); box.append(r);
  });
  return box;
}
function adoptApp(p) {
  const name = field('显示名称', p.project, { max: 60, help: '只用于在面板里显示，不会修改项目本身。' });
  formModal(`接管 ${p.project}`, [name], '接管', () => mutation('/apps/adopt', { project: p.project, name: name.val() }), { note: '只在面板里记录这个项目，不会停止、重建或修改它的任何容器、数据卷和文件。' });
}
function adoptedAction(a, action) {
  const label = { start: '启动', stop: '停止', restart: '重启', release: '取消接管' }[action];
  const text = action === 'release' ? '只是让面板不再显示它，项目的容器、数据和 compose 文件完全不变；以后可以再次接管。针对它的计划任务会被删除。' : `将对项目 ${a.project} 里的全部常规容器逐个${label}。中途失败会停止并报告，已完成的操作不会回退。`;
  confirm(`${label} ${a.name}`, text, () => mutation(`/apps/${a.id}/action`, { action }), action === 'stop' || action === 'release');
}
function installApp(t) { const id=field('应用标识',t.key,{max:32,help:'2–32 位小写字母、数字与中划线，以字母开头。'}),name=field('显示名称',t.name,{max:60}),port=field('本机端口',String(t.port),{type:'number',help:'仅绑定 127.0.0.1。请为每个应用使用独立端口。'});port.input.min=1024;port.input.max=65535;formModal(`安装 ${t.name}`,[name,id,port],'开始部署',()=>mutation('/apps',{id:id.val(),name:name.val(),template:t.key,port:Number(port.val())}),{note:'将使用现有 Docker Compose 下载并启动应用；可在任务日志中查看结果。'+(t.note?' '+t.note:'')}); }
function appAction(a,action,t) { const label={start:'启动',stop:'停止',restart:'重启',deploy:'重新部署',remove:'卸载',restore:'恢复部署',upgrade:'升级',purge:'彻底删除'}[action];const text=action==='purge'?`将永久删除“${a.name}”的数据卷（里面的数据无法恢复）、连接信息和针对它的计划任务。已有的备份文件不受影响；绑定的域名会保持停用，可到“网站”页删除。确定要彻底删除吗？`:action==='remove'?'将停止并移除该应用的容器和网络，保留数据卷及私有项目配置。指向它的网站会自动停用（避免继续报错），恢复部署后自动重新启用。':action==='upgrade'?(t?.backup===false?'将拉取镜像的最新版本并重建容器。此应用不保存数据，不需要备份。':'将先备份应用数据（应用会短暂停止），再拉取镜像的最新版本并重建容器。备份失败时不会升级；升级后有问题可以在“备份”页恢复。'):`将通过现有 Docker Compose ${label}该应用。`;confirm(`${label} ${a.name}`,text,()=>mutation(`/apps/${a.id}/action`,{action}),action==='remove'||action==='stop'||action==='purge'); }
function containerStatus(c) { return tag(({running:'运行中',exited:'已停止',created:'已创建',paused:'已暂停',restarting:'重启中',dead:'异常'})[c.state] || c.state,c.state==='running'?'ok':c.state==='exited'?'':'warn'); }
async function containersPage() {
  const n=el('div');
  const rows=await api('/containers');action(button('刷新',render,'secondary','refresh'));const search=field('筛选容器','',{required:false,placeholder:'名称、镜像或项目'});search.n.classList.add('toolbar');n.append(search.n);const holder=el('div');n.append(holder);const paint=()=>{const q=search.val().toLowerCase(),filtered=rows.filter(c=>`${c.name} ${c.image} ${c.project}`.toLowerCase().includes(q)),t=table(['容器 / 镜像','状态','项目','端口','操作']);filtered.forEach(c=>{const buttons=[button('日志',()=>showLogs(c),'quiet small')];if(c.state==='running'&&!c.protected)buttons.push(button('终端',()=>{state.terminalId=c.id;return navigate('terminal');},'quiet small'));if(!c.protected&&['running','exited','created'].includes(c.state)){(c.state==='running'?[['停止','stop'],['重启','restart']]:[['启动','start']]).forEach(([a,b])=>buttons.push(button(a,()=>confirm(`${a} ${c.name}`,'该操作会改变真实容器状态。',()=>mutation(`/containers/${c.id}/action`,{action:b}),b==='stop'),'quiet small')));}cells(t.body,titleCell(c.name,c.image),containerStatus(c),c.project || '独立容器',el('code','',(c.ports || []).map(p=>`${p.ip || '*'}:${p.public} → ${p.private}/${p.protocol}`).join('\n')||'—'),ops(...buttons,c.protected?tag('受保护'):el('span')));});holder.replaceChildren(filtered.length?t.n:empty(rows.length?'没有匹配的容器':'系统 Docker 未列出容器',rows.length?'请调整筛选条件。':'直接运行的程序、系统服务或静态网站不属于 Docker 容器。'));};search.input.oninput=paint;paint();return n;
}
async function imagesPage() { const rows=await api('/images'),n=el('div'),t=table(['镜像','ID','大小','创建时间','操作']);action(button('刷新',render,'secondary','refresh'),button('拉取镜像',()=>{const f=field('镜像名','',{placeholder:'nginx:stable-alpine',max:250});formModal('拉取镜像',[f],'开始拉取',()=>mutation('/images/pull',{image:f.val()}));},'primary','plus'));rows.forEach(i=>cells(t.body,(i.tags || []).join('\n')||'<无标签>',el('code','',i.id.slice(0,12)),bytes(i.size),date(i.created*1000),ops(button('删除',()=>confirm('删除镜像','将使用非强制方式删除镜像；仍被容器使用的镜像会拒绝删除。',()=>mutation(`/images/${i.id}`,undefined,'DELETE'),true),'quiet small'))));n.append(rows.length?t.n:empty('没有镜像'));return n; }
async function showLogs(c) { const n=el('div'),tools=el('div','log-toolbar'),tail=field('显示行数','200',{select:[['50','最近 50 行'],['100','最近 100 行'],['200','最近 200 行'],['500','最近 500 行']]}),out=el('pre','log-view','正在读取…');const load=async()=>{const r=await api(`/containers/${c.id}/logs?tail=${tail.val()}`);out.textContent=r.logs || r.text || '暂无日志';out.scrollTop=out.scrollHeight;};tools.append(tail.n,button('刷新',load,'secondary small','refresh'));tail.input.onchange=()=>load().catch(e=>toast(e.message,true));n.append(tools,out);openModal(`${c.name} · 日志`,n,[button('关闭',closeModal)],true);try{await load();}catch(e){out.textContent=e.message;} }
const stackActionText = { deploy: '按当前文件创建或更新容器，未变化的容器保持运行。', pull: '拉取文件中镜像的最新版本，并重建有变化的容器。', start: '启动已停止的容器。', stop: '停止全部容器，容器本身保留。', restart: '依次重启全部容器。', down: '删除容器和网络，保留数据卷和编排文件，之后可以再次部署。' };
const stackSample = 'services:\n  web:\n    image: nginx:alpine\n    restart: unless-stopped\n    ports:\n      - "127.0.0.1:8088:80"\n    volumes:\n      - ./html:/usr/share/nginx/html:ro\n';
async function projectsPage() {
  const [data, groups] = await Promise.all([api('/stacks'), api('/projects')]), n = el('div');
  action(button('刷新', render, 'secondary', 'refresh'), button('新建编排', () => stackEditor(null), 'primary', 'plus'));
  n.append(note(`编排的相对路径指向 ${data.root}/<编排名>。为安全起见，不允许特权容器、宿主机网络和命名空间、额外权限、设备，以及挂载 /srv/junpanel 以外的目录；保存前会逐项检查。`));
  if (data.docker_error) n.append(note(data.docker_error, true));
  if (!data.stacks.length) n.append(empty('还没有编排', '点击“新建编排”，粘贴或编写 docker-compose 文件。'));
  const grid = el('div', 'project-grid');
  data.stacks.forEach(s => {
    const card = panel(s.name, tag(s.busy ? '任务中' : `${s.running} / ${s.containers.length} 运行`, s.busy ? 'blue' : s.running ? 'ok' : s.containers.length ? 'warn' : ''));
    card.append(el('p', 'muted', `服务：${s.services.join('、') || '—'} · 更新于 ${date(s.updated)}`));
    if (s.last_error) card.append(el('p', 'error-text', s.last_error));
    const members = el('div', 'project-members');
    s.containers.forEach(c => { const r = el('div', 'resource-row'); r.append(el('span', '', c.name), containerStatus(c)); members.append(r); });
    const controls = el('div', 'installed-actions');
    controls.append(button('编辑', () => stackEditor(s.name), 'quiet small'));
    [['部署', 'deploy'], ['更新镜像', 'pull'], ['启动', 'start'], ['停止', 'stop'], ['重启', 'restart'], ['停用', 'down']].forEach(([label, act]) => controls.append(button(label, () => confirm(`${label} ${s.name}`, stackActionText[act], () => mutation(`/stacks/${s.name}/action`, { action: act }), act === 'stop' || act === 'down'), 'quiet small')));
    controls.append(button('删除', () => confirm(`删除编排 ${s.name}`, `将删除它的容器、网络和编排定义。数据卷和 ${data.root}/${s.name} 中的文件保留。`, () => mutation(`/stacks/${s.name}`, undefined, 'DELETE'), true), 'quiet small'));
    $$('button', controls).forEach(b => b.disabled = !!s.busy);
    card.append(members, controls); grid.append(card);
  });
  if (data.stacks.length) n.append(grid);
  const others = groups.filter(p => !data.stacks.some(s => s.name === p.name));
  if (others.length) {
    const box = panel('其它 Compose 项目', tag(`${others.length} 个`, 'blue'));
    box.append(el('p', 'muted', '面板应用和在面板之外部署的项目。可以整组启动、停止或重启，不能在这里编辑。'));
    others.forEach(p => {
      const r = el('div', 'resource-row'), t = el('div'), c = el('div', 'table-ops');
      t.append(el('strong', 'resource-name', p.name), el('small', '', `${p.running} / ${p.containers.length} 运行${p.name.startsWith('junpanel-') ? ' · 面板应用' : ''}`));
      [['启动', 'start'], ['停止', 'stop'], ['重启', 'restart']].forEach(([label, act]) => c.append(button(label, () => confirm(`${label}项目 ${p.name}`, '仅对现有非一次性容器逐个操作；中途失败时会停止并报告，已完成的操作不会回退。', () => mutation(`/projects/${encodeURIComponent(p.name)}/action`, { action: act }), act === 'stop'), 'quiet small')));
      r.append(t, c); box.append(r);
    });
    n.append(box);
  }
  return n;
}
function stackProblems(list) { const n = note('未通过检查：', true), ul = el('ul', 'problem-list'); list.forEach(p => ul.append(el('li', '', p))); n.lastChild.append(ul); return n; }
async function stackEditor(name) {
  const current = name ? await api(`/stacks/${name}`) : null;
  const title = field('编排名称', name || '', { max: 32, help: '2–32 位小写字母、数字或中划线，以字母开头，同时也是 Compose 的项目名。' });
  if (name) title.input.disabled = true;
  const src = field('docker-compose 文件', current ? current.source : stackSample, { area: true, rows: 18, required: false });
  src.input.classList.add('code-editor'); src.input.spellcheck = false;
  const result = el('div');
  const save = deploy => mutation('/stacks', { name: title.val(), source: src.input.value, create: !name, deploy });
  const form = formModal(name ? `编辑编排 ${name}` : '新建编排', [title, src], '保存并部署', () => save(true), { large: true, note: `相对路径指向 /srv/junpanel/stacks/${name || '<编排名>'}。保存前会用无权限的用户解析文件，再检查安全限制，部署的正是检查过的内容。` });
  form.append(result);
  const check = button('检查配置', async () => { const r = await api('/stacks/check', { name: title.val(), source: src.input.value }); result.replaceChildren(r.ok ? note(`检查通过：${r.services.join('、')}`) : stackProblems(r.problems)); }, 'secondary');
  const onlySave = button('仅保存', async b => { b.disabled = true; try { await save(false); } finally { b.disabled = false; } }, 'secondary');
  $('#modal-footer').prepend(check, onlySave);
}
const joinPath=(p,name)=>(p==='/'?'':p)+'/'+name;
async function filesPage() {
  const path=state.filePath, data=await api(`/files?path=${encodeURIComponent(path)}`), rows=data.entries || data, n=el('div');
  action(button('回收站',showTrash,'secondary','trash'),button('新建',()=>{const type=field('类型','file',{select:[['file','文本文件'],['folder','文件夹']]}),name=field('名称','',{max:200});formModal('新建文件或文件夹',[type,name],'创建',async()=>{if(/[\/\\]/.test(name.val()))throw new Error('请输入单个文件名');const p=joinPath(path,name.val());await mutation(type.val()==='folder'?'/files/mkdir':'/files/save',type.val()==='folder'?{path:p}:{path:p,text:'',revision:''});});},'secondary','plus'),button('上传文件',()=>uploadInput.click(),'primary','plus'));
  const uploadInput=el('input');uploadInput.type='file';uploadInput.hidden=true;uploadInput.onchange=async()=>{const f=uploadInput.files[0];if(!f)return;if(f.size>512*1024*1024){toast('单文件上传上限 512 MB',true);uploadInput.value='';return;}try{await uploadFile(joinPath(path,f.name),f);toast('上传完成');await render();}catch(e){toast(e.message,true);}finally{uploadInput.value='';}};n.append(uploadInput);
  const crumb=el('div','file-breadcrumb');crumb.append(button('/srv/junpanel',()=>{state.filePath='/';return render();},'quiet small','folder'));let current='';path.split('/').filter(Boolean).forEach(part=>{current+='/'+part;const dest=current;crumb.append(el('span','muted','/'),button(part,()=>{state.filePath=dest;return render();},'quiet small'));});n.append(crumb);
  const t=table(['名称','大小','修改时间','权限','操作']); if(path!=='/')cells(t.body,button('.. 上一级',()=>{state.filePath=path.slice(0,path.lastIndexOf('/'))||'/';return render();},'quiet small'),'', '', '', '');
  rows.forEach(f=>{const p=f.path || joinPath(path,f.name),isDir=f.directory ?? f.dir ?? f.is_dir; const name=button(f.name,()=>{if(f.link)throw new Error('符号链接不在界面中展开');if(isDir){state.filePath=p;return render();}return editFile(p);},'quiet small',isDir?'folder':'file');name.classList.add('file-name');const controls=[];if(!isDir&&!f.link){const download=link(`/api/files/download?path=${encodeURIComponent(p)}`,'下载');download.removeAttribute('target');controls.push(download);}controls.push(button('重命名',()=>{const v=field('新路径',p,{help:'可移动到管理目录中的其它位置；不会覆盖已有目标。'});formModal('重命名 / 移动',[v],'保存',()=>mutation('/files/rename',{path:p,to:v.val()}));},'quiet small'),button('删除',()=>confirm(`移入回收站 · ${f.name}`,'文件将移动到本机回收站，可在回收站中恢复。站点根目录不可移动。',()=>mutation('/files/trash',{path:p}),true),'quiet small'));cells(t.body,name,isDir?'文件夹':bytes(f.size),date(f.modified || f.mod_time),el('code','',f.mode || '—'),ops(...controls));});n.append(t.n,note('文件操作限定在 /srv/junpanel。文本编辑上限 1 MB，单文件上传上限 512 MB，下载不限大小。'));return n;
}
async function editFile(path) { const data=await api(`/files/content?path=${encodeURIComponent(path)}`),text=field(path,data.text || '',{area:true,rows:20,required:false});text.input.classList.add('code-editor');text.input.spellcheck=false;formModal('编辑文本文件',[text],'保存文件',()=>mutation('/files/save',{path,text:text.input.value,revision:data.revision}),{large:true,note:'保存前会检查文件是否被其它操作修改，避免覆盖更新。'}); }
async function showTrash() { const rows=await api('/trash'),n=el('div');n.append(el('p','muted','回收站中的项目保留 30 天后自动永久删除。'));if(!rows.length)n.append(empty('回收站为空'));rows.forEach(r=>{const item=el('div','resource-row'),left=el('div','resource-left'),text=el('div','resource-name'),ops=el('div','table-ops'),name=r.path || r.original;text.append(el('strong','',name),el('small','muted',date(r.at)));left.append(text);ops.append(button('恢复',()=>mutation(`/trash/${r.id}/restore`,{}),'secondary small'),button('永久删除',()=>confirm('永久删除',`将永久删除 ${name}，无法恢复。`,async()=>{await api(`/trash/${r.id}`,undefined,'DELETE');toast('已永久删除');await showTrash();},true),'quiet small'));item.append(left,ops);n.append(item);});const actions=[button('关闭',closeModal)];if(rows.length)actions.unshift(button('清空回收站',()=>confirm('清空回收站',`将永久删除回收站中的全部 ${rows.length} 项，无法恢复。`,async()=>{const v=await api('/trash/empty',{});closeModal();toast(`已永久删除 ${v.removed} 项`);},true),'danger'));openModal('回收站',n,actions); }
function credentialForm(app) {
 const password=field('当前面板密码','',{type:'password',max:256}),otp=field('6 位动态码','',{required:state.totp,max:6});otp.n.hidden=!state.totp;
 formModal(`${app.name} · 连接信息`,[password,otp],'验证并查看',async()=>{const data=await api('/credentials',{id:app.id,password:password.input.value,otp:otp.val()});password.input.value='';const n=el('div');n.append(note(data.note));[['地址',data.host],['端口',String(data.port)],['用户',data.user],['数据库',data.database]].filter(v=>v[1]).forEach(([a,b])=>n.append(line(a,b)));if(data.password){const secret=field('数据库密码',data.password,{type:'password',required:false});secret.input.readOnly=true;n.append(secret.n);const toggle=button('显示 / 隐藏',()=>{secret.input.type=secret.input.type==='password'?'text':'password';},'secondary small');const copy=button('复制密码',async()=>{await navigator.clipboard.writeText(data.password);toast('密码已复制，请妥善保管剪贴板');},'secondary small');n.append(ops(toggle,copy));}openModal(`${app.name} · 连接信息`,n,[button('关闭',closeModal)]);},{note:'连接凭据需要再次验证管理员身份，仅在当前弹窗中展示。'});
}
async function databasesPage() {
  const rows=await api('/databases');action(button('刷新',render,'secondary','refresh'));if(!rows.length)return empty('还没有受管数据库','在应用商店安装 PostgreSQL、MySQL、Redis 或 WordPress 后，会出现在这里。', button('去应用商店', () => navigate('apps'), 'primary'));const n=el('div'),layout=el('div','database-layout'),left=el('div','database-selector'),main=el('div','panel');n.append(note('此处使用受管应用的管理员凭据。SQL 可更改或删除数据，请核对语句；可在“备份”页创建备份。',true),layout);layout.append(left,main);
  const choose=d=>{left.replaceChildren();rows.forEach(row=>{const b=el('button',`database-card${row.id===d.id?' selected':''}`);b.append(icon('database'),el('strong','',row.name),el('small','muted',`${row.kind} · ${row.port || '容器内部'}`));b.onclick=()=>choose(row);left.append(b);});main.replaceChildren();main.append(el('h2','',d.name));const db=field('数据库名称',d.database || 'junpanel',{max:63}),sql=field(d.kind==='redis'?'只读命令':'SQL 语句',d.kind==='redis'?'INFO':'SELECT 1;',{area:d.kind!=='redis',rows:8,select:d.kind==='redis'?[['INFO','INFO'],['DBSIZE','DBSIZE'],['PING','PING']]:undefined});if(d.kind!=='redis')sql.input.classList.add('code-editor');const result=el('pre','log-view','执行结果将显示在这里。'),tools=el('div','database-controls'),run=button('执行',async()=>{run.disabled=true;try{const value=await api(`/databases/${d.id}/query`,{database:db.val(),sql:d.kind==='redis'?'':sql.input.value,command:d.kind==='redis'?sql.val():''});result.textContent=value.text || '执行成功（无输出）';}finally{run.disabled=false;}},'primary','play');tools.append(run,button('连接信息',()=>credentialForm(d),'secondary','lock'));if(d.kind!=='redis'){tools.append(button('新建数据库',()=>{const name=field('数据库名称','',{max:63,help:'仅字母、数字及下划线，以字母或下划线开头。'});formModal('新建数据库',[name],'创建',()=>mutation(`/databases/${d.id}/create`,{name:name.val()}));},'secondary'));tools.append(button('备份此数据库',async()=>{if(!/^[A-Za-z_][A-Za-z0-9_]{0,62}$/.test(db.val()))throw new Error('数据库名称格式无效');await mutation('/backups',{type:'database',target:d.id,database:db.val()});},'secondary'));}if(d.kind!=='redis')main.append(db.n);main.append(sql.n,tools,result,el('p','help','查询结果限制 8 MB。数据库备份是流式导出的压缩 SQL，不受此限制，需用数据库原生工具导入。'));};choose(rows.find(d=>d.id===state.dbId)||rows[0]);return n;
}
function decode64(s, decoder = new TextDecoder()) { const b=Uint8Array.from(atob(s),x=>x.charCodeAt(0));return decoder.decode(b,{stream:true}); }
function encode64(s) { const b=new TextEncoder().encode(s);let binary='';for(let i=0;i<b.length;i+=8192)binary+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(binary); }
async function terminalPage() {
  const containers=await api('/containers'),rows=containers.filter(c=>c.state==='running'&&!c.protected),n=el('div');n.append(note('这是容器内的基础行终端，支持命令输入与输出；全屏编辑器请使用 SSH。终端拥有该容器的权限，输出仅保留在当前浏览器内存。',true));if(!rows.length){n.append(empty('没有可连接的容器'));return n;}
  const p=el('section','terminal-panel'),tools=el('div','terminal-toolbar'),select=field('容器',state.terminalId || rows[0].id,{select:rows.map(c=>[c.id,`${c.name} · ${c.image}`])}),status=tag('未连接'),output=el('pre','terminal-output','连接后会在容器中启动 /bin/sh。\n'),form=el('form','terminal-input'),input=el('input');input.placeholder='输入命令，按 Enter 执行';input.autocomplete='off';input.spellcheck=false;input.setAttribute('aria-label','终端命令');form.append(el('span','muted','$'),input);let ws=null;
  const append=t=>{output.textContent=(output.textContent+t.replace(/\x1b(?:\[[0-?]*[ -/]*[@-~]|\][^\x07]*(?:\x07|\x1b\\))/g,'').replace(/\r/g,'')).slice(-180000);output.scrollTop=output.scrollHeight;};
  const send=s=>{if(!ws||ws.readyState!==1)throw new Error('请先连接容器');ws.send(JSON.stringify({type:'input',data:encode64(s)}));};
  const connect=button('连接',async()=>{if(state.demo)throw new Error('演示模式不执行服务器变更');if(ws)ws.close();const ticket=await api('/terminal/ticket',{container:select.val()});const terminalDecoder=new TextDecoder();ws=new WebSocket(`ws://${location.host}/api/terminal?ticket=${encodeURIComponent(ticket.ticket)}`);state.socket=ws;status.textContent='连接中';ws.onopen=()=>{status.textContent='已连接';status.className='tag ok';connect.disabled=true;ws.send(JSON.stringify({type:'resize',rows:30,cols:100}));input.focus();};ws.onmessage=e=>{const d=JSON.parse(e.data);if(d.type==='output')append(decode64(d.data,terminalDecoder));if(d.type==='error')append(`\n${d.text}\n`);};ws.onclose=()=>{status.textContent='已断开';status.className='tag';connect.disabled=false;append('\n[连接已关闭]\n');};ws.onerror=()=>append('\n[无法建立连接，请检查容器与代理]\n');},'primary small');
  form.onsubmit=e=>{e.preventDefault();try{send(input.value+'\n');input.value='';}catch(e){toast(e.message,true);}};tools.append(select.n,status,connect,button('Ctrl+C',()=>send('\x03'),'secondary small'),button('断开',()=>ws?.close(),'quiet small'));p.append(tools,output,form);n.append(p,el('p','help','最多同时连接 2 个终端；无输入 5 分钟、连接 30 分钟后关闭。退出终端不保证结束容器内已启动的后台进程。'));interval(async()=>{if(ws?.readyState===1 && Date.now()-lastActivity<240000)ws.send(JSON.stringify({type:'ping'}));},60000);return n;
}
function jobTag(j) { return tag(({running:'进行中',success:'已完成',failed:'失败'})[j.state] || j.state,j.state==='success'?'ok':j.state==='failed'?'bad':'blue'); }
async function jobsPage() { const rows=await api('/jobs'),n=el('div','jobs-list');action(button('刷新',render,'secondary','refresh'));n.append(note('记录保存在代理内存中，最多保留 80 项，重启后清空。任务输出有长度限制。'));if(!rows.length)n.append(empty('还没有任务日志'));rows.forEach(j=>{const r=el('div','resource-row'),left=el('div','resource-left'),text=el('div');text.append(el('strong','resource-name',j.title),el('small','muted',date(j.started)));left.append(el('span',`job-icon ${j.state}`,j.state==='success'?'✓':j.state==='failed'?'!':'↻'),text);r.append(left,ops(jobTag(j),button('查看输出',()=>showJob(j.id),'quiet small')));n.append(r);});const running=rows.filter(j=>j.state==='running').length;$('#job-badge').hidden=!running;$('#job-badge').textContent=running;return n; }
async function networksPage() {
  const rows = await api('/networks'), n = el('div'), t = table(['网络', '驱动', '子网', '容器', '操作']);
  action(button('刷新', render, 'secondary', 'refresh'), button('创建网络', () => {
    const name = field('网络名称', '', { max: 63, placeholder: 'app-net', help: '字母或数字开头，只含字母、数字、下划线、点和中划线。' });
    const internal = field('外网访问', 'false', { select: [['false', '允许访问外网'], ['true', '仅内部通信（internal）']] });
    formModal('创建网络', [name, internal], '创建', () => mutation('/networks', { name: name.val(), internal: internal.val() === 'true' }));
  }, 'primary', 'plus'));
  rows.forEach(w => {
    const tags = el('div', 'tag-row');
    if (w.builtin) tags.append(tag('内置'));
    if (w.internal) tags.append(tag('仅内部', 'blue'));
    if (w.project) tags.append(tag(w.project.startsWith('junpanel-') ? '面板应用' : `项目 ${w.project}`, 'blue'));
    const name = titleCell(w.name, w.id.slice(0, 12), 'network'); name.lastChild.append(tags);
    const remove = button('删除', () => confirm(`删除网络 ${w.name}`, '仍有容器（包括已停止的容器）连接的网络会拒绝删除，避免这些容器无法再启动。', () => mutation(`/networks/${encodeURIComponent(w.name)}`, undefined, 'DELETE'), true), 'quiet small');
    remove.disabled = w.builtin || w.containers > 0;
    if (remove.disabled) remove.title = w.builtin ? 'Docker 内置网络不能删除' : '仍有容器连接此网络';
    cells(t.body, name, `${w.driver} · ${w.scope}`, (w.subnets || []).join('\n') || '—', w.containers, ops(remove));
  });
  n.append(rows.length ? t.n : empty('没有网络'), note('删除不会强制断开容器。编排中的网络随编排一起创建和删除。'));
  return n;
}
async function volumesPage() {
  const rows = await api('/volumes'), n = el('div'), t = table(['卷', '大小', '状态', '创建时间', '操作']);
  action(button('刷新', render, 'secondary', 'refresh'), button('创建卷', () => {
    const name = field('卷名称', '', { max: 64, placeholder: 'app-data', help: '字母或数字开头，只含字母、数字、下划线、点和中划线。' });
    formModal('创建卷', [name], '创建', () => mutation('/volumes', { name: name.val() }));
  }, 'primary', 'plus'));
  rows.forEach(v => {
    const tags = el('div', 'tag-row');
    if (v.panel_app) tags.append(tag('面板应用', 'blue')); else if (v.project) tags.append(tag(`项目 ${v.project}`, 'blue'));
    const name = titleCell(v.name, v.driver, 'database'); name.lastChild.append(tags);
    const status = v.in_use === undefined ? tag('未知') : v.in_use ? tag(`使用中 · ${v.containers} 个容器`, 'ok') : tag('未使用');
    const text = v.panel_app ? `${v.name} 属于面板应用，存放着应用数据。删除后数据无法恢复；如仍需要，请先在“备份”页备份该应用。` : `将删除卷 ${v.name} 中的全部数据，无法恢复。仍被容器（包括已停止的容器）使用的卷会拒绝删除。`;
    const remove = button('删除', () => confirm(`删除卷 ${v.name}`, text, () => mutation(`/volumes/${encodeURIComponent(v.name)}`, undefined, 'DELETE'), true), 'quiet small');
    if (v.in_use) { remove.disabled = true; remove.title = '仍有容器使用此卷'; }
    cells(t.body, name, v.size === undefined || v.size < 0 ? '—' : bytes(v.size), status, v.created ? date(v.created) : '—', ops(remove));
  });
  n.append(rows.length ? t.n : empty('没有数据卷'), note('删除卷不可恢复，面板不会强制删除仍被使用的卷。大小来自 Docker 的统计，可能有延迟。'));
  return n;
}
async function auditRows(kind, headers, row) {
  const rows = await api(`/audit?kind=${kind}`), n = el('div'), t = table(headers);
  action(button('刷新', render, 'secondary', 'refresh'));
  rows.forEach(e => cells(t.body, ...row(e)));
  n.append(rows.length ? t.n : empty('还没有记录'), note('日志保存在网页服务的数据目录，超过 2 MB 时轮换一次，最多显示最近 500 条。只记录操作对象，不记录密码、SQL、文件内容或编排内容。'));
  return n;
}
const auditResultTag = e => tag(e.result === 'ok' ? '成功' : '失败', e.result === 'ok' ? 'ok' : 'bad');
function auditPage() { return auditRows('operation', ['时间', '操作', '对象', '来源 IP', '结果'], e => [date(e.time), titleCell(e.action, `${e.method} ${e.path}`, 'activity'), e.detail || '—', el('code', '', e.ip), auditResultTag(e)]); }
function loginsPage() { return auditRows('login', ['时间', '事件', '来源 IP', '结果'], e => [date(e.time), e.action, el('code', '', e.ip), auditResultTag(e)]); }
async function syslogPage() {
  const n = el('div'), units = [['caddy', 'Caddy（网站）'], ['agent', '面板管理代理'], ['web', '面板网页服务'], ['docker', 'Docker'], ['upgrade', '面板升级']];
  const unit = field('服务', state.syslog?.unit || 'caddy', { select: units }), lines = field('行数', state.syslog?.lines || '200', { select: [['100', '最近 100 行'], ['200', '最近 200 行'], ['500', '最近 500 行'], ['1000', '最近 1000 行']] });
  const level = field('级别', state.syslog?.level ?? '', { select: [['', '全部'], ['warning', '警告及以上'], ['err', '仅错误']], required: false }), search = field('搜索', state.syslog?.search || '', { required: false, max: 100, placeholder: '输入关键字，例如域名或 error' });
  const bar = el('div', 'database-controls'), out = el('pre', 'log-view', '正在读取…'), info = el('p', 'muted', ''), auto = field('自动刷新', state.syslog?.auto ? '1' : '0', { select: [['0', '关闭'], ['1', '每 5 秒']] });
  out.style.maxHeight = '60vh'; out.style.minHeight = '240px'; out.style.overflow = 'auto';
  const load = async () => {
    state.syslog = { unit: unit.val(), lines: lines.val(), level: level.input.value, search: search.val(), auto: auto.input.value === '1' };
    const q = new URLSearchParams({ unit: unit.val(), lines: lines.val() }); if (level.input.value) q.set('level', level.input.value); if (search.val()) q.set('search', search.val());
    try {
      const d = await api(`/logs?${q}`), atBottom = out.scrollHeight - out.scrollTop - out.clientHeight < 40;
      out.textContent = d.text || '没有符合条件的日志。'; info.textContent = `${d.label} · ${d.lines} 行${d.trimmed ? '（内容过长，只显示最后一部分）' : ''} · 更新于 ${new Date().toLocaleTimeString('zh-CN', { hour12: false })}`;
      if (atBottom || !out.dataset.shown) out.scrollTop = out.scrollHeight; out.dataset.shown = '1';
    } catch (e) { if (!(e instanceof Superseded)) { out.textContent = e.message; info.textContent = ''; } }
  };
  [unit, lines, level].forEach(f => f.input.onchange = () => { out.dataset.shown = ''; load(); }); search.input.onkeydown = e => { if (e.key === 'Enter') { out.dataset.shown = ''; load(); } };
  auto.input.onchange = load;
  const go = button('刷新', () => { out.dataset.shown = ''; return load(); }, 'primary', 'refresh');
  const grid = el('div', 'form-grid'); [unit, lines, level, search, auto].forEach(f => grid.append(f.n)); search.n.classList.add('span-2');
  bar.append(go); n.append(note('日志里可能含有域名、IP 等信息，请勿公开贴出。读取的是系统日志的最近部分，搜索不区分大小写。'), grid, bar, info, out);
  interval(async () => { if (auto.input.value === '1') await load(); }, 5000);
  await load(); return n;
}
async function accessPage() {
  const data = await api('/access'), n = el('div', 'security-grid'), here = location.hostname;
  action(button('刷新', render, 'secondary', 'refresh'));
  const current = panel('公网入口', data.running ? tag('调整中', 'blue') : tag(data.entries.length ? `${data.entries.length} 个入口` : '未开放', data.entries.length ? 'ok' : ''));
  if (!data.managed && !data.entries.length) current.append(el('p', 'muted', '还没有通过面板或安装脚本开放公网入口，目前只能通过 SSH 隧道访问。'));
  data.entries.forEach(e => {
    const r = el('div', 'resource-row'), left = el('div', 'resource-left'), text = el('div');
    text.append(el('strong', 'resource-name', e.address), el('small', 'muted', e.kind === 'domain' ? '域名 · 自动申请正式证书' : 'IP · 自签名证书，浏览器会提示不安全'));
    left.append(icon(e.kind === 'domain' ? 'globe' : 'network'), text);
    const right = el('div', 'table-ops'); if (e.address === here) right.append(tag('当前正在使用', 'blue'));
    right.append(link(`https://${e.address}`, '打开 ↗'));
    r.append(left, right); current.append(r);
  });
  const domain = data.entries.find(e => e.kind === 'domain'), ip = data.entries.find(e => e.kind === 'ip'), busy = data.running || !data.supported;
  const controls = el('div', 'security-actions');
  controls.append(button('设置入口', () => accessForm(data), 'primary', 'globe'));
  if (domain && ip) {
    controls.append(button('移除域名入口', () => accessChange({ action: 'remove-domain' }, `将只保留 IP 入口 ${ip.address}。`, domain.address === here), 'secondary'));
    controls.append(button('移除 IP 入口', () => accessChange({ action: 'remove-ip' }, `将只保留域名入口 ${domain.address}。`, ip.address === here), 'secondary'));
  }
  if (data.entries.length) controls.append(button('关闭公网入口', () => accessChange({ action: 'disable' }, '关闭后只能通过 SSH 隧道访问面板。', location.protocol === 'https:'), 'quiet danger-text'));
  $$('button', controls).forEach(b => b.disabled = busy);
  current.append(controls);
  if (!data.supported) current.append(note('此服务器没有 systemd-run，无法在面板中调整入口；请通过 SSH 运行 public-access.sh。', true));
  else if (!data.managed && data.entries.length === 0) current.append(note('设置入口会修改 Caddy 配置并检查后重载；失败时自动恢复原配置。'));
  const help = panel('说明');
  [['域名', '先把域名的 A 记录指向访问者实际连接的服务器 IP（使用中转线路时指向线路机），面板会在应用前检查解析，并由 Caddy 自动申请证书。'], ['IP', '只能是本机可直接到达的公网 IPv4，使用自签名证书。'], ['同时使用', '可以同时保留一个域名和一个 IP；“只保留新填写的入口”会移除其它入口。'], ['安全', '每次修改都需要再次输入密码，并记录在操作日志中。修改正在使用的入口后，需要用新地址重新打开面板。']].forEach(([title, text]) => { const r = el('div', 'security-list'); r.append(el('strong', '', title), el('p', 'muted', text)); help.append(r); });
  n.append(current, help);
  return n;
}
function accessForm(data) {
  const domain = data.entries.find(e => e.kind === 'domain'), ip = data.entries.find(e => e.kind === 'ip');
  const d = field('域名', domain ? domain.address : '', { required: false, max: 253, placeholder: 'panel.example.com', help: '不带 https:// 和端口；留空表示不修改域名入口。' });
  const i = field('公网 IPv4', ip ? ip.address : '', { required: false, max: 15, placeholder: '203.0.113.5', help: '留空表示不修改 IP 入口。' });
  const keep = field('其它入口', 'keep', { select: [['keep', '保留其它入口'], ['only', '只保留新填写的入口']] });
  const dns = field('域名解析检查', 'check', { select: [['check', '应用前检查解析到本机'], ['skip', '跳过检查（使用中转线路或 CDN 时）']] });
  formModal('设置公网入口', [d, i, keep, dns], '下一步', () => {
    const req = { action: 'set', domain: d.val().trim(), ip: i.val().trim(), only: keep.val() === 'only', skip_dns: dns.val() === 'skip' };
    if (!req.domain && !req.ip) throw new Error('请填写域名或 IP');
    const changed = data.entries.some(e => e.address === location.hostname && e.address !== req.domain && e.address !== req.ip && (req.only || (e.kind === 'domain' ? req.domain : req.ip)));
    accessChange(req, `将设置：${[req.domain, req.ip].filter(Boolean).join('、')}${req.only ? '，并移除其它入口' : ''}。`, changed);
  });
}
function accessChange(req, summary, affectsHere) {
  const password = field('当前面板密码', '', { type: 'password', max: 256 }), otp = field('6 位动态码', '', { required: state.totp, max: 6 });
  otp.n.hidden = !state.totp;
  const text = `${summary}${affectsHere ? '\n当前浏览器使用的入口会失效，完成后请用新的地址重新打开面板。' : ''}`;
  formModal('确认修改公网入口', [password, otp], '确认修改', async () => {
    if (state.demo) throw new Error('演示模式不执行服务器变更');
    const job = await api('/access', { ...req, password: password.input.value, otp: otp.val() });
    password.input.value = ''; closeModal(); toast('任务已开始'); showJob(job.id);
  }, { note: text, warning: affectsHere, danger: affectsHere });
}
// A finished job is announced three ways: a banner at the top of its dialog, a toast (also
// when the dialog was closed), and a refresh of the page behind it.
const trackedJobs = new Set();
function trackJob(id) {
  if (trackedJobs.has(id)) return; trackedJobs.add(id);
  let tries = 0;
  const timer = setInterval(async () => {
    if (!state.csrf || ++tries > 900) { clearInterval(timer); return; }
    let rows; try { rows = await api('/jobs'); } catch { return; }
    const j = rows.find(x => x.id === id); if (!j) { clearInterval(timer); return; }
    if (j.state === 'running') return;
    clearInterval(timer);
    toast(j.state === 'success' ? `✓ 已完成：${j.title}` : `✕ 失败：${j.title}`, j.state !== 'success');
    if (!modal.open || modal.dataset.job === id) render().catch(() => {});
  }, 3000);
}
function elapsed(from, to) { const s = Math.max(0, Math.round(((to ? new Date(to) : new Date()) - new Date(from)) / 1000)); return `${Math.floor(s / 60)} 分 ${String(s % 60).padStart(2, '0')} 秒`; }
function jobBanner(j) {
  const kind = j.state === 'success' ? 'success' : j.state === 'failed' ? 'failed' : 'running', n = el('div', `job-banner ${kind}`), mark = el('span', 'job-mark', kind === 'success' ? '✓' : kind === 'failed' ? '✕' : ''), text = el('div');
  const head = kind === 'success' ? '已完成' : kind === 'failed' ? '失败' : '正在进行', sub = kind === 'running' ? `已用时 ${elapsed(j.started)}。完成后这里会变成绿色的“已完成”，也可以先关闭此窗口，完成时会弹出提示。` : kind === 'success' ? `用时 ${elapsed(j.started, j.ended)}，可以关闭此窗口。` : (j.error || '请查看下面的输出了解原因。');
  if (kind === 'running') mark.classList.add('spin');
  text.append(el('strong', '', `${head}：${j.title}`), el('small', '', sub)); n.append(mark, text); n.setAttribute('role', 'status'); return n;
}
async function showJob(id) {
  const n = el('div'); let banner = el('div'); const status = el('div', 'log-toolbar'), out = el('pre', 'log-view', '正在读取任务…'), done = button('关闭', closeModal);
  n.append(banner, status, out); openModal('任务详情', n, [done], true); modal.dataset.job = id;
  const load = async () => {
    const rows = await api('/jobs'), j = rows.find(j => j.id === id);
    if (!j) { out.textContent = '任务已不在当前记录中，可能因服务重启或记录轮换被清除。'; clearInterval(modalTimer); return; }
    $('#modal-title').textContent = j.state === 'success' ? '任务已完成' : j.state === 'failed' ? '任务失败' : '任务进行中';
    if (j.state === 'running') trackJob(id);
    banner.replaceWith(banner = jobBanner(j));
    status.replaceChildren(jobTag(j), el('span', 'muted', `${date(j.started)}${j.ended ? ' → ' + date(j.ended) : ''}`));
    out.textContent = [j.output, j.error].filter(Boolean).join('\n\n') || (j.state === 'running' ? '任务正在执行…' : '操作已完成。');
    out.scrollTop = out.scrollHeight;
    if (j.state !== 'running') { clearInterval(modalTimer); modalTimer = null; done.textContent = j.state === 'success' ? '完成' : '关闭'; if (j.state === 'success') done.className = 'button primary'; }
  };
  try { await load(); if (!modalTimer && banner.classList.contains('running')) modalTimer = setInterval(() => load().catch(e => { out.textContent = e.message; }), 1500); } catch (e) { out.textContent = e.message; }
}
async function securityPage() {
  const session=await api('/session');state.totp=session.totp;const n=el('div','security-grid'),account=panel('管理员账号',tag('单管理员','blue'));account.append(line('账号',state.user),line('会话有效期','闲置 30 分钟 / 最长 8 小时'),line('两步验证',state.totp?'已开启':'未开启'));const actions=el('div','security-actions');actions.append(button('修改密码',passwordForm,'secondary','lock'),button(state.totp?'关闭两步验证':'启用两步验证',totpForm,'primary','shield'));account.append(actions);
  const boundaries=panel('访问与权限');[['访问入口',`网页服务监听 127.0.0.1；当前浏览器通过${accessLabel()}进入。`],['网页服务','独立低权限账号，不直接连接 Docker socket。'],['本机代理','通过私有 Unix socket 接收受限接口请求；代理拥有 root 与 Docker 管理能力。'],['文件范围','文件界面限定在 /srv/junpanel。Docker 容器终端仍有其容器内权限。'],['现有服务','继续使用系统 Caddy 与 Docker；防火墙只管理面板自己的规则表，不改动已有规则；不配置 SSH 登录方式。']].forEach(([title,text])=>{const r=el('div','security-list');r.append(el('strong','',title),el('p','muted',text));boundaries.append(r);});n.append(account,boundaries,note('管理员可执行数据库 SQL、部署容器并进入容器终端。请把面板账号视为服务器管理凭据；不提供公网开放开关。',true));return n;
}
function passwordForm() { const old=field('当前密码','',{type:'password',max:256}),password=field('新密码','',{type:'password',max:256,help:'至少 8 位。'}),again=field('再次输入新密码','',{type:'password',max:256}),otp=field('6 位动态码','',{required:state.totp,max:6});otp.n.hidden=!state.totp;formModal('修改管理员密码',[old,password,again,otp],'修改并重新登录',async()=>{if(password.input.value!==again.input.value)throw new Error('两次新密码不一致');if(Array.from(password.input.value).length<8)throw new Error('新密码至少 8 位');await api('/security',{action:'password',password:old.input.value,new_password:password.input.value,otp:otp.val()});showLogin();toast('密码已修改，请重新登录');}); }
function totpForm() { const password=field('当前密码','',{type:'password',max:256});if(state.totp){const otp=field('6 位动态码','',{max:6});formModal('关闭两步验证',[password,otp],'关闭并重新登录',async()=>{await api('/security',{action:'totp_disable',password:password.input.value,otp:otp.val()});showLogin();toast('两步验证已关闭，请重新登录');},{warning:true,note:'关闭后将仅通过密码登录。'});return;}
  formModal('启用两步验证',[password],'验证密码',async()=>{const r=await api('/security',{action:'totp_setup',password:password.input.value});const secret=field('在验证器中手动添加此密钥',r.secret,{required:false,help:'选择基于时间（TOTP），每 30 秒更新，6 位数字。此密钥只用于你的验证器。'});secret.input.readOnly=true;const code=field('验证器生成的 6 位动态码','',{max:6});formModal('确认两步验证',[secret,code],'开启并重新登录',async()=>{await api('/security',{action:'totp_enable',otp:code.val()});showLogin();toast('两步验证已开启，请重新登录');},{note:'请先安全保存验证器密钥。丢失时可在服务器本机重置面板账号，重置会同时关闭两步验证。'});});
}
function openSearch() { const d=$('#search-dialog');if(!d.open)d.showModal();$('#search-input').value='';drawSearch();$('#search-input').focus(); }
function drawSearch() { const q=$('#search-input').value.toLowerCase(),results=$('#search-results');results.replaceChildren();Object.entries(routes).filter(([r,v])=>`${r} ${v[0]} ${groupLabel(v[3])} ${v[1]}`.toLowerCase().includes(q)).forEach(([r,v])=>{const b=el('button','search-result'),g=groupLabel(v[3]);b.append(icon(v[2]),el('span','',g===v[0]?v[0]:`${g} / ${v[0]}`),el('small','muted',v[1]));b.onclick=()=>{$('#search-dialog').close();navigate(r);};results.append(b);});state.sites.filter(s=>`${s.name} ${s.domains}`.toLowerCase().includes(q)&&q).forEach(s=>{const b=el('button','search-result');b.append(icon('globe'),el('span','',s.name),el('small','muted',s.domains.join(', ')));b.onclick=()=>{$('#search-dialog').close();navigate('sites');};results.append(b);});state.apps.filter(a=>a.name.toLowerCase().includes(q)&&q).forEach(a=>{const b=el('button','search-result');b.append(icon('apps'),el('span','',a.name));b.onclick=()=>{$('#search-dialog').close();navigate('installed');};results.append(b);});if(!results.children.length)results.append(empty('没有匹配结果')); }
$('#open-search').onclick=openSearch;$('#search-close').onclick=()=>$('#search-dialog').close();$('#search-input').oninput=drawSearch;document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&state.csrf){e.preventDefault();openSearch();}});
$('#access-label').textContent=accessLabel();
$('.login-boundary').lastChild.textContent=location.protocol==='https:'?'HTTPS 加密连接 · 管理员认证':'本机入口 · 远程访问请使用 SSH 隧道';
(async()=>{try{const meta=await api('/meta');state.demo=meta.demo;$('#sidebar-version').textContent=meta.version;$('#footer-version').textContent=`v${meta.version}`;$('#demo-hint').hidden=!meta.demo;if(meta.demo){$('#login-user').value='demo';$('#login-password').value='JunPanelPreview2026!';}try{await enter(await api('/session'));}catch{showLogin();}}catch(e){$('#login-error').textContent=e.message;}})();
function uploadFile(target, file) {
  return new Promise((resolve, reject) => {
    const progress = el('div', 'toast', `正在上传 ${file.name} 0%`), xhr = new XMLHttpRequest();
    $('#toasts').append(progress);
    const finish = () => progress.remove();
    xhr.open('POST', `/api/files/upload?path=${encodeURIComponent(target)}`);
    xhr.setRequestHeader('X-CSRF-Token', state.csrf);
    xhr.setRequestHeader('Content-Type', 'application/octet-stream');
    xhr.timeout = 31 * 60 * 1000;
    xhr.upload.onprogress = e => { if (e.lengthComputable) progress.textContent = `正在上传 ${file.name} ${Math.floor(e.loaded / e.total * 100)}%`; };
    xhr.onload = () => {
      finish(); let value = {}; try { value = JSON.parse(xhr.responseText); } catch {}
      if (xhr.status >= 200 && xhr.status < 300) return resolve(value);
      if (xhr.status === 401) showLogin();
      reject(new Error(value.error || `上传失败 (${xhr.status})`));
    };
    xhr.onerror = () => { finish(); reject(new Error('上传中断，请检查网络后重试')); };
    xhr.ontimeout = () => { finish(); reject(new Error('上传超时')); };
    xhr.send(file);
  });
}
const backupTypes = { site: '网站文件', app: '应用数据', database: '数据库' };
const backupKinds = { site: '网站', app: '应用', database: '数据库' };
const dbKinds = { postgres: 'PostgreSQL', mysql: 'MySQL', mariadb: 'MariaDB' };
const ago = s => { if (!s) return '—'; const d = Date.now() - new Date(s).getTime(), h = 3600e3, day = 24 * h; if (d < 60e3) return '刚刚'; if (d < h) return `${Math.floor(d / 60e3)} 分钟前`; if (d < day) return `${Math.floor(d / h)} 小时前`; if (d < 30 * day) return `${Math.floor(d / day)} 天前`; return date(s); };
// The backup page works from the things that can be backed up (sites, apps, databases), not from the files:
// each object shows when it was last backed up, whether it runs on a timetable, and its own backup files.
async function backupsPage() {
  const [data, offsite, siteData, apps, databases, catalog, sched] = await Promise.all([api('/backups'), api('/offsite'), api('/sites'), api('/apps'), api('/databases'), api('/catalog'), api('/schedules')]);
  state.catalog = catalog;
  const supported = new Set(catalog.filter(t => t.backup).map(t => t.key)), appNames = Object.fromEntries(catalog.map(t => [t.key, t.name]));
  const files = data.backups, remoteOn = !!offsite.config.type;
  const objects = [
    ...siteData.sites.filter(s => s.kind === 'static').map(s => ({ type: 'site', target: s.id, db: '', name: s.name, detail: (s.domains || [])[0] || '静态网站' })),
    ...apps.filter(a => !a.removed && supported.has(a.template)).map(a => ({ type: 'app', target: a.id, db: '', name: a.name, detail: appNames[a.template] || a.template })),
    ...databases.filter(d => d.kind !== 'redis').map(d => ({ type: 'database', target: d.id, db: d.database, name: d.name, detail: `${d.database} · ${dbKinds[d.kind] || d.kind}` })),
  ];
  const count = type => objects.filter(o => o.type === type).length;
  const okey = o => `${o.type}:${o.target}:${o.db}`, fkey = b => `${b.type}:${b.target}:${b.type === 'database' ? b.database : ''}`;
  const byObject = new Map(); files.forEach(b => { const k = fkey(b); if (!byObject.has(k)) byObject.set(k, []); byObject.get(k).push(b); });
  const schedules = sched.schedules.filter(s => s.action === 'backup');
  const scheduleOf = o => schedules.filter(s => s.type === o.type && s.target === o.target && (o.type !== 'database' || s.database === o.db));
  const unsent = remoteOn ? files.filter(b => !b.remote) : [];
  const protectedCount = objects.filter(o => scheduleOf(o).some(s => s.enabled)).length;
  const nextRun = schedules.filter(s => s.enabled && s.next).map(s => s.next).sort()[0];
  const total = files.reduce((n, b) => n + (b.size || 0), 0), newest = files[0];
  if (!state.backupTab) state.backupTab = 'all';
  if (!state.backupOpen) state.backupOpen = new Set();

  action(button('刷新', render, 'secondary', 'refresh'), button('异地备份', () => offsiteForm(offsite), 'secondary', 'network'),
    button('自动备份', () => bulkScheduleForm(objects, scheduleOf, sched.zone), 'secondary', 'clock'),
    ...(unsent.length ? [button(`上传到异地（${unsent.length}）`, () => uploadPending(unsent), 'secondary', 'upload')] : []),
    button('一键备份', () => backupAllForm(objects.length, count), 'primary', 'disk'));

  const n = el('div');
  const stat = (label, value, sub, warn) => { const c = el('div', `backup-stat${warn ? ' warn' : ''}`); c.append(el('span', 'backup-stat-label', label), el('strong', '', value), el('small', 'muted', sub)); return c; };
  const summary = el('div', 'backup-summary');
  summary.append(
    stat('备份文件', `${files.length} 份`, `共 ${bytes(total)} · 磁盘可用 ${bytes(data.free)}`, data.free > 0 && data.free < 2 * 1024 ** 3),
    stat('最近备份', newest ? ago(newest.created) : '还没有备份', newest ? newest.name : '点右上角“一键备份”', !newest),
    stat('自动备份', objects.length ? `${protectedCount} / ${objects.length} 项已开启` : '没有可备份的对象', protectedCount && nextRun ? `下次运行 ${date(nextRun)}` : '在下面逐项开启，或点“自动备份”批量设置', objects.length && !protectedCount),
    stat('异地备份', remoteOn ? `${files.length - unsent.length} / ${files.length} 份已上传` : '未开启', remoteOn ? `${offsite.config.type === 's3' ? 'S3' : 'WebDAV'} · ${offsite.config.auto ? '新备份自动上传' : '手动上传'}` : '备份只在本机，点“异地备份”设置', !remoteOn));
  n.append(summary);

  const tabs = [['all', '全部对象', objects.length], ['site', '网站', count('site')], ['app', '应用', count('app')], ['database', '数据库', count('database')], ['files', '备份文件', files.length]];
  const tabBar = el('div', 'subnav page-tabs'), body = el('div');
  tabBar.setAttribute('role', 'tablist');
  const fileOps = b => {
    const download = link(`/api/backups/${b.id}/download`, '下载'), buttons = [download];
    download.removeAttribute('target');
    buttons.push(button('恢复', () => b.type === 'database' ? restoreDatabaseBackup(b) : restoreBackup(b), 'quiet small'));
    if (remoteOn) buttons.push(button(b.remote ? '重新上传' : '上传', () => confirm('上传到异地备份', '将把这份备份上传到已设置的异地存储，同名文件会被覆盖。', () => mutation(`/backups/${b.id}/upload`, {})), 'quiet small'));
    buttons.push(button('删除', () => confirm('删除备份', '将永久删除这份备份文件，无法恢复。', () => mutation(`/backups/${b.id}`, undefined, 'DELETE'), true), 'quiet small'));
    return ops(...buttons);
  };
  const noteCell = b => { const c = el('div'); c.append(el('span', '', (b.note || '手动备份') + (b.remote ? ' · 已异地备份' : ''))); if (b.remote_error) c.append(el('small', 'error-text', `异地上传失败：${b.remote_error}`)); return c; };
  const filesTable = (list, flat) => {
    const t = table(flat ? ['时间', '对象', '类型', '大小', '说明', '操作'] : ['时间', '大小', '说明', '操作']);
    list.forEach(b => {
      if (!flat) { cells(t.body, date(b.created), bytes(b.size), noteCell(b), fileOps(b)); return; }
      const what = el('div'); what.append(el('strong', '', b.name), el('small', 'muted', b.type === 'database' ? `${b.target} / ${b.database}` : b.target));
      cells(t.body, date(b.created), tag(backupTypes[b.type] || b.type), what, bytes(b.size), noteCell(b), fileOps(b));
    });
    return t.n;
  };
  const backupNow = o => {
    const run = () => mutation('/backups', { type: o.type, target: o.target, database: o.db });
    if (o.type === 'app') confirm('立即备份应用', `“${o.name}”会短暂停止，备份完成后自动启动。`, run); else run();
  };
  const objectsTable = list => {
    const t = table(['对象', '最近备份', '份数', '自动备份', '操作']);
    list.forEach(o => {
      const mine = byObject.get(okey(o)) || [], last = mine[0], sc = scheduleOf(o), s = sc[0], k = okey(o), open = state.backupOpen.has(k);
      const what = el('div'); what.append(el('strong', '', o.name), el('small', 'muted', `${backupKinds[o.type]} · ${o.detail}`));
      const lastCell = el('div');
      if (last) { const when = el('span', '', ago(last.created)); when.title = date(last.created); lastCell.append(when, el('small', 'muted', `${bytes(last.size)}${last.remote ? ' · 已异地备份' : ''}`)); } else lastCell.append(tag('从未备份', 'warn'));
      const auto = el('div');
      if (s) {
        auto.append(el('span', '', s.enabled ? frequencyText(s) : '已暂停'), el('small', 'muted', `保留 ${s.keep} 份${s.enabled ? ` · 下次 ${date(s.next)}` : ''}`));
        if (s.last && s.last.status === 'failed') { const f = tag('上次失败', 'bad'); f.title = s.last.message || ''; auto.append(f); }
      } else auto.append(el('span', 'muted', '未开启'));
      const expand = button(open ? '收起' : `备份记录`, () => { if (open) state.backupOpen.delete(k); else state.backupOpen.add(k); draw(); }, 'quiet small');
      expand.setAttribute('aria-expanded', String(open));
      cells(t.body, what, lastCell, String(mine.length), auto, ops(button('立即备份', () => backupNow(o), 'quiet small'), button('自动备份', () => objectScheduleForm(o, sc, sched.zone), 'quiet small'), expand));
      if (open) { const r = el('tr', 'backup-expand'), c = el('td'); c.colSpan = 5; c.append(mine.length ? filesTable(mine, false) : el('p', 'muted backup-none', '这个对象还没有备份。')); r.append(c); t.body.append(r); }
    });
    return t.n;
  };
  const draw = () => {
    tabBar.replaceChildren(...tabs.map(([k, label, c]) => {
      const b = el('button', `subnav-item${state.backupTab === k ? ' active' : ''}`); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(state.backupTab === k));
      b.append(label, el('span', 'tab-count', String(c))); b.onclick = () => { state.backupTab = k; draw(); }; return b;
    }));
    const tab = state.backupTab;
    if (tab === 'files') body.replaceChildren(files.length ? filesTable(files, true) : empty('还没有备份', '点右上角“一键备份”，把所有网站、应用和数据库各备份一份。'));
    else { const list = objects.filter(o => tab === 'all' || o.type === tab); body.replaceChildren(list.length ? objectsTable(list) : empty('没有可备份的对象', tab === 'site' ? '只有静态网站有文件可备份。' : tab === 'database' ? '安装 PostgreSQL、MySQL 或 WordPress 后，这里会出现对应的数据库。' : '安装应用后，这里会出现可备份的对象。')); }
  };
  draw();
  n.append(tabBar, body);
  if (!remoteOn) n.append(note(`备份保存在服务器的 ${data.directory}（仅 root 可读），与应用数据在同一块磁盘，不能替代异地备份：点右上角“异地备份”设置 WebDAV 或 S3 存储，或及时下载保存。`, data.free > 0 && data.free < 2 * 1024 ** 3));
  return n;
}
function backupAllForm(total, count) {
  if (!total) { toast('还没有可备份的对象', true); return; }
  const scope = field('备份范围', ['site', 'app', 'database'].includes(state.backupTab) ? state.backupTab : 'all', { select: [['all', `全部（${total} 项）`], ['site', `只备份网站（${count('site')} 项）`], ['app', `只备份应用（${count('app')} 项）`], ['database', `只备份数据库（${count('database')} 项）`]] });
  formModal('一键备份', [scope], '开始备份', async () => { const v = scope.input.value; await mutation('/backups/all', { types: v === 'all' ? [] : [v] }); }, { note: '所选对象依次备份，应用会逐个短暂停止；某一项失败不影响其他项。进度可在任务日志里查看，已开启异地自动上传的会一并上传。' });
}
// The frequency, time and retention fields shared by the per-object and the bulk dialog.
function timingFields(c, zone, intervals) {
  const every = field('频率', c.every, { select: [['daily', '每天'], ['weekly', '每周'], ...(intervals ? [['interval', '每隔几小时']] : [])] });
  const time = field('时间', c.at || '03:00', { type: 'time', help: `服务器本地时区：${zone}` });
  const weekday = field('星期', String(c.weekday ?? 1), { select: weekdayNames.map((x, i) => [String(i), x]) });
  const hours = field('间隔（小时）', String(c.hours || 24), { type: 'number', help: '1–168，从每次开始运行时计算。' });
  const keep = field('保留份数', String(c.keep || 7), { type: 'number', help: '自动备份只保留最近这几份，更早的自动删除；手动备份不受影响。' });
  const refresh = () => { const f = every.input.value; time.n.hidden = f === 'interval'; time.input.required = f !== 'interval'; weekday.n.hidden = f !== 'weekly'; hours.n.hidden = f !== 'interval'; hours.input.required = f === 'interval'; };
  every.input.onchange = refresh; refresh();
  return { list: [every, time, weekday, hours, keep], read: () => { const f = every.input.value; return { keep: Number(keep.val()), every: f, at: f === 'interval' ? '' : time.val(), weekday: f === 'weekly' ? Number(weekday.input.value) : 0, hours: f === 'interval' ? Number(hours.val()) : 0 }; } };
}
const scheduleLabel = o => `自动备份 · ${o.name.slice(0, 40)}${o.type === 'database' ? ' / ' + o.db : ''}`;
function objectScheduleForm(o, existing, zone) {
  const cur = existing[0], on = field('自动备份', cur && !cur.enabled ? 'off' : 'on', { select: [['on', '开启'], ['off', '关闭（删除这个对象的自动备份）']] });
  const timing = timingFields(cur || { every: 'daily', at: '03:00', weekday: 1, hours: 24, keep: 7 }, zone, true);
  on.input.onchange = () => timing.list.forEach(f => f.n.classList.toggle('field-off', on.input.value === 'off')); on.input.onchange();
  formModal(`自动备份 · ${o.name}`, [on, ...timing.list], '保存', async () => {
    if (on.input.value === 'off') { for (const s of existing) await api(`/schedules/${s.id}`, undefined, 'DELETE'); closeModal(); toast('已关闭自动备份'); await render(); return; }
    await api('/schedules', { id: cur ? cur.id : '', name: scheduleLabel(o), action: 'backup', type: o.type, target: o.target, database: o.type === 'database' ? o.db : '', ...timing.read() });
    if (cur && !cur.enabled) await api(`/schedules/${cur.id}/toggle`, {});
    closeModal(); toast('自动备份已保存'); await render();
  }, { note: `到点时自动备份「${o.name}」并清理旧备份；到点时面板在停机，开机后会补跑一次。${o.type === 'app' ? '应用备份时会短暂停止应用。' : ''}` });
}
// Turns automatic backup on (or off) for a whole group at once; start times are 5 minutes apart so the
// two background job slots are not all asked for at the same moment.
function bulkScheduleForm(objects, scheduleOf, zone) {
  if (!objects.length) { toast('还没有可备份的对象', true); return; }
  const n = t => objects.filter(o => o.type === t).length;
  const scope = field('范围', ['site', 'app', 'database'].includes(state.backupTab) ? state.backupTab : 'all', { select: [['all', `全部对象（${objects.length} 项）`], ['site', `网站（${n('site')} 项）`], ['app', `应用（${n('app')} 项）`], ['database', `数据库（${n('database')} 项）`]] });
  const on = field('操作', 'on', { select: [['on', '开启或更新自动备份'], ['off', '关闭自动备份']] });
  const timing = timingFields({ every: 'daily', at: '03:00', weekday: 1, hours: 24, keep: 7 }, zone, false);
  on.input.onchange = () => timing.list.forEach(f => f.n.classList.toggle('field-off', on.input.value === 'off'));
  formModal('批量设置自动备份', [scope, on, ...timing.list], '应用', async () => {
    const list = objects.filter(o => scope.input.value === 'all' || o.type === scope.input.value);
    let done = 0;
    try {
      if (on.input.value === 'off') {
        for (const o of list) for (const s of scheduleOf(o)) { await api(`/schedules/${s.id}`, undefined, 'DELETE'); done++; }
        toast(done ? `已关闭 ${done} 项自动备份` : '范围内没有开启自动备份的对象');
      } else {
        const t = timing.read(), [h, m] = (t.at || '03:00').split(':').map(Number);
        for (const [i, o] of list.entries()) {
          const at = ((h * 60 + m + i * 5) % 1440), cur = scheduleOf(o)[0];
          await api('/schedules', { id: cur ? cur.id : '', name: scheduleLabel(o), action: 'backup', type: o.type, target: o.target, database: o.type === 'database' ? o.db : '', ...t, at: `${String(Math.floor(at / 60)).padStart(2, '0')}:${String(at % 60).padStart(2, '0')}` });
          if (cur && !cur.enabled) await api(`/schedules/${cur.id}/toggle`, {});
          done++;
        }
        toast(`已为 ${done} 项开启自动备份`);
      }
    } catch (e) { toast(`${e.message}（已处理 ${done} 项）`, true); }
    closeModal(); await render();
  }, { note: '每个对象各有一条自动备份，已有的会被更新成这里的设置；开始时间依次错开 5 分钟。每个对象最多保留你设定的份数。' });
}
// Uploads one backup after another: the job queue runs only two jobs at a time, and a failure stops the run with its reason.
async function uploadPending(list) {
  confirm('上传到异地备份', `将把 ${list.length} 份还没上传的备份依次上传到已设置的异地存储，同名文件会被覆盖。`, async () => {
    let done = 0;
    try {
      for (const b of list) {
        const j = await api(`/backups/${b.id}/upload`, {});
        for (;;) {
          await new Promise(r => setTimeout(r, 1500));
          const row = (await api('/jobs')).find(x => x.id === j.id);
          if (!row) throw new Error('上传任务记录丢失，请刷新后查看');
          if (row.state === 'failed') throw new Error(`${b.name} 上传失败：${(row.error || row.output || '').toString().trim().split('\n').pop() || '未知原因'}`);
          if (row.state !== 'running') break;
        }
        done++;
      }
      toast(`已上传 ${done} 份备份到异地`);
    } catch (e) { toast(`${e.message}（已成功 ${done} 份）`, true); }
    closeModal(); await render();
  });
}
function offsiteForm(current) {
  const c = current.config, kind = field('异地存储', c.type, { select: [['', '不使用'], ['webdav', 'WebDAV（坚果云、Nextcloud 等）'], ['s3', 'S3 兼容（AWS、Cloudflare R2、阿里云 OSS、MinIO 等）']], required: false });
  const url = field('地址', c.url, { type: 'url', required: false, placeholder: 'https://dav.example.com/remote.php/dav/files/me', help: 'WebDAV 填目录地址；S3 填服务端点，如 https://s3.us-east-1.amazonaws.com。' });
  const user = field('账号 / Access Key', c.user, { required: false, max: 200 });
  const secret = field('密码 / Secret Key', '', { type: 'password', required: false, max: 500, help: current.has_secret ? '已保存。留空表示不修改。' : '' });
  secret.input.autocomplete = 'new-password'; user.input.autocomplete = 'off';
  const bucket = field('存储桶', c.bucket || '', { required: false, max: 63 });
  const region = field('区域', c.region || 'us-east-1', { required: false, max: 30, help: '多数 S3 兼容服务保留 us-east-1 即可；Cloudflare R2 填 auto；AWS 等按存储桶所在区域填写。' });
  const prefix = field('目录', c.prefix || 'junpanel', { required: false, max: 200, help: '备份放在此目录下，可用 / 分层。' });
  const auto = field('新备份自动上传', c.auto ? '1' : '0', { select: [['1', '是（含计划任务产生的备份）'], ['0', '否，只在点“上传”时上传']], required: false });
  const s3only = [bucket.n, region.n];
  const sync = () => { const k = kind.input.value; [url.n, user.n, secret.n, prefix.n, auto.n].forEach(x => x.hidden = !k); s3only.forEach(x => x.hidden = k !== 's3'); };
  kind.input.onchange = sync; sync();
  const payload = () => ({ type: kind.input.value, url: url.val(), user: user.val(), secret: secret.input.value, bucket: bucket.val(), region: region.val(), prefix: prefix.val(), auto: auto.input.value === '1' });
  const form = formModal('异地备份', [kind, url, user, secret, bucket, region, prefix, auto], '保存', async () => { await api('/offsite', payload()); closeModal(); toast('异地备份设置已保存'); await render(); }, { note: '备份仍先保存在本机，再上传一份到这里。恢复时使用本机副本；本机副本丢失时，可从异地存储下载文件后在“文件”页处理。密钥只保存在服务器的私有目录，不会再显示。' });
  const result = el('div', 'form-result'); result.setAttribute('role', 'status'); form.append(result);
  const test = button('测试连接', async () => { test.disabled = true; test.setAttribute('aria-busy', 'true'); test.lastChild.textContent = '测试中…'; result.className = 'form-result'; result.textContent = ''; try { await api('/offsite/test', payload()); result.className = 'form-result ok'; result.textContent = '连接成功，可以上传。'; toast('连接成功，可以上传'); } catch (e) { result.className = 'form-result bad'; result.textContent = `连接失败：${e.message}`; toast(e.message, true); } finally { test.disabled = false; test.removeAttribute('aria-busy'); test.lastChild.textContent = '测试连接'; } }, 'secondary');
  $('#modal-footer').prepend(test);
}
function restoreBackup(b) {
  const what = b.type === 'site'
    ? '该网站的全部文件将被替换为备份时的内容，备份之后新增或修改的文件会丢失。'
    : '该应用会先停止，其数据卷将被清空并替换为备份时的数据，再重新启动；备份之后写入的数据会丢失。仅适用于同一台服务器上的同一个应用。';
  confirm('恢复备份', `${what}开始前会自动创建一份“恢复前备份”，恢复失败时可用它回滚。`, () => mutation(`/backups/${b.id}/restore`, { confirm: true }), true);
}
function restoreDatabaseBackup(b) {
  const target = field('恢复到数据库', b.database, { max: 63, help: '默认恢复到原数据库。填写一个新名称，可以先恢复成副本核对，原数据库不受影响。' });
  formModal('恢复数据库备份', [target], '开始恢复', () => mutation(`/backups/${b.id}/restore`, { confirm: true, database: target.val() }), { danger: true, warning: true, note: `来源：${b.name} / ${b.database}，${date(b.created)}。目标数据库会先删除再重建，备份之后写入的数据会丢失；目标已存在时，会先自动做一份“恢复前备份”，恢复失败可以用它回滚。` });
}
const weekdayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
function frequencyText(s) {
  if (s.every === 'daily') return `每天 ${s.at}`;
  if (s.every === 'weekly') return `每${weekdayNames[s.weekday]} ${s.at}`;
  return `每隔 ${s.hours} 小时`;
}
function scheduleWhat(s, apps, sites, databases) {
  if (s.action === 'restart') return ['重启应用', (apps.find(a => a.id === s.target) || {}).name || s.target];
  const label = { site: '备份网站文件', app: '备份应用数据', database: '备份数据库' }[s.type] || '备份';
  const names = { site: (sites.find(x => x.id === s.target) || {}).name, app: (apps.find(a => a.id === s.target) || {}).name, database: (databases.find(d => d.id === s.target) || {}).name };
  return [label, (names[s.type] || s.target) + (s.type === 'database' ? ` / ${s.database}` : '') + `，保留 ${s.keep} 份`];
}
// The firewall: the panel's own nftables table, which only ever drops. Listening sockets come from ss.
async function firewallPage() {
  const data = await api('/firewall'), n = el('div'), rules = data.rules || [], ports = data.ports || [], ssh = data.ssh_ports || [22];
  const blocked = rules.filter(r => r.kind === 'block-ip'), closed = rules.filter(r => r.kind === 'close-port');
  action(button('刷新', render, 'secondary', 'refresh'), button('添加规则', () => firewallForm(ssh), 'primary', 'plus'));
  if (!data.supported) { n.append(empty('服务器没有安装 nftables', '通过 SSH 运行 apt install nftables 后刷新本页。安装前，面板不会改动任何网络规则。')); return n; }

  // One divided strip: whether the table is in force, what it holds, and the port it will never close.
  const strip = el('section', 'fw-strip');
  [['状态', rules.length ? (data.active ? '已生效' : '未生效') : '未启用', rules.length ? (data.active ? `面板规则表 inet junpanel` : '规则已保存，重启管理代理后重新应用') : '没有规则时不改动服务器', rules.length && !data.active ? 'warn' : ''],
   ['封禁地址', String(blocked.length), blocked.length ? `最近：${blocked[blocked.length - 1].source}` : '没有封禁', ''],
   ['关闭端口', String(closed.length), closed.length ? closed.map(r => r.port).join('、') : '全部按原样', ''],
   ['SSH 端口', ssh.join('、'), '始终保持开放，拒绝关闭', '']
  ].forEach(([label, value, sub, tone]) => { const c = el('div', `fw-cell${tone ? ' ' + tone : ''}`); c.append(el('span', 'fw-label', label), el('strong', 'ov-figure', value), el('small', '', sub)); strip.append(c); });
  n.append(strip);

  const list = panel('规则', el('span', 'muted fw-count', `${rules.length} 条`));
  if (!rules.length) list.append(el('p', 'muted ov-quiet', '还没有规则。封禁暴力破解的来源 IP，或关闭不该对外的端口；SSH 端口不能关闭。'));
  else {
    const t = table(['类型', '对象', '备注', '添加时间', '']);
    [...rules].reverse().forEach(r => {
      const what = r.kind === 'block-ip' ? el('code', '', r.source) : el('code', '', `${r.port} / ${{ tcp: 'TCP', udp: 'UDP', both: 'TCP+UDP' }[r.proto] || r.proto}`);
      const del = button('删除', () => confirm('删除规则', r.kind === 'block-ip' ? `删除后 ${r.source} 可以重新访问这台服务器。` : `删除后端口 ${r.port} 恢复为原样。`, () => mutation(`/firewall/rules/${r.id}`, undefined, 'DELETE'), true), 'quiet small danger-text');
      cells(t.body, tag(r.kind === 'block-ip' ? '封禁地址' : '关闭端口', r.kind === 'block-ip' ? 'bad' : ''), what, r.note || '—', new Date(r.created).toLocaleString('zh-CN', { hour12: false, month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }), del);
    });
    list.append(t.n);
  }

  const listening = panel('监听端口', el('span', 'muted fw-count', `${ports.filter(p => p.public).length} 个对外 · ${ports.filter(p => !p.public).length} 个仅本机`));
  if (!ports.length) listening.append(el('p', 'muted ov-quiet', '读取不到监听端口（需要 ss 命令）。'));
  else {
    const t = table(['端口', '协议', '监听地址', '进程', '范围', '']);
    ports.forEach(p => {
      const isClosed = closed.some(r => r.port === p.port && (r.proto === p.proto || r.proto === 'both')), isSSH = p.proto === 'tcp' && ssh.includes(p.port);
      let act = el('span');
      if (p.public && !isClosed && !isSSH) act = button('关闭', () => closePort(p.port, p.proto, p.process), 'quiet small');
      else if (isSSH && p.public) act = el('span', 'muted', '受保护');
      cells(t.body, el('strong', 'ov-figure', String(p.port)), p.proto.toUpperCase(), el('code', '', p.address), p.process || '—', isClosed ? tag('已关闭', 'warn') : tag(p.public ? '对外开放' : '仅本机', p.public ? 'blue' : ''), act);
    });
    listening.append(t.n);
  }
  n.append(list, listening);
  n.append(note('Docker 直接发布到公网的端口经过转发链，不受这里的规则影响；应用商店安装的应用只绑定 127.0.0.1，不需要额外关闭。'));
  return n;
}
function closePort(port, proto, process) {
  const web = port === 80 || port === 443;
  confirm(`关闭端口 ${port}`, web ? `端口 ${port} 是网站入口（${process || 'Caddy'}），关闭后所有网站将无法从外部访问。确定关闭吗？` : `关闭后外部将无法连接 ${proto.toUpperCase()} ${port}${process ? `（${process}）` : ''}，本机访问不受影响。`, () => mutation('/firewall/rules', { kind: 'close-port', port, proto, note: process ? `${process} 不对外` : '' }), web);
}
function firewallForm(ssh) {
  const n = el('div'), kind = field('规则类型', 'block-ip', { select: [['block-ip', '封禁 IP 或网段'], ['close-port', '关闭端口']] });
  const source = field('IP 或网段', '', { placeholder: '203.0.113.7 或 203.0.113.0/24', help: '来自这些地址的所有连接都会被丢弃。不要填你自己当前使用的 IP。' });
  const port = field('端口', '', { type: 'number', placeholder: '3306', help: `SSH 端口（${ssh.join('、')}）不能关闭。` }), proto = field('协议', 'tcp', { select: [['tcp', 'TCP'], ['udp', 'UDP'], ['both', 'TCP 和 UDP']] });
  const memo = field('备注', '', { required: false, max: 60, placeholder: '例如：SSH 暴力破解' });
  port.input.min = '1'; port.input.max = '65535';
  const sync = () => { const ip = kind.input.value === 'block-ip'; source.n.hidden = !ip; port.n.hidden = ip; proto.n.hidden = ip; source.input.required = ip; port.input.required = !ip; };
  kind.input.onchange = sync; sync();
  const f = el('form'); f.append(kind.n, source.n, port.n, proto.n, memo.n); n.append(f);
  const save = button('保存', async () => {
    if (!f.reportValidity()) return;
    const ip = kind.input.value === 'block-ip';
    await mutation('/firewall/rules', ip ? { kind: 'block-ip', source: source.val(), note: memo.val() } : { kind: 'close-port', port: Number(port.val()), proto: proto.input.value, note: memo.val() });
  }, 'primary');
  f.onsubmit = e => { e.preventDefault(); save.click(); };
  openModal('添加防火墙规则', n, [button('取消', closeModal), save]);
}
async function schedulesPage() {
  const [data, sites, apps, databases, catalog] = await Promise.all([api('/schedules'), api('/sites'), api('/apps'), api('/databases'), api('/catalog')]), rows = data.schedules, n = el('div');
  state.catalog = catalog;
  const siteRows = sites.sites;
  action(button('刷新', render, 'secondary', 'refresh'), button('新建计划任务', () => scheduleForm(null, data, siteRows, apps, databases), 'primary', 'plus'));
  n.append(note(`时间按服务器本地时区（${data.zone}）计算。到点时若面板在停机，开机后会补跑一次；应用正忙时会每 10 分钟重试，最多 3 次。定时备份会短暂停止应用。计划任务只支持备份和重启应用，不能执行任意命令。`));
  if (!rows.length) { n.append(empty('还没有计划任务', '点击“新建计划任务”，让面板按时间表备份网站、应用或数据库。')); return n; }
  const t = table(['名称', '内容', '频率', '下次运行', '最近一次', '操作']);
  rows.forEach(s => {
    const [kind, detail] = scheduleWhat(s, apps, siteRows, databases), what = el('div'), name = el('div'), last = el('div');
    name.append(el('strong', '', s.name), el('small', 'muted', s.enabled ? '已启用' : '已停用'));
    what.append(el('strong', '', kind), el('small', 'muted', detail));
    if (s.last) {
      const cls = { success: 'ok', failed: 'bad', running: 'blue' }[s.last.status] || '';
      last.append(tag({ success: '成功', failed: '失败', running: '运行中' }[s.last.status] || s.last.status, cls), el('small', 'muted', `${date(s.last.at)}${s.last.message ? ' · ' + s.last.message : ''}`));
    } else last.append(el('span', 'muted', '尚未运行'));
    cells(t.body, name, what, frequencyText(s), s.enabled ? date(s.next) : '—', last, ops(
      button('立即运行', () => mutation(`/schedules/${s.id}/run`, {}), 'quiet small'),
      button('编辑', () => scheduleForm(s, data, siteRows, apps, databases), 'quiet small'),
      button(s.enabled ? '停用' : '启用', () => mutation(`/schedules/${s.id}/toggle`, {}), 'quiet small'),
      button('删除', () => confirm('删除计划任务', `将删除“${s.name}”。它已创建的备份会保留，之后不再自动清理。`, () => mutation(`/schedules/${s.id}`, undefined, 'DELETE'), true), 'quiet small')));
  });
  n.append(t.n);
  return n;
}
function scheduleForm(current, data, sites, apps, databases) {
  const supported = state.catalog.filter(t => t.backup).map(t => t.key);
  const live = apps.filter(a => !a.removed);
  const targets = {
    site: sites.filter(s => s.kind === 'static').map(s => [s.id, `${s.name}（${s.domains[0]}）`]),
    app: live.filter(a => supported.includes(a.template)).map(a => [a.id, a.name]),
    database: databases.filter(d => d.kind !== 'redis').map(d => [d.id, d.name]),
    restart: live.map(a => [a.id, a.name]),
  };
  const c = current || { action: 'backup', type: 'site', keep: 7, every: 'daily', at: '03:00', weekday: 1, hours: 24 };
  const name = field('名称', c.name || '', { max: 60, placeholder: '例如：每晚备份博客' });
  const what = field('任务', c.action === 'restart' ? 'restart' : c.type, { select: [['site', '备份网站文件'], ['app', '备份应用数据（短暂停止应用）'], ['database', '备份数据库（SQL）'], ['restart', '重启应用']] });
  const target = field('对象', c.target || '', { select: [] });
  const database = field('数据库名称', c.database || 'junpanel', { max: 63, help: '仅字母、数字及下划线。' });
  const keep = field('保留份数', String(c.keep || 7), { type: 'number', help: '只清理这个计划任务创建的备份，超出的旧备份会被删除；手动备份不受影响。' });
  const every = field('频率', c.every, { select: [['daily', '每天'], ['weekly', '每周'], ['interval', '每隔几小时']] });
  const time = field('时间', c.at || '03:00', { type: 'time', help: `服务器本地时区：${data.zone}` });
  const weekday = field('星期', String(c.weekday ?? 1), { select: weekdayNames.map((n, i) => [String(i), n]) });
  const hours = field('间隔（小时）', String(c.hours || 24), { type: 'number', help: '1–168，从每次开始运行时计算。' });
  const refresh = () => {
    const kind = what.input.value;
    target.input.replaceChildren(...targets[kind].map(([v, text]) => { const o = el('option', '', text); o.value = v; return o; }));
    if (current && (current.action === 'restart' ? 'restart' : current.type) === kind) target.input.value = current.target;
    database.n.hidden = kind !== 'database'; database.input.required = kind === 'database';
    keep.n.hidden = kind === 'restart';
    const d = databases.find(x => x.id === target.input.value); if (kind === 'database' && d && !(current && current.target === d.id)) database.input.value = d.database || 'junpanel';
    const f = every.input.value;
    time.n.hidden = f === 'interval'; time.input.required = f !== 'interval';
    weekday.n.hidden = f !== 'weekly'; hours.n.hidden = f !== 'interval'; hours.input.required = f === 'interval';
  };
  what.input.onchange = refresh; target.input.onchange = refresh; every.input.onchange = refresh; refresh();
  formModal(current ? '编辑计划任务' : '新建计划任务', [name, what, target, database, keep, every, time, weekday, hours], current ? '保存' : '创建', async () => {
    if (!target.input.value) throw new Error('没有可选的对象');
    const kind = what.input.value, f = every.input.value;
    await mutation('/schedules', {
      id: current ? current.id : '', name: name.val(), action: kind === 'restart' ? 'restart' : 'backup', type: kind === 'restart' ? '' : kind,
      target: target.input.value, database: kind === 'database' ? database.val() : '', keep: kind === 'restart' ? 0 : Number(keep.val()),
      every: f, at: f === 'interval' ? '' : time.val(), weekday: f === 'weekly' ? Number(weekday.input.value) : 0, hours: f === 'interval' ? Number(hours.val()) : 0,
    });
  });
}
function setAlertBadge(count) { const b = $('#alert-badge'); if (!b) return; b.hidden = !count; b.textContent = count || ''; }
const alertKinds = { triggered: ['告警', 'bad'], reminder: ['仍未解决', 'warn'], resolved: ['已恢复', 'ok'] };
async function alertsPage() {
  const data = await api('/alerts'), cfg = data.config, n = el('div');
  setAlertBadge(data.active.length);
  action(button('立即检查', async () => { await api('/alerts/check', {}); toast('检查完成'); await render(); }, 'secondary', 'refresh'));

  const current = panel('当前告警', tag(data.active.length ? `${data.active.length} 条` : '一切正常', data.active.length ? 'bad' : 'ok'));
  if (!data.active.length) current.append(el('p', 'muted', '没有未解决的告警。面板每 30 秒检查一次。'));
  data.active.forEach(a => {
    const row = el('div', 'resource-row'), left = el('div', 'resource-left'), text = el('div', 'resource-name');
    text.append(el('strong', '', a.title), el('small', '', a.detail), el('small', '', `开始于 ${date(a.since)}`)); left.append(text);
    row.append(left, tag(a.severity === 'critical' ? '严重' : '警告', a.severity === 'critical' ? 'bad' : 'warn')); current.append(row);
  });
  n.append(current);

  const form = el('form'), delivery = data.delivery;
  const format = field('通知格式', cfg.format, { select: Object.entries(data.formats) });
  const url = field('Webhook 地址', '', { required: false, placeholder: cfg.url_set ? `已设置（${cfg.url_host}），留空则保持不变` : 'https://…', help: '地址常含密钥，保存后不再显示。企业微信、钉钉、飞书填机器人地址；钉钉的“加签”不支持，请用“自定义关键词”并包含“JunPanel”。' });
  const notify = field('发送通知', cfg.notify ? '1' : '0', { select: [['1', '开启'], ['0', '关闭（只在面板里显示）']] });
  const disk = field('磁盘空间', cfg.disk_on ? '1' : '0', { select: [['1', '监控'], ['0', '不监控']] }), diskPercent = field('磁盘告警阈值（已用 %）', String(cfg.disk_percent), { type: 'number' });
  const cert = field('证书到期', cfg.cert_on ? '1' : '0', { select: [['1', '监控'], ['0', '不监控']] }), certDays = field('证书提前提醒（天）', String(cfg.cert_days), { type: 'number', help: '有效期不足 30 天的短期证书（如 IP 证书）只在最后 1/5 有效期内提醒。' });
  const container = field('容器停止', cfg.container_on ? '1' : '0', { select: [['1', '监控'], ['0', '不监控']] });
  const service = field('Docker 与 Caddy 服务', cfg.service_on ? '1' : '0', { select: [['1', '监控'], ['0', '不监控']] });
  const siteWatch = field('网站无法访问', cfg.site_on ? '1' : '0', { select: [['1', '监控'], ['0', '不监控']], help: '面板创建的网站和主 Caddy 配置里的网站，连续约 2 分钟打不开才会告警。' });
  const repeat = field('未解决时的重复提醒间隔（小时）', String(cfg.repeat_hours), { type: 'number' });
  const error = el('div', 'form-error'), save = button('保存设置', () => form.requestSubmit(), 'primary');
  const test = button('发送测试通知', async () => { await api('/alerts/test', {}); toast('测试通知已发送，请到接收端确认'); }, 'secondary');
  form.className = 'form-grid'; url.n.classList.add('span-2'); error.classList.add('span-2');
  form.append(format.n, notify.n, url.n, disk.n, diskPercent.n, cert.n, certDays.n, container.n, service.n, siteWatch.n, repeat.n, error);
  form.onsubmit = async e => {
    e.preventDefault(); error.textContent = ''; save.disabled = true;
    try {
      await api('/alerts/config', { format: format.input.value, url: url.val(), clear_url: false, notify: notify.input.value === '1', disk_on: disk.input.value === '1', disk_percent: Number(diskPercent.val()), cert_on: cert.input.value === '1', cert_days: Number(certDays.val()), container_on: container.input.value === '1', service_on: service.input.value === '1', site_on: siteWatch.input.value === '1', repeat_hours: Number(repeat.val()) });
      toast('设置已保存'); await render();
    } catch (err) { error.textContent = err.message; } finally { save.disabled = false; }
  };
  const settings = panel('通知与规则', el('div', 'table-ops'));
  settings.querySelector('.table-ops').append(test, save);
  const hint = el('p', 'muted', '提示：手动执行 docker stop 的容器会提醒一次；面板内的停止、重启、备份操作不会。退出码为 0 的正常退出不提醒。');
  hint.style.margin = '0 0 16px';
  if (delivery) { const last = note(`最近一次通知（${date(delivery.at)}）：${delivery.message}`, !delivery.ok); last.style.marginBottom = '12px'; settings.append(last); }
  settings.append(hint, form);
  n.append(settings);

  const historyPanel = panel('最近事件');
  if (!data.history.length) historyPanel.append(el('p', 'muted', '还没有告警事件。'));
  else {
    const t = table(['时间', '类型', '内容']);
    data.history.slice(0, 30).forEach(h => { const what = el('div'); what.append(el('strong', '', h.title), el('small', 'muted', h.detail || '')); const [label, cls] = alertKinds[h.kind] || [h.kind, '']; cells(t.body, date(h.time), tag(label, cls), what); });
    historyPanel.append(t.n);
  }
  n.append(historyPanel);
  return n;
}
async function certsPage() {
  const certs = await api('/certificates'), n = el('div');
  action(button('刷新', render, 'secondary', 'refresh'));
  n.append(note('证书由 Caddy 自动签发和续期，无需手动操作。到期提醒可在“告警”中设置。'));
  if (!certs.certificates.length) { n.append(empty(certs.found ? '没有证书' : '未找到 Caddy 证书目录', certs.found ? 'Caddy 当前没有为已配置的网站保存证书。' : '读取 /var/lib/caddy 下的证书失败，可能 Caddy 使用了自定义数据目录。')); return n; }
  const t = table(['域名', '签发者', '到期时间', '剩余', '状态']);
  certs.certificates.forEach(c => cells(t.body, c.name, c.issuer, date(c.not_after), c.days_left < 0 ? '已过期' : `${c.days_left} 天`, tag(c.days_left < 0 ? '已过期' : c.warn ? '即将到期' : '正常', c.warn || c.days_left < 0 ? 'bad' : 'ok')));
  n.append(t.n); return n;
}
let appUpdateTimer, appUpdateCount = 0;
function installedLabel() {
  return appUpdateCount ? `已安装（${appUpdateCount} 可更新）` : '已安装';
}
function paintAppUpdate(node, status) {
  const label = { available: '可更新', checking: '检查更新中', unknown: '更新检查失败' }[status];
  node.hidden = !label;
  node.textContent = label || '';
  node.className = status === 'available' ? 'tag blue' : status === 'unknown' ? 'tag warn' : 'muted';
}
function showAppUpdates(apps) {
  clearTimeout(appUpdateTimer);
  const statuses = new Map(apps.map(a => [a.id, a.update_status]));
  appUpdateCount = apps.filter(a => a.update_status === 'available').length;
  const badge = $('#app-update-badge'), tab = $('#installed-tab');
  badge.hidden = !appUpdateCount;
  badge.textContent = appUpdateCount || '';
  badge.title = `${appUpdateCount} 个应用可更新`;
  if (tab) tab.textContent = installedLabel();
  $$('[data-app-update]').forEach(n => paintAppUpdate(n, statuses.get(n.dataset.appUpdate)));
  if (!apps.length || state.demo) return;
  const csrf = state.csrf;
  async function refreshUpdates() {
    if (state.csrf !== csrf) return;
    if (!document.hidden) {
      try {
        const rows = await api('/apps');
        if (state.csrf === csrf) showAppUpdates(rows);
        return;
      } catch { /* Retry after a temporary connection failure. */ }
    }
    if (state.csrf === csrf) appUpdateTimer = setTimeout(refreshUpdates, 30000);
  }
  appUpdateTimer = setTimeout(refreshUpdates, apps.some(a => a.update_status === 'checking') ? 3000 : 300000);
}
function setUpgradeBadge(ver) {
  const b = $('#upgrade-badge'); if (b) { b.hidden = !ver; b.textContent = ver ? '新' : ''; }
  const p = $('#upgrade-pill'); if (p) { p.hidden = !ver; p.textContent = ver ? `v${ver} 可升级` : ''; }
}
// The upgrade status, checked again first when the last check is more than ten minutes old.
async function freshUpgrade() {
  const d = await api('/upgrade'), at = d.checked_at && !d.checked_at.startsWith('0001') ? new Date(d.checked_at).getTime() : 0;
  if (d.auto_check !== false && Date.now() - at < 10 * 60 * 1000) return d;
  try { await api('/upgrade/check', {}); return await api('/upgrade'); } catch { return d; }
}
// One dialog from anywhere: what changes, then the upgrade itself in the same place.
async function upgradeDialog() {
  const d = await freshUpgrade(), n = el('div', 'up-dialog');
  setUpgradeBadge(d.available ? d.latest.version : '');
  if (!d.available) {
    n.append(el('p', '', d.check_error ? `检查更新失败：${d.check_error}` : `已是最新版本 v${d.current}。`));
    openModal('版本升级', n, [button('关闭', closeModal)]); return;
  }
  const latest = d.latest, versions = el('div', 'up-versions');
  versions.append(el('span', 'up-from', `v${d.current}`), el('span', 'up-arrow', '→'), el('strong', 'up-to', `v${latest.version}`));
  n.append(versions, el('p', 'up-what', '约 1 分钟完成。网站和应用不中断，不用重新登录；安装包先校验再安装，失败自动回滚。'));
  if (latest.notes) n.append(el('pre', 'log-view up-notes', latest.notes));
  if (d.notes_url) { const p = el('p', 'muted up-link'); p.append(link(d.notes_url, '在 GitHub 查看完整发布说明')); n.append(p); }
  if (!d.supported) n.append(note(d.unsupported_reason, true));
  (d.blockers || []).forEach(b => n.append(note(b + '。请等它结束后再升级。', true)));
  const go = button('立即升级', async () => { const r = await api('/upgrade', {}); closeModal(); watchUpgrade(latest.version, r.id); }, 'primary');
  go.disabled = !d.can_upgrade;
  openModal(`升级到 v${latest.version}`, n, [button('稍后', closeModal), go]);
}
async function upgradePage() {
  const d = await freshUpgrade(), n = el('div'), latest = d.latest;
  setUpgradeBadge(d.available ? latest.version : '');
  action(button('立即检查', async () => { const r = await api('/upgrade/check', {}); if (r.check_error) toast(`检查更新失败：${r.check_error}`, true); else if (r.available && r.latest) toast(`发现新版本 v${r.latest.version}（当前 v${r.current}），可以升级`); else toast(`已是最新版本 v${r.current}，没有可用更新`); await render(); }, 'secondary', 'refresh'));
  const versions = panel('版本', tag(d.available ? '有新版本' : '已是最新', d.available ? 'blue' : 'ok'));
  const rows = [['当前版本', `v${d.current}`], ['最新版本', latest ? `v${latest.version}` : '尚未检查'], ['上次检查', d.checked_at && d.checked_at !== '0001-01-01T00:00:00Z' ? date(d.checked_at) : '—']];
  const list = el('dl', 'details'); rows.forEach(([k, v]) => { list.append(el('dt', '', k), el('dd', '', v)); }); versions.append(list);
  if (d.check_error) versions.append(note(`检查更新失败：${d.check_error}`, true));
  const every = [[1, '每小时'], [3, '每 3 小时'], [6, '每 6 小时（默认）'], [12, '每 12 小时'], [24, '每天'], [72, '每 3 天'], [168, '每周']], hours = d.interval_hours || 6;
  const auto = field('自动检查更新', d.auto_check ? String(hours) : 'off', { select: [...every.map(([h, t]) => [String(h), t]), ['off', '关闭']], help: '检查只读取 GitHub 上公开的版本信息，不会发送你的服务器信息。关闭后仍可手动检查；手动检查的结果会立即提示。' });
  let chosen = hours;
  auto.input.onchange = async () => { try { const off = auto.input.value === 'off'; if (!off) chosen = Number(auto.input.value); await api('/upgrade/config', { auto_check: !off, interval_hours: chosen }); toast(off ? '已关闭自动检查更新' : `已设置：${every.find(([h]) => h === chosen)[1]}检查一次更新`); } catch (e) { toast(e.message, true); } };
  versions.append(auto.n); n.append(versions);

  if (d.run) {
    const cls = { running: 'blue', done: 'ok', failed: 'bad' }[d.run.state] || '', label = { running: '进行中', done: '已完成', failed: '失败' }[d.run.state] || d.run.state;
    const run = panel(`最近一次升级（v${d.run.target}）`, tag(label, cls));
    run.append(el('p', 'muted', `${d.run.message || ''}${d.run.started ? ' · 开始于 ' + date(d.run.started) : ''}`));
    if (d.log && d.run.state !== 'done') run.append(el('pre', 'log-view', d.log));
    n.append(run);
  }
  if (!d.available) { n.append(note(latest ? '当前已是最新版本。' : '还没有检查过更新，点击右上角“立即检查”。')); return n; }

  const up = panel(`新版本 v${latest.version}`, tag('可升级', 'blue'));
  if (latest.notes) { const notes = el('pre', 'log-view', latest.notes); up.append(notes); }
  const full = el('p', 'muted', '完整的发布说明：'); full.append(link(d.notes_url, d.notes_url)); up.append(full);
  up.append(note('升级会下载安装包并用发布时固定的 SHA-256 校验，通过后才安装；面板和管理代理会重启约 1 分钟，现有应用和 Caddy 不受影响，不用重新登录，账号、数据、备份与计划任务保留。安装失败会自动回滚。'));
  if (!d.supported) up.append(note(d.unsupported_reason, true));
  d.blockers.forEach(b => up.append(note(b + '。请等它结束后再升级。', true)));
  const go = button(`升级到 v${latest.version}`, () => upgradeDialog(), 'primary', 'refresh');
  go.disabled = !d.can_upgrade; up.append(go); n.append(up);
  return n;
}
function watchUpgrade(target, jobId) {
  const steps = ['下载', '校验', '解包', '安装', '重启'], stageIndex = { download: 0, verify: 1, unpack: 2, install: 3 };
  const content = el('div', 'upgrade-progress'), bar = el('div', 'bar'), fill = el('div', 'bar-fill'), percent = el('strong', 'bar-percent', '0%');
  bar.setAttribute('role', 'progressbar'); bar.setAttribute('aria-valuemin', '0'); bar.setAttribute('aria-valuemax', '100'); bar.append(fill);
  const head = el('div', 'bar-head'), label = el('span', '', '正在下载并校验安装包…'); head.append(label, percent);
  const list = el('ol', 'steps'), items = steps.map(s => { const li = el('li', '', s); list.append(li); return li; });
  const out = el('pre', 'log-view', ''), details = el('details', 'upgrade-log'); details.append(el('summary', '', '查看详细输出'), out);
  const banner = el('div', 'job-banner running'), mark = el('span', 'job-mark spin'), bannerText = el('div'), bannerHead = el('strong'), bannerSub = el('small');
  bannerText.append(bannerHead, bannerSub); banner.append(mark, bannerText); banner.setAttribute('role', 'status');
  const setBanner = (kind, headText, sub) => { banner.className = `job-banner ${kind}`; mark.className = kind === 'running' ? 'job-mark spin' : 'job-mark'; mark.textContent = kind === 'success' ? '✓' : kind === 'failed' ? '✕' : ''; bannerHead.textContent = headText; bannerSub.textContent = sub; };
  setBanner('running', `正在升级到 v${target}`, '面板重启期间连接会短暂中断，属于正常现象，请不要关闭此页面。完成后这里会变成绿色的“升级完成”。');
  content.append(banner, head, bar, list, details);
  openModal(`升级到 v${target}`, content, [button('关闭', closeModal)]);
  let shown = 0, current = 0, restartedAt = 0;
  const draw = (value, text) => {
    shown = Math.max(shown, Math.min(100, Math.round(value))); fill.style.width = `${shown}%`; percent.textContent = `${shown}%`; bar.setAttribute('aria-valuenow', String(shown));
    if (text) label.textContent = text;
    items.forEach((li, i) => { li.className = i < current ? 'done' : i === current ? 'active' : ''; });
  };
  draw(1);
  const started = Date.now(); let phase = 1;
  const timer = setInterval(async () => {
    try {
      if (phase === 1) {
        let jobs, status; try { [jobs, status] = await Promise.all([api('/jobs'), api('/upgrade')]); } catch { phase = 2; restartedAt = Date.now(); current = 4; draw(shown, '管理代理正在重启…'); out.textContent += '\n管理代理正在重启…'; return; }
        const j = jobs.find(x => x.id === jobId); if (!j) { phase = 2; restartedAt = Date.now(); current = 4; return; }
        out.textContent = j.output || '正在下载并校验安装包…';
        const run = status.run;
        if (run && run.target === target && run.stage in stageIndex) { current = stageIndex[run.stage]; draw(run.percent, ['正在下载安装包…', '正在校验 SHA-256…', '正在解包并核对版本…', '正在运行安装器…'][current]); }
        if (j.state === 'failed') { clearInterval(timer); label.textContent = '升级失败'; fill.classList.add('failed'); setBanner('failed', '升级失败', j.error || '请查看详细输出，原版本不受影响。'); out.textContent += `\n升级失败：${j.error}`; details.open = true; return; }
        if (j.state === 'success') { phase = 2; restartedAt = Date.now(); current = 3; draw(Math.max(shown, 78), '安装器已启动，等待面板重启…'); }
      } else {
        // The installer reports nothing while the services restart, so the bar eases toward 97%.
        const waited = (Date.now() - restartedAt) / 1000; draw(78 + 19 * (1 - Math.exp(-waited / 25)), current === 4 ? '正在重启面板…' : '安装器运行中，等待面板重启…');
        const r = await fetch('/api/meta', { signal: AbortSignal.timeout(4000), cache: 'no-store' }).catch(() => null);
        const meta = r && r.ok ? await r.json().catch(() => null) : null;
        if (meta && meta.version === target) { clearInterval(timer); current = steps.length; draw(100, `已升级到 v${target}，正在重新加载…`); setBanner('success', `升级完成：已是 v${target}`, '页面即将自动刷新为新版本。'); out.textContent += `\n已升级到 v${target}，正在重新加载…`; try { sessionStorage.setItem('junpanel-upgraded', target); } catch {} setTimeout(() => location.reload(), 1500); return; }
        if (!meta && current < 4) current = 4;
        if (Date.now() - started > 8 * 60 * 1000) { clearInterval(timer); fill.classList.add('failed'); label.textContent = '等待超时'; setBanner('failed', '等待超时', '没有等到新版本启动。请刷新页面查看结果，或查看下面的说明。'); out.textContent += '\n等待超时。请刷新页面后到“版本升级”页查看结果和安装日志；如果面板打不开，请通过 SSH 查看 journalctl -u junpanel-agent -u junpanel-web。'; details.open = true; }
      }
    } catch (e) { out.textContent += `\n${e.message}`; }
  }, 1000);
  // The confirmation dialog closed just before this one opened, and its 'close' event is delivered
  // asynchronously, so only start listening after that has passed.
  setTimeout(() => modal.addEventListener('close', () => clearInterval(timer), { once: true }), 200);
}
