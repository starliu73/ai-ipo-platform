/* ============================================================
   上市领航 IPO PILOT — 交互逻辑
   纯前端原型，所有数据在浏览器本地计算
   ============================================================ */

/* ---------- 上市板块数据 ---------- */
const PATHS = {
  star: {
    name: '科创板',
    badge: '硬科技企业的主阵地',
    desc: '面向世界科技前沿与国家重大需求，重点支持新一代信息技术、高端装备、新材料、新能源、节能环保及生物医药等领域，允许未盈利企业上市。',
    tags: ['硬科技', '允许未盈利', '注册制', '高研发投入'],
    reqs: [
      '预计市值 ≥ 10 亿元，最近两年净利润均为正且累计 ≥ 5,000 万元；或预计市值 ≥ 15 亿元且最近一年营收 ≥ 2 亿元',
      '最近三年研发投入占营收比例 ≥ 5%，或最近三年研发投入累计 ≥ 6,000 万元',
      '具备明确的核心技术、稳定的研发团队与有效的知识产权体系',
      '符合科创属性评价指引，支持关键核心技术攻关企业'
    ]
  },
  growth: {
    name: '创业板',
    badge: '成长型创新企业的首选',
    desc: '主要服务成长型创新创业企业，支持传统产业与新业态、新模式、新技术深度融合，强调"三创四新"特征。',
    tags: ['成长型', '三创四新', '盈利导向', '注册制'],
    reqs: [
      '最近两年净利润均为正且累计 ≥ 1 亿元；或预计市值 ≥ 50 亿元且最近一年营收 ≥ 3 亿元',
      '最近一年营收 ≥ 1 亿元，且最近三年营收复合增长率 ≥ 20%',
      '业务模式、技术创新具备成长性，募集资金投向主营业务',
      '不存在重大违法违规、同业竞争等实质性障碍'
    ]
  },
  main: {
    name: '主板',
    badge: '成熟大盘蓝筹的舞台',
    desc: '面向业务模式成熟、经营业绩稳定、规模较大的优质企业，突出"大盘蓝筹"特色，是传统行业龙头的主要选择。',
    tags: ['大盘蓝筹', '稳定盈利', '规模导向', '审核严格'],
    reqs: [
      '最近三年净利润均为正且累计 ≥ 2 亿元，最近三年经营活动现金流净额累计 ≥ 2 亿元',
      '或最近三年营收累计 ≥ 15 亿元，且最近一年营收 ≥ 5 亿元',
      '发行后股本总额 ≥ 5,000 万元，公开发行股份比例 ≥ 25%',
      '公司治理结构完善，具备持续经营能力与行业地位'
    ]
  },
  bse: {
    name: '北交所',
    badge: '创新型中小企业的快车道',
    desc: '服务创新型中小企业，上市门槛相对较低、审核周期较短，是新三板挂牌企业的重要上升通道。',
    tags: ['中小企业', '门槛较低', '周期短', '专精特新'],
    reqs: [
      '公开发行的股份 ≥ 100 万股，发行后股东人数 ≥ 200 人，市值 ≥ 2 亿元',
      '最近两年净利润均 ≥ 1,500 万元且加权平均净资产收益率平均 ≥ 8%',
      '或最近一年营收 ≥ 1 亿元且最近两年营收平均增长率 ≥ 30%',
      '主营业务清晰，具备持续创新机制与明确的成长空间'
    ]
  },
  hk: {
    name: '港股主板',
    badge: '国际化融资的桥梁',
    desc: '香港联交所主板对盈利、市值、收入与现金流采用多套测试标准，是内地企业对接国际资本的重要选择。',
    tags: ['国际资本', '多套测试', '红筹/VIE', '再融资便捷'],
    reqs: [
      '盈利测试：最近三年税前利润合计 ≥ 8,000 万港元，且最近一年 ≥ 3,500 万港元',
      '市值/收入测试：市值 ≥ 40 亿港元且最近一年收入 ≥ 5 亿港元',
      '市值/收入/现金流测试：市值 ≥ 20 亿港元，收入 ≥ 5 亿港元，三年现金流合计 ≥ 2 亿港元',
      '公众持股量一般 ≥ 25%，公司市值超过 100 亿港元时可申请豁免'
    ]
  }
};

