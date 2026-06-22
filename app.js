const app = document.getElementById('app');
const catalog = document.getElementById('screenCatalog');

const screens = [
  ['首页总览', 1], ['长者列表', 2], ['个人主页', 3], ['快速采集', 4], ['确认草稿', 5],
  ['身体风险图', 6], ['健康台账', 7], ['健康时间轴', 8], ['计划与训练', 9], ['叙事化报告', 10]
];

let currentScreen = 1;

const icon = {
  home: '⌂', people: '♧', capture: '＋', plan: '✦', report: '▤', bell: '♢',
  residents: '♧', risk: '!', note: '⌑', ai: '✦', training: '◌', checklist: '✓',
  ledger: '▤', body: '◒', timeline: '⌁', calendar: '◫', heart: '♥', microphone: '◉',
  camera: '▣', pen: '✎', shield: '◆', moon: '◐', activity: '↗', family: '◒'
};

function tag(kind, text) {
  return `<span class="tag ${kind}">${text}</span>`;
}

function topStatus() {
  return `<div class="statusbar"><span>9:41</span><span class="status-icons">▮▮▮　◔　<i></i></span></div>`;
}

function header(title, subtitle = '', action = icon.bell, back = false) {
  return `<div class="page-header">
    <div class="${back ? 'title-with-back' : ''}">${back ? `<button class="back-button" data-open="3" aria-label="返回">‹</button>` : ''}<div><h2>${title}</h2>${subtitle ? `<p>${subtitle}</p>` : ''}</div></div>
    ${action ? `<button class="header-icon" aria-label="更多">${action}</button>` : ''}
  </div>`;
}

function bottomNav(active) {
  const tabs = [
    [1, icon.home, '首页'], [2, icon.people, '长者'], [4, icon.capture, '采集'], [9, icon.plan, '计划'], [10, icon.report, '报告']
  ];
  return `<nav class="bottom-nav" aria-label="底部导航">${tabs.map(([id, ico, name]) => `
    <button class="nav-item ${active === id ? 'is-active' : ''}" data-open="${id}"><b>${ico}</b><span>${name}</span></button>`).join('')}</nav>`;
}

function layout(content, active, extraClass = '') {
  return `<section class="screen ${extraClass}"><main class="screen-content">${topStatus()}${content}</main>${bottomNav(active)}</section>`;
}

function metric(name, number, caption, ico, kind = '') {
  return `<article class="metric ${kind}"><div class="metric-top"><span>${name}</span><b class="metric-icon">${ico}</b></div><strong>${number}</strong><small>${caption}</small></article>`;
}

function personCard(name, room, reason, status, statusText, target) {
  return `<article class="focus-card card">
    <div class="person-row"><span class="person-avatar ${name === '陈阿姨' ? 'warm' : ''}">${name.slice(0, 1)}</span><div class="person-meta"><strong>${name}</strong><span>${room}</span></div>${tag(status, statusText)}</div>
    <p class="focus-reason">${reason}</p><div class="card-footer"><span class="update-time">今日 09:20 更新</span><button class="text-button" data-open="${target}">查看台账 ›</button></div>
  </article>`;
}

function screen1() {
  const content = `
    <div class="page-header"><div><p class="facility-chip"><i class="facility-dot"></i>东涌敬老院</p><h2 class="greeting" style="margin-top:11px">早上好，照护团队</h2><p>今天有 6 位长者需要优先关注</p></div><button class="avatar-button" aria-label="消息">${icon.bell}</button></div>
    <section class="metric-grid">
      ${metric('在院长者', '128', '较昨日 +1', icon.residents)}
      ${metric('今日高风险', '3', '需要优先处理', icon.risk, 'alert')}
      ${metric('待补记录', '8', '午前需完成', icon.note, 'alert')}
      ${metric('待确认', '5', 'AI草稿记录', icon.ai, 'purple')}
      ${metric('今日训练', '12', '已完成 4 项', icon.training)}
      ${metric('待审计划', '2', '健康计划更新', icon.checklist, 'purple')}
    </section>
    <div class="section-heading"><h3>重点关注</h3><button class="text-button" data-open="2">查看全部</button></div>
    ${personCard('王伯', '308 房｜护理三级', '左髋压疮风险上升，夜间翻身不足', 'danger', '高风险', 3)}
    ${personCard('陈阿姨', '215 房｜护理二级', '睡眠中断，近两日活动参与偏低', 'attention', '需关注', 3)}
    <div class="section-heading"><h3>今日任务</h3><span>共 4 项</span></div>
    <section class="task-list">
      <article class="task card"><b class="task-icon">${icon.ai}</b><p>确认 AI 识别的护理记录</p><small>5 条</small></article>
      <article class="task card"><b class="task-icon">${icon.note}</b><p>完成上午护理记录</p><small>8 人</small></article>
      <article class="task card"><b class="task-icon">${icon.body}</b><p>查看王伯的压疮风险</p><small>10:30 前</small></article>
      <article class="task card"><b class="task-icon">${icon.training}</b><p>准备下午训练分组</p><small>14:00</small></article>
    </section>`;
  return layout(content, 1);
}

function elderCard(name, details, status, statusText, pressure, plan, updated, target = 3) {
  return `<article class="elder-card card">
    <div class="person-row"><span class="person-avatar ${name === '陈阿姨' ? 'warm' : ''}">${name.slice(0,1)}</span><div class="person-meta"><strong>${name}</strong><span>${details}</span></div>${tag(status, statusText)}</div>
    <div class="elder-detail"><span><b>压疮风险：</b>${pressure}</span><span><b>训练：</b>${plan}</span><span><b>计划：</b>${statusText === '稳定' ? '进行中' : '已更新'}</span></div>
    <div class="elder-bottom"><span class="update-time">${updated}</span><button class="text-button" data-open="${target}">查看主页 ›</button></div>
  </article>`;
}

function screen2() {
  const content = `
    ${header('长者', '共 128 位在院长者', icon.people)}
    <div class="search-box">⌕ <span>搜索姓名 / 房间号</span></div>
    <div class="filter-row"><button class="filter selected">全部</button><button class="filter">高风险</button><button class="filter">需关注</button><button class="filter">稳定</button><button class="filter">最近更新</button></div>
    <div class="section-heading"><h3>长者列表</h3><span>按更新时间排序</span></div>
    ${elderCard('王伯', '308 房｜82 岁｜护理三级', 'danger', '高风险', '左髋高', '上肢节奏训练', '今日 09:20 更新')}
    ${elderCard('陈阿姨', '215 房｜79 岁｜护理二级', 'attention', '需关注', '低', '轻量活动鼓励', '今日 08:45 更新')}
    ${elderCard('李叔', '112 房｜76 岁｜护理二级', 'stable', '稳定', '低', '步态训练', '昨日 16:30 更新')}
    ${elderCard('周奶奶', '126 房｜88 岁｜护理三级', 'stable', '稳定', '中', '音乐陪伴训练', '昨日 15:18 更新')}
  `;
  return layout(content, 2);
}

function screen3() {
  const modules = [
    [7, icon.ledger, '健康台账'], [6, icon.body, '身体风险图'], [8, icon.timeline, '健康时间轴'],
    [9, icon.training, '训练安排'], [9, icon.plan, '健康计划'], [10, icon.report, '每周报告']
  ];
  const content = `
    ${header('长者主页', '个人状态总览', icon.note, true)}
    <article class="profile-card card"><div class="person-row"><span class="person-avatar">王</span><div class="profile-info"><h3>王伯</h3><p>82 岁｜308 房｜护理三级</p><p>语言偏好：粤语 / 普通话</p></div></div><div class="today-state"><p>今日状态</p><strong>需关注</strong></div></article>
    <div class="section-heading"><h3>主要风险</h3><span>今日更新</span></div>
    <section class="risk-list">
      <article class="risk-line card"><i class="risk-dot"></i><span>压疮风险</span><b>中</b></article>
      <article class="risk-line card"><i class="risk-dot"></i><span>睡眠质量</span><b>下降</b></article>
      <article class="risk-line card"><i class="risk-dot"></i><span>活动参与</span><b>偏低</b></article>
    </section>
    <div class="section-heading"><h3>今日建议</h3>${tag('ai','AI辅助')}</div>
    <article class="suggestion card"><h4>照护重点</h4><ul><li>每 2 小时协助翻身</li><li>检查左髋皮肤状态</li><li>鼓励轻量上肢活动</li></ul></article>
    <div class="section-heading"><h3>个人台账</h3><span>点击进入</span></div>
    <section class="module-grid">${modules.map(([id, ico, title]) => `<button class="module" data-open="${id}"><em>${ico}</em><span>${title}</span></button>`).join('')}</section>`;
  return layout(content, 2);
}