/* ---------- 上市阶段数据 ---------- */
const STAGES = [
  {
    name: '诊断规划', time: '1–2 个月',
    desc: '全面评估企业上市可行性，确定目标板块与资本路径，识别并制定历史遗留问题的解决方案。',
    deliver: ['上市可行性诊断报告', '板块匹配与估值预判', '规范整改清单与时间表'],
    ai: ['多维数据自动扫描评分', '历史案例对标分析', '整改优先级智能排序']
  },
  {
    name: '股份制改造', time: '2–4 个月',
    desc: '完成有限公司整体变更为股份公司，理顺股权结构、完善三会治理，建立规范的财务与内控制度。',
    deliver: ['股改方案与发起人协议', '审计报告与资产评估报告', '公司章程与治理制度'],
    ai: ['股权结构穿透与代持识别', '关联方关系图谱构建', '治理制度模板自动生成']
  },
  {
    name: '辅导备案', time: '3–6 个月',
    desc: '向属地证监局报送辅导备案，保荐机构开展辅导工作，并完成辅导验收。',
    deliver: ['辅导备案申请材料', '辅导工作进展报告', '辅导验收合格文件'],
    ai: ['申报材料一致性校验', '监管问询要点预判', '辅导进度跟踪提醒']
  },
  {
    name: '申报受理', time: '2–3 个月',
    desc: '制作并报送全套首发申请材料，交易所受理后进入审核流程并披露招股说明书。',
    deliver: ['招股说明书（申报稿）', '法律意见书与律师工作报告', '审计报告与财务明细'],
    ai: ['招股书 12 章节自动起草', '数据勾稽关系穿透核对', '引用来源底稿索引生成']
  },
  {
    name: '审核问询', time: '3–12 个月',
    desc: '回复交易所多轮问询，必要时进行现场检查与意见落实函回复，是整个 IPO 周期中最不确定的阶段。',
    deliver: ['问询回复报告', '补充法律意见书', '更新财务数据版招股书'],
    ai: ['监管视角追问模拟', '同类问题答复范例匹配', '证据链完备性检查']
  },
  {
    name: '注册发行', time: '2–4 个月',
    desc: '取得注册批文后启动路演询价、确定发行价格与配售对象，最终完成挂牌上市。',
    deliver: ['注册批文与发行公告', '路演材料与投资亮点', '发行结果公告与挂牌仪式'],
    ai: ['可比公司估值模型', '发行定价区间测算', '路演 PPT 与 Q&A 手册']
  }
];

/* ---------- 诊断问卷 ---------- */
const QUESTIONS = [
  {
    q: '企业主要处于哪个行业领域？',
    hint: '行业属性直接决定板块定位与科创/创新属性评价',
    options: [
      { label: '硬科技（半导体、高端装备、新材料等）', v: 'hardtech' },
      { label: '软件、互联网或人工智能', v: 'software' },
      { label: '先进制造与工业', v: 'manufacturing' },
      { label: '生物医药与医疗健康', v: 'biotech' },
      { label: '消费、服务或其他传统行业', v: 'consumer' }
    ]
  },
  {
    q: '最近一个完整会计年度的营业收入约为？',
    hint: '以经审计或最近一期财务数据为准',
    options: [
      { label: '5,000 万元以下', v: 1 },
      { label: '5,000 万元 – 2 亿元', v: 2 },
      { label: '2 亿元 – 10 亿元', v: 3 },
      { label: '10 亿元以上', v: 4 }
    ]
  },
  {
    q: '最近两年的盈利情况如何？',
    hint: '净利润的持续性是各板块审核的共同关注点',
    options: [
      { label: '连续亏损', v: 1 },
      { label: '微利或利润波动较大', v: 2 },
      { label: '连续盈利，累计超过 1 亿元', v: 3 },
      { label: '连续盈利，累计超过 5 亿元', v: 4 }
    ]
  },
  {
    q: '最近三年研发投入占营业收入比例约为？',
    hint: '科创属性与创业板创新特征评价的关键指标',
    options: [
      { label: '低于 3%', v: 1 },
      { label: '3% – 5%', v: 2 },
      { label: '5% – 10%', v: 3 },
      { label: '10% 以上', v: 4 }
    ]
  },
  {
    q: '目前的融资与股改进度？',
    hint: '规范的机构股东与股改完成度影响申报准备周期',
    options: [
      { label: '尚无外部融资，有限公司阶段', v: 1 },
      { label: '已完成天使轮或 Pre-A 轮', v: 2 },
      { label: '已完成 A 轮至 B 轮融资', v: 3 },
      { label: 'C 轮以上、Pre-IPO 或已股改', v: 4 }
    ]
  }
];