function screen4() {
  const items = [
    [icon.camera, '拍照识别', '识别纸质护理表、翻身记录、活动签到、药物记录'],
    [icon.microphone, '语音记录', '巡房时口述，系统自动整理'],
    [icon.capture, '快速点选', '饮食、睡眠、情绪、行动、皮肤、训练反馈'],
    [icon.pen, '文字备注', '补充特殊情况']
  ];
  const content = `
    ${header('快速采集', '选择一种记录方式', icon.note)}
    <article class="capture-hero card"><p>让记录回到照护现场</p><h3>轻一点，完整一点</h3></article>
    <section class="capture-grid">${items.map(([ico, title, desc], idx) => `<button class="capture-item" data-open="${idx === 0 ? '5' : '4'}"><i class="capture-icon">${ico}</i><strong>${title}</strong><span>${desc}</span></button>`).join('')}</section>
    <div class="section-heading"><h3>AI草稿记录</h3><span>待确认 5 条</span></div>
    <article class="draft-card card"><b class="draft-icon">${icon.ai}</b><p><strong>王伯</strong>：午餐 75%，左髋轻微发红</p>${tag('ai', 'AI草稿')}</article>
    <article class="draft-card card"><b class="draft-icon">${icon.ai}</b><p><strong>陈阿姨</strong>：夜间睡眠中断，情绪偏低</p>${tag('ai', 'AI草稿')}</article>
    <article class="draft-card card"><b class="draft-icon">${icon.ai}</b><p><strong>李叔</strong>：上肢训练完成，反应积极</p>${tag('ai', 'AI草稿')}</article>
    <button class="text-button" style="margin:13px 2px" data-open="5">查看并确认AI草稿 ›</button>`;
  return layout(content, 4);
}

function screen5() {
  const fields = [
    ['长者', '王伯', ''], ['日期', '6 月 22 日 11:40', ''], ['饮食摄入', '午餐约 75%', '高置信'],
    ['皮肤状态', '左髋轻微发红', '需人工确认'], ['翻身次数', '上午 2 次', '中置信'], ['情绪', '平稳', '高置信'], ['活动参与', '未参加上午活动', '中置信']
  ];
  const content = `
    ${header('确认AI草稿', '护理人员确认后才会进入正式台账', '', true)}
    <article class="source-preview card"><div class="paper"><b>护理记录</b><span>午餐：七成五</span><span>左髋略红</span><span>翻身：2 次</span></div><div class="source-copy"><h4>纸质护理记录照片</h4><p>已完成文字与字段识别</p>${tag('ai', 'AI草稿')}</div></article>
    <div class="section-heading"><h3>识别结果</h3>${tag('confirmed','可编辑')}</div>
    <article class="field-list card">${fields.map(([key, val, confidence]) => `<div class="field-row ${confidence === '需人工确认' ? 'low' : ''}"><span>${key}</span><b>${val}${confidence ? `<em class="confidence">${confidence}</em>` : ''}</b></div>`).join('')}</article>
    <div class="section-heading"><h3>将归档到</h3><span>自动关联</span></div>
    <article class="archive-box card"><div class="archive-chips"><span>饮食营养</span><span>皮肤与压疮风险</span><span>日常护理</span><span>活动参与</span><span>健康时间轴</span></div></article>
    <aside class="notice"><b>✦</b><span>AI仅辅助记录与整理，不做诊断。请核对后再确认保存。</span></aside>`;
  return layout(content, 4, 'draft-screen').replace('</section>', '<div class="screen-actions"><button class="button">编辑</button><button class="button primary" data-open="7">确认保存</button></div></section>');
}

function bodySvg() {
  return `<svg class="body-svg" viewBox="0 0 320 355" aria-label="简洁人体背面轮廓与风险热区">
    <defs><radialGradient id="heatRed"><stop stop-color="#ed7773" stop-opacity=".9"/><stop offset=".55" stop-color="#f5aaa5" stop-opacity=".55"/><stop offset="1" stop-color="#f8d8d5" stop-opacity="0"/></radialGradient><radialGradient id="heatAmber"><stop stop-color="#e6ae42" stop-opacity=".85"/><stop offset=".55" stop-color="#f1d388" stop-opacity=".48"/><stop offset="1" stop-color="#f8ecd1" stop-opacity="0"/></radialGradient></defs>
    <g fill="#dcebea" stroke="#6aa59e" stroke-width="2.4" stroke-linejoin="round"><circle cx="160" cy="46" r="25"/><path d="M130 77 C124 97,126 123,132 146 L144 189 L138 244 L149 323 L162 323 L164 244 L168 244 L171 323 L184 323 L187 244 L180 189 L192 146 C198 123,196 97,190 77 C175 87,145 87,130 77Z"/><path d="M130 88 C112 99,104 123,100 151 L108 157 C117 136,125 122,137 112"/><path d="M190 88 C208 99,216 123,220 151 L212 157 C203 136,195 122,183 112"/></g>
    <ellipse cx="143" cy="181" rx="35" ry="33" fill="url(#heatRed)"/><ellipse cx="171" cy="307" rx="27" ry="20" fill="url(#heatAmber)"/><ellipse cx="203" cy="103" rx="21" ry="18" fill="url(#heatAmber)"/>
    <circle cx="143" cy="181" r="5" fill="#d95050"/><circle cx="171" cy="307" r="5" fill="#c98518"/><circle cx="203" cy="103" r="5" fill="#d5a643"/>
  </svg>`;
}

function screen6() {
  const content = `
    ${header('身体风险图', '王伯｜308 房', icon.note, true)}
    <div class="segmented"><button class="active">压疮</button><button>疼痛</button><button>活动</button></div>
    <article class="body-map-card card">${bodySvg()}<span class="body-label shoulder">右肩轻微不适</span><span class="body-label hip">左髋高压风险</span><span class="body-label heel">右足跟中度风险</span></article>
    <div class="tiny-legend"><i></i><span>高风险</span><i></i><span>需关注</span></div>
    <article class="priority-card card"><h4>护理重点</h4><p>检查左髋皮肤，减少连续受压，14:30 前协助翻身。</p></article>
    <div class="source-strip">⌁ <span>数据来源：<b>智能床垫 + 护工记录</b></span></div>`;
  return layout(content, 2);
}

function spark(points, color) {
  return `<svg class="sparkline" viewBox="0 0 70 29" aria-hidden="true"><path d="M2,25 L${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M2,26 H68" fill="none" stroke="#eaf0f0" stroke-width="1"/></svg>`;
}

function ledgerCard(ico, kind, title, text, chart) {
  return `<article class="ledger-card card"><i class="ledger-icon ${kind}">${ico}</i><div class="ledger-copy"><strong>${title}</strong><p>${text}</p></div>${chart}</article>`;
}

function screen7() {
  const content = `
    ${header('健康台账', '王伯｜连续照护记录', icon.note, true)}
    <div class="segmented"><button class="active">今日</button><button>本周</button><button>本月</button></div>
    ${ledgerCard(icon.heart, '', '身体状态', '压疮风险上升，行动稳定', spark('16,18 L28,15 L40,17 L54,9 L68,7', '#d95050'))}
    ${ledgerCard(icon.note, 'orange', '日常护理', '饮食稳定，睡眠下降', spark('16,12 L28,12 L40,17 L54,18 L68,22', '#c98518'))}
    ${ledgerCard(icon.people, 'blue', '认知与情绪', '沟通顺畅，情绪总体稳定', spark('16,18 L28,15 L40,15 L54,13 L68,14', '#52789a'))}
    ${ledgerCard(icon.training, 'purple', '训练反馈', '参与 2 次，反应积极', spark('16,23 L28,19 L40,16 L54,10 L68,8', '#7862c7'))}
    ${ledgerCard(icon.plan, 'rose', '健康计划', '减压计划已更新', spark('16,17 L28,17 L40,13 L54,13 L68,9', '#c26f78'))}
    <article class="ai-summary card"><h4>✦ AI摘要</h4><p>本周饮食与情绪整体稳定。左髋皮肤状态较上周需更多关注，已增加翻身频率；训练参与后互动反应积极。</p></article>`;
  return layout(content, 2);
}

function event(time, type, kind, description, source) {
  const className = type === '风险' ? 'risk' : type === 'AI记录' ? 'ai-event' : '';
  const tagKind = type === '风险' ? 'attention' : type === 'AI记录' ? 'ai' : 'confirmed';
  return `<article class="timeline-event ${className}"><span class="event-time">${time}</span><div class="event-card card"><div class="event-title"><strong>${description}</strong>${tag(tagKind, type)}</div><p>${source}</p><div class="event-footer"><span>数据已进入健康时间轴</span><button class="text-button">查看详情 ›</button></div></div></article>`;
}