/* ========== 板块 Tab ========== */
function initPaths() {
  const tabs = document.querySelectorAll('.path-tab');
  const name = document.getElementById('pathName');
  const badge = document.getElementById('pathBadge');
  const desc = document.getElementById('pathDesc');
  const tags = document.getElementById('pathTags');
  const reqs = document.getElementById('pathReqs');

  function render(key) {
    const d = PATHS[key];
    if (!d) return;
    name.textContent = d.name;
    badge.textContent = d.badge;
    desc.textContent = d.desc;
    tags.innerHTML = d.tags.map(t => `<span>${t}</span>`).join('');
    reqs.innerHTML = d.reqs.map((r, i) =>
      `<div class="req-item"><span class="req-num">${String(i + 1).padStart(2, '0')}</span><p>${r}</p></div>`
    ).join('');
    tabs.forEach(t => t.classList.toggle('active', t.dataset.path === key));
    const panel = document.getElementById('pathPanel');
    panel.style.animation = 'none';
    void panel.offsetWidth;
    panel.style.animation = 'fadeIn .35s ease';
  }
  tabs.forEach(t => t.addEventListener('click', () => render(t.dataset.path)));
  render('star');
}

/* ========== 时间线 ========== */
function initTimeline() {
  const wrap = document.getElementById('timeline');
  const detail = document.getElementById('stageDetail');
  const progress = document.getElementById('timelineProgress');

  wrap.querySelectorAll('.stage').forEach(n => n.remove());
  STAGES.forEach((s, i) => {
    const el = document.createElement('div');
    el.className = 'stage' + (i === 0 ? ' active' : '');
    el.dataset.idx = i;
    el.innerHTML = `
      <div class="stage-node">${String(i + 1).padStart(2, '0')}</div>
      <div class="stage-num">STEP ${String(i + 1).padStart(2, '0')}</div>
      <div class="stage-name">${s.name}</div>
      <div class="stage-time">${s.time}</div>`;
    el.addEventListener('click', () => select(i));
    wrap.appendChild(el);
  });

  function select(i) {
    const s = STAGES[i];
    wrap.querySelectorAll('.stage').forEach((n, j) => n.classList.toggle('active', j === i));
    progress.style.width = `${(i / (STAGES.length - 1)) * 88}%`;
    detail.innerHTML = `
      <div class="detail-lead">
        <h3>0${i + 1} · ${s.name}</h3>
        <p>${s.desc}</p>
      </div>
      <div class="detail-block">
        <h4>关键交付物</h4>
        <ul>${s.deliver.map(x => `<li>${x}</li>`).join('')}</ul>
      </div>
      <div class="detail-block ai">
        <h4>✦ AI 介入点</h4>
        <ul>${s.ai.map(x => `<li>${x}</li>`).join('')}</ul>
      </div>`;
    detail.style.animation = 'none';
    void detail.offsetWidth;
    detail.style.animation = 'fadeIn .35s ease';
  }
  select(0);
}

/* ========== 诊断问卷 ========== */
function initQuiz() {
  const body = document.getElementById('quizBody');
  const step = document.getElementById('quizStep');
  const bar = document.getElementById('quizProgress');
  const back = document.getElementById('quizBack');
  const next = document.getElementById('quizNext');
  const result = document.getElementById('resultCard');
  const quizCard = document.querySelector('.quiz-card');
  const answers = new Array(QUESTIONS.length).fill(null);
  let idx = 0;

  function render() {
    const item = QUESTIONS[idx];
    step.textContent = `问题 ${idx + 1} / ${QUESTIONS.length}`;
    bar.style.width = `${((idx + 1) / QUESTIONS.length) * 100}%`;
    body.innerHTML = `
      <div class="quiz-question">${item.q}</div>
      <div class="quiz-hint">${item.hint}</div>
      <div class="quiz-options">
        ${item.options.map((o, i) => `
          <button class="quiz-option ${answers[idx] === i ? 'selected' : ''}" data-i="${i}">
            <span class="opt-dot"></span><span>${o.label}</span>
          </button>`).join('')}
      </div>`;
    body.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        answers[idx] = Number(btn.dataset.i);
        body.querySelectorAll('.quiz-option').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
    back.disabled = idx === 0;
    next.textContent = idx === QUESTIONS.length - 1 ? '生成诊断报告 →' : '下一题 →';
  }

  function calculate() {
    const [ind, rev, profit, rd, fin] = answers.map((a, i) =>
      i === 0 ? QUESTIONS[i].options[a].v : a + 1
    );
    let score = 30;
    score += [0, 5, 12, 19, 24][rev];
    score += [0, 4, 11, 18, 23][profit];
    score += [0, 4, 9, 14, 18][rd];
    score += [0, 4, 8, 12, 15][fin];
    score += ({ hardtech: 7, biotech: 6, software: 5, manufacturing: 5, consumer: 3 })[ind];
    score = Math.min(97, Math.round(score));

    let primary, alternate, reason;
    if ((ind === 'hardtech' || ind === 'biotech') && rd >= 3) {
      primary = '科创板'; alternate = '创业板 / 港股主板';
      reason = '行业属性与研发投入符合科创板定位，建议按科创属性评价标准准备申报材料。';
    } else if (rev >= 3 && profit >= 3) {
      primary = '主板'; alternate = '创业板 / 港股主板';
      reason = '营收与盈利规模达到主板要求，经营稳定性是核心优势，可同步评估港股以拓宽融资渠道。';
    } else if (profit >= 2 && rev >= 2) {
      primary = '创业板'; alternate = '北交所 / 主板';
      reason = '盈利与成长指标较为均衡，符合创业板成长型创新企业定位。';
    } else if (rev <= 2 || profit <= 2) {
      primary = '北交所'; alternate = '创业板（待规模提升后）';
      reason = '当前规模更适合北交所，门槛较低且审核周期较短，可作为登陆资本市场的第一站。';
    } else {
      primary = '创业板'; alternate = '北交所';
      reason = '建议先补齐盈利持续性或研发投入指标，再择机启动申报。';
    }

    const fixes = [];
    if (profit <= 2) fixes.push('提升盈利持续性：规范收入确认政策，准备连续两年的审计数据');
    if (rd <= 2) fixes.push('强化研发投入归集：建立研发费用辅助账，完善知识产权与成果转化证据');
    if (fin <= 2) fixes.push('引入规范机构投资人，尽快完成股份制改造与三会治理搭建');
    if (rev <= 2) fixes.push('扩大营收规模：优先聚焦核心客户与高毛利业务，提升持续经营能力');
    if (ind === 'consumer') fixes.push('提炼创新属性：梳理模式创新与技术应用，强化"三创四新"叙事');
    if (!fixes.length) fixes.push('保持现有规范度，重点准备问询预演与底稿证据链');
    if (fin >= 4) fixes.push('完成股改后建议进行上市前辅导备案，锁定申报时间窗口');

    result.style.setProperty('--s', score);
    result.innerHTML = `
      <div class="result-top">
        <div class="result-score"><span>${score}</span></div>
        <div><h3>你的上市综合评分：${score} 分</h3><p>${score >= 80 ? '基础良好，具备较强上市可行性' : score >= 65 ? '具备潜力，建议针对短板重点改进' : '仍需夯实基础，建议按优先级逐步规范'}</p></div>
      </div>
      <div class="result-grid">
        <div class="result-box"><h4>推荐板块</h4><p>${primary}</p><p style="margin-top:8px;color:var(--muted-2);font-size:11.5px">备选：${alternate}</p></div>
        <div class="result-box"><h4>判断依据</h4><p>${reason}</p></div>
        <div class="result-box"><h4>优先改进项</h4><ul>${fixes.slice(0, 4).map(f => `<li>${f}</li>`).join('')}</ul></div>
      </div>
      <div class="result-actions">
        <a href="#pricing" class="btn btn-primary btn-sm">获取完整诊断方案 →</a>
        <button class="btn btn-ghost btn-sm" id="quizRestart">重新测评</button>
      </div>`;
    document.getElementById('quizRestart').addEventListener('click', () => {
      answers.fill(null); idx = 0; result.hidden = true; quizCard.hidden = false; render();
      result.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    quizCard.hidden = true;
    result.hidden = false;
    result.classList.add('visible');
    result.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  next.addEventListener('click', () => {
    if (answers[idx] === null) {
      body.querySelector('.quiz-question').style.color = '#FBBF24';
      setTimeout(() => body.querySelector('.quiz-question').style.color = '', 600);
      return;
    }
    if (idx === QUESTIONS.length - 1) calculate();
    else { idx++; render(); }
  });
  back.addEventListener('click', () => { if (idx > 0) { idx--; render(); } });

  render();
}

/* ========== 滚动显现 & 数字动画 ========== */
function initReveal() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

function initCounters() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const dur = 1400;
      const t0 = performance.now();
      function tick(t) {
        const p = Math.min(1, (t - t0) / dur);
        const ease = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * ease) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => io.observe(el));
}

/* ========== 移动端导航 ========== */
function initNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

/* ========== FAQ 手风琴（单次展开） ========== */
function initFaq() {
  document.querySelectorAll('.faq-list details').forEach(d => {
    d.addEventListener('toggle', () => {
      if (d.open) document.querySelectorAll('.faq-list details').forEach(x => { if (x !== d) x.open = false; });
    });
  });
}

/* ========== 启动 ========== */
document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.textContent = '@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}';
  document.head.appendChild(style);

  initPaths();
  initTimeline();
  initQuiz();
  initReveal();
  initCounters();
  initNav();
  initFaq();
});