function screen8() {
  const content = `
    ${header('健康时间轴', '王伯｜从纸质记录到连续事件链', icon.note, true)}
    <div class="filter-row"><button class="filter selected">全部</button><button class="filter">风险</button><button class="filter">护理</button><button class="filter">活动</button><button class="filter">家属</button><button class="filter">AI记录</button></div>
    <section class="timeline">
      ${event('今天 11:40', 'AI记录', 'ai-event', 'AI 记录已确认', '来源：纸质护理记录照片｜午餐 75%，左髋轻微发红')}
      ${event('今天 10:05', '风险', 'risk', '智能床垫提醒', '连续受压时间接近阈值，已提醒协助翻身')}
      ${event('昨天 15:30', '活动', '', '上肢节奏训练完成', '来源：训练反馈｜互动反应积极，完成度良好')}
      ${event('昨天 14:20', '护理', '', '护工翻身记录', '来源：护理快速点选｜左侧卧位，皮肤无破损')}
      ${event('6 月 20 日 19:10', '家属', '', '家属视频通话完成', '来源：家属沟通｜王伯情绪平稳，愿意分享训练感受')}
    </section>`;
  return layout(content, 2);
}

function screen9() {
  const content = `
    ${header('计划与训练', '基于健康台账生成', icon.plan)}
    <article class="plan-card training card"><div class="plan-top"><h3>个性化训练</h3>${tag('confirmed', '进行中')}</div><p class="plan-detail">上肢音乐节奏训练，本周 2 次</p><div class="plan-meta"><span>行动状态</span><span>认知水平</span><span>兴趣偏好</span><span>疲劳反馈</span></div><p class="plan-detail" style="margin-top:0">当前反馈：反应积极</p><button class="button">查看训练模块</button></article>
    <article class="plan-card plan card"><div class="plan-top"><h3>健康计划共创</h3>${tag('ai', '已更新')}</div><p class="plan-detail">当前目标：压疮减压、睡眠观察、轻量活动鼓励</p><div class="plan-meta"><span>护工</span><span>护士</span><span>家属</span></div><p class="plan-detail" style="margin-top:0">最近更新：6 月 22 日</p><button class="button">查看健康计划</button></article>
    <article class="evidence-card card"><h4>数据依据</h4><div class="chip-row">${tag('attention','压疮风险上升')}${tag('confirmed','训练反馈积极')}${tag('attention','睡眠下降')}${tag('stable','情绪稳定')}</div></article>`;
  return layout(content, 9);
}

function screen10() {
  const content = `
    ${header('每周照护故事', '把台账转成每个人都看得懂的照护语言', icon.report)}
    <article class="report-meta card"><strong>王伯｜6 月 17 日 – 6 月 23 日</strong><p>由护理记录、训练反馈、健康计划共同生成</p></article>
    <div class="segmented" style="margin-top:12px"><button class="active">照护人员版</button><button>家属版</button></div>
    <article class="report-card card"><h3>这一周，王伯的照护故事</h3><p>本周参加两次上肢音乐节奏训练，互动反应积极；情绪总体稳定。<mark>左髋压疮风险略有上升</mark>，已增加翻身频率并继续观察。睡眠质量轻微下降，建议夜间继续观察。</p><div class="report-tags">${tag('attention','健康趋势：需关注')}${tag('stable','训练反馈：积极')}${tag('confirmed','健康计划：已更新')}${tag('ai','家属更新：可发送')}</div></article>
    <div class="section-heading"><h3>交接要点</h3><span>可按需编辑</span></div>
    <article class="task card"><b class="task-icon">${icon.body}</b><p>继续检查左髋皮肤与夜间翻身记录</p></article>
    <article class="task card"><b class="task-icon">${icon.moon}</b><p>跟进夜间睡眠中断的原因与频率</p></article>
    <div class="report-actions"><button class="button">编辑摘要</button><button class="button primary">发送给家属</button><button class="button">保存为交接记录</button></div>`;
  return layout(content, 10);
}

const renderers = { 1: screen1, 2: screen2, 3: screen3, 4: screen4, 5: screen5, 6: screen6, 7: screen7, 8: screen8, 9: screen9, 10: screen10 };

function render() {
  app.innerHTML = renderers[currentScreen]();
  catalog.innerHTML = screens.map(([name, id], index) => `<button class="catalog-button ${currentScreen === id ? 'is-active' : ''}" data-screen="${id}">${index + 1}. ${name}</button>`).join('');
}

document.addEventListener('click', (event) => {
  const screenTarget = event.target.closest('[data-screen]');
  const appTarget = event.target.closest('[data-open]');
  const id = screenTarget?.dataset.screen || appTarget?.dataset.open;
  if (id) {
    currentScreen = Number(id);
    render();
    const scrollArea = app.querySelector('.screen-content');
    if (scrollArea) scrollArea.scrollTop = 0;
  }
});

render();
