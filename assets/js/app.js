/* ==========================================================================
   IGS EQUITIES — Live Data Engine
   Consumes same-origin live JSON feeds from:
     - https://ingyu-song.github.io/stock-analysis/data/*.json
     - https://ingyu-song.github.io/igs-research/reports.json
   ========================================================================== */
const STOCK_BASE = 'https://ingyu-song.github.io/stock-analysis';
const RESEARCH_FEED = 'https://ingyu-song.github.io/igs-research/reports.json';

const I18N = {
  ko: {
    'parent.back': '← IGS Partners',
    'hero.kicker': 'IGS PARTNERS · PUBLIC EQUITIES DIVISION',
    'hero.title': '퍼블릭 에쿼티 & 펀더멘털 데스크',
    'hero.desc': 'IGS Partners 산하 상장주식 리퀴드 데스크의 대외 대시보드입니다. 실제 상장주식 운용 규모(AUM) 및 벤치마크 대비 성과, 핵심 단일 종목 커버리지, 실적 캐탈리스트, 리서치 메모와 AI 모의펀드를 실시간으로 연동해 보여줍니다.',
    'hero.ctaFund': 'IGS Partners 플랫폼 →',
    'hero.ctaRes': 'IGS Research 아카이브 ↗',
    'kpi.fundAum': '실제 상장주식 AUM',
    'kpi.coverage': '커버리지 종목',
    'kpi.claudeLbl': 'AI 모의펀드 NAV',
    'book.title': '상장주식 운용 현황 (실시간 집계)',
    'book.aum': '운용 규모 (AUM)',
    'book.ret': '누적 수익률',
    'book.daily': '전일 대비',
    'book.cash': '현금 비중',
    'bench.title': '벤치마크 비교 (KRW 환산)',
    'tab.coverage': '커버리지 & 펄스',
    'tab.memos': '리서치 메모',
    'tab.claude': 'AI 모의펀드 (Claude)',
    'cov.label': 'Live Single-Name Universe · Synced Daily',
    'cov.title': '커버리지 유니버스 & 캐탈리스트',
    'cov.tableTitle': '단일 종목 커버리지',
    'sort.chg': '등락률순',
    'sort.earn': '실적발표순',
    'sort.ticker': '티커순',
    'col.company': '종목명',
    'col.ticker': '티커',
    'col.theme': '테마',
    'col.price': '현재가',
    'col.daily': '전일대비',
    'col.earnings': '다음 실적발표',
    'col.shares': '수량',
    'col.avg': '평단',
    'col.pnlPct': '수익률',
    'col.valKrw': '평가액 (KRW)',
    'col.weight': '비중',
    'cat.title': '다가오는 실적 캐탈리스트',
    'pulse.title': '테마 · 섹터 펄스',
    'pulse.sub': '테마별 평균 전일대비',
    'news.title': '커버리지 최신 뉴스',
    'news.global': '글로벌 매체',
    'news.kr': '국내 뉴스',
    'memo.label': 'Single-Name & Cross-Asset Coverage',
    'memo.title': '발간 종목 · 섹터 리서치 메모',
    'memo.desc': 'IGS Equities의 단독 종목 메모와 IGS Research에 발간된 심층 리포트·밸류에이션 모델을 통합 제공합니다.',
    'memo.openAll': 'IGS Research 전체 보기 ↗',
    'claude.label': 'Autonomous Monthly Fundamental Model Portfolio',
    'claude.title': 'IGS AI 모의투자 펀드 (Claude)',
    'claude.desc': '매월 1회 펀더멘털 기준으로 종목을 점검하고 리밸런싱하는 자율 운용 모의 포트폴리오입니다.',
    'claude.nav': '현재 NAV (KRW)',
    'claude.pnl': '누적 손익 (순투입 대비)',
    'claude.cash': '현금 비중',
    'claude.count': '보유 종목 수',
    'claude.navChart': '자산 추이 (NAV Curve)',
    'claude.allocChart': '자산 배분',
    'claude.holdings': '보유 내역',
    'claude.dailyMark': '일일 종가 기준 시가평가',
    'claude.logTitle': '월간 투자심의(IC) 의사결정 로그',
    'claude.logSub': '매월 1회 자동 실행',
    'all': '전체',
    'unclassified': '기타',
    'loading': '실시간 데이터를 불러오는 중입니다…',
    'noNews': '표시할 최신 뉴스가 없습니다.',
    'readReport': '리포트 읽기 ↗',
    'cashLabel': '현금 (Cash)',
    'buy': '매수',
    'sell': '매도',
    'footer.note': '가상 모델 PE 펀드의 상장주식 슬리브(~10%) · 정보 제공 목적이며 투자 권유가 아닙니다',
    'disclosure.title': '중요 고지사항 (IMPORTANT DISCLOSURE)',
    'disclosure.body': 'IGS Partners, IGS Research 및 IGS Equities는 교육, 투자 분석 연습 및 개인 포트폴리오 시연 목적으로 구축된 가상의 사모펀드(PE) 모델 펀드 및 리서치 플랫폼입니다. IGS Partners는 어떠한 관할권에서도 등록·인가된 법인, 자산운용사 또는 투자자문업자가 아니며, 외부 자금을 운용하거나 투자자를 모집하지 않습니다. 본 웹사이트에 수록된 커버리지, AI 모의펀드 수치 및 리서치는 정보 제공 및 시뮬레이션 목적이며, 어떠한 내용도 투자 권유, 자문 또는 금융상품 매매의 청약을 구성하지 않습니다.'
  },
  en: {
    'parent.back': '← IGS Partners',
    'hero.kicker': 'IGS PARTNERS · PUBLIC EQUITIES DIVISION',
    'hero.title': 'Public Equities & Fundamental Desk',
    'hero.desc': 'Front-facing equities dashboard of IGS Partners. Live-synced with our actual public equities AUM, benchmark performance, single-name coverage across semiconductors, cybersecurity & global platforms, earnings catalysts, research memos, and the AI paper fund.',
    'hero.ctaFund': 'Open IGS Partners →',
    'hero.ctaRes': 'IGS Research Archive ↗',
    'kpi.fundAum': 'Live Equities AUM',
    'kpi.coverage': 'Active Coverage',
    'kpi.claudeLbl': 'AI Paper Fund NAV',
    'book.title': 'Live Equities Book (Aggregate)',
    'book.aum': 'Total AUM',
    'book.ret': 'Cumulative Return',
    'book.daily': '1D Move',
    'book.cash': 'Cash Weight',
    'bench.title': 'Benchmark Comparison (KRW)',
    'tab.coverage': 'Coverage & Pulse',
    'tab.memos': 'Research Memos',
    'tab.claude': 'AI Paper Fund (Claude)',
    'cov.label': 'Live Single-Name Universe · Synced Daily',
    'cov.title': 'Coverage Universe & Catalysts',
    'cov.tableTitle': 'Single-Name Coverage',
    'sort.chg': '1D Change',
    'sort.earn': 'Next Earnings',
    'sort.ticker': 'Ticker',
    'col.company': 'Company',
    'col.ticker': 'Ticker',
    'col.theme': 'Theme',
    'col.price': 'Last Price',
    'col.daily': '1D Change',
    'col.earnings': 'Next Earnings',
    'col.shares': 'Shares',
    'col.avg': 'Avg Cost',
    'col.pnlPct': 'Return',
    'col.valKrw': 'Value (KRW)',
    'col.weight': 'Weight',
    'cat.title': 'Upcoming Earnings Catalysts',
    'pulse.title': 'Theme & Sector Pulse',
    'pulse.sub': '1D Average Move by Theme',
    'news.title': 'Latest Coverage News',
    'news.global': 'Global Press',
    'news.kr': 'Korea Press',
    'memo.label': 'Single-Name & Cross-Asset Coverage',
    'memo.title': 'Published Equity & Sector Memos',
    'memo.desc': 'Standalone equity-credit notes from IGS Equities alongside long-form primers and valuation packages published on IGS Research.',
    'memo.openAll': 'View All on IGS Research ↗',
    'claude.label': 'Autonomous Monthly Fundamental Model Portfolio',
    'claude.title': 'IGS AI Paper Fund (Claude)',
    'claude.desc': 'Monthly autonomous fundamental paper portfolio tracking live mark-to-market NAV, holdings attribution, and IC trade rationales.',
    'claude.nav': 'Current NAV (KRW)',
    'claude.pnl': 'Cumulative P&L (vs Net Invested)',
    'claude.cash': 'Cash Weight',
    'claude.count': 'Active Positions',
    'claude.navChart': 'NAV Trajectory',
    'claude.allocChart': 'Asset Allocation',
    'claude.holdings': 'Current Holdings',
    'claude.dailyMark': 'Daily closing mark-to-market',
    'claude.logTitle': 'Monthly IC Decision Log',
    'claude.logSub': 'Automated Monthly Review',
    'all': 'All',
    'unclassified': 'Other',
    'loading': 'Loading live desk feeds…',
    'noNews': 'No recent coverage articles available.',
    'readReport': 'Read Memo ↗',
    'cashLabel': 'Cash (KRW)',
    'buy': 'BUY',
    'sell': 'SELL',
    'footer.note': 'Liquid equities sleeve (~10%) of a hypothetical model PE platform · Informational only, not investment advice',
    'disclosure.title': 'IMPORTANT DISCLOSURE',
    'disclosure.body': 'IGS Partners, IGS Research, and IGS Equities represent a hypothetical private equity model fund and personal investment research platform created solely for educational, analytical, and portfolio demonstration purposes. IGS Partners is not a registered legal entity, licensed fund management company, or regulated investment adviser in any jurisdiction, does not manage third-party capital, and does not solicit or accept investments. All coverage, AI paper fund data, and research on this website are illustrative simulations and do not constitute investment advice or an offer to buy or sell any security.'
  },
  zh: {
    'parent.back': '← IGS Partners',
    'hero.kicker': 'IGS PARTNERS · 二级市场股票研究部',
    'hero.title': '二级市场股票与基本面研究台',
    'hero.desc': 'IGS Partners 旗下二级市场股票业务对外仪表盘，实时同步真实二级股票组合规模（AUM）与基准表现、核心个股覆盖、财报催化日历、深度备忘录及 Claude AI 模拟组合。',
    'hero.ctaFund': '进入 IGS Partners →',
    'hero.ctaRes': 'IGS Research 档案库 ↗',
    'kpi.fundAum': '实盘股票 AUM',
    'kpi.coverage': '覆盖标的数',
    'kpi.claudeLbl': 'AI 模拟基金净值',
    'book.title': '二级股票实盘概览 (实时汇总)',
    'book.aum': '管理规模 (AUM)',
    'book.ret': '累计收益率',
    'book.daily': '日涨跌幅',
    'book.cash': '现金占比',
    'bench.title': '基准指数对比 (韩元计价)',
    'tab.coverage': '覆盖与脉冲',
    'tab.memos': '研究备忘录',
    'tab.claude': 'AI 模拟基金 (Claude)',
    'cov.label': 'Live Single-Name Universe · 每日自动同步',
    'cov.title': '覆盖股票池与财报催化',
    'cov.tableTitle': '个股覆盖清单',
    'sort.chg': '按涨跌幅',
    'sort.earn': '按财报日期',
    'sort.ticker': '按代码',
    'col.company': '公司名称',
    'col.ticker': '代码',
    'col.theme': '主题赛道',
    'col.price': '最新价',
    'col.daily': '日涨跌幅',
    'col.earnings': '下期财报',
    'col.shares': '股数',
    'col.avg': '均价',
    'col.pnlPct': '收益率',
    'col.valKrw': '市值 (KRW)',
    'col.weight': '权重',
    'cat.title': '近期财报催化日历',
    'pulse.title': '主题板块脉冲',
    'pulse.sub': '各赛道平均日涨跌幅',
    'news.title': '覆盖标的最新资讯',
    'news.global': '全球媒体',
    'news.kr': '韩国资讯',
    'memo.label': 'Single-Name & Cross-Asset Coverage',
    'memo.title': '已发布股票与行业备忘录',
    'memo.desc': '整合 IGS Equities 独立信用/股票研究备忘录，以及 IGS Research 发布的深度行业框架与估值模型。',
    'memo.openAll': '前往 IGS Research 查看全部 ↗',
    'claude.label': 'Autonomous Monthly Fundamental Model Portfolio',
    'claude.title': 'IGS AI 模拟投资基金 (Claude)',
    'claude.desc': '按月自动执行基本面复盘与调仓的 AI 模拟组合，展示每日收盘市值净值、持仓归因与月度投委会决策记录。',
    'claude.nav': '当前净值 (KRW)',
    'claude.pnl': '累计盈亏 (较净投入)',
    'claude.cash': '现金占比',
    'claude.count': '持仓标的数',
    'claude.navChart': '净值走势 (NAV Curve)',
    'claude.allocChart': '资产配置',
    'claude.holdings': '当前持仓明细',
    'claude.dailyMark': '每日收盘按市价估值',
    'claude.logTitle': '月度投委会 (IC) 决策日志',
    'claude.logSub': '每月自动复盘执行',
    'all': '全部',
    'unclassified': '其他',
    'loading': '正在同步实时行情数据…',
    'noNews': '暂无最新覆盖新闻。',
    'readReport': '阅读全文 ↗',
    'cashLabel': '现金 (KRW)',
    'buy': '买入',
    'sell': '卖出',
    'footer.note': '虚拟模型私募股权基金旗下二级股票配置 (~10%) · 仅供参考，不构成任何投资建议',
    'disclosure.title': '重要声明 (IMPORTANT DISCLOSURE)',
    'disclosure.body': 'IGS Partners、IGS Research 及 IGS Equities 系仅为教学研究、投资分析实践及个人作品展示目的而设立的虚拟私募股权（PE）模型基金与投研平台。IGS Partners 并非任何司法管辖区内注册或持牌的法律实体、基金管理人或投资顾问机构，不管理任何第三方资金，亦不面向公众或机构募集资金。本网站展示的覆盖数据、AI 模拟基金与研究内容均仅作信息参考与模拟演示之用，不构成任何投资建议或买卖招揽。'
  }
};

const STANDALONE_MEMOS = [
  {
    type: 'Credit / Equity Note',
    opinion: 'WATCH',
    date: '2026.10.27',
    sector: 'AI Infrastructure',
    title: 'CoreWeave Credit Shock — Neocloud Leverage & GPU Depreciation',
    subtitle: 'Debt covenants, GPU useful-life mismatch & hyperscaler spillover',
    summary: 'Standalone credit-equity analysis examining CoreWeave capital structure stress, collateralized GPU debt mechanics, and second-order impacts across AI infrastructure equities.',
    url: './report/coreweave-credit-shock-2026-10-27.html'
  },
  {
    type: '3rd Place · Stock Pitch',
    opinion: 'SELL · -16.3%',
    date: '2026.11.14',
    sector: 'Semiconductors',
    title: 'Nitto Boseki (TYO: 3110) — Looking Past The AI Hype',
    subtitle: 'SemiAnalysis × Nanyang Capital 2026 (2nd Runner Up, S$1,000)',
    summary: '42-page finals deck, written report, and post-2Q27 Excel model targeting ¥2,009 (-16.3% downside, 35.2% annualised IRR) via SOTP relative valuation and 10,000-run Monte Carlo DCF.',
    url: 'https://ingyu-song.github.io/igs-research/#semianalysis-stock-pitch-2026'
  }
];

let LANG = 'ko';
try {
  const saved = localStorage.getItem('igs-lang');
  if (saved && I18N[saved]) LANG = saved;
} catch {}

let THEME = 'light';
try {
  const savedTheme = localStorage.getItem('igs-equities-theme');
  if (savedTheme === 'dark' || savedTheme === 'light') THEME = savedTheme;
} catch {}

const state = {
  summary: null,
  benchmarks: null,
  coverage: null,
  themes: {},
  tickerToTheme: {},
  newsGlobal: null,
  newsKr: null,
  claude: null,
  reports: [],
  activeTheme: 'ALL',
  sortBy: 'chg',
  query: '',
  newsRegion: 'global',
  charts: { value: null, alloc: null }
};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const t = k => (I18N[LANG] && I18N[LANG][k]) || I18N.en[k] || k;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const stripHtml = s => {
  if (!s) return '';
  const doc = new DOMParser().parseFromString(String(s), 'text/html');
  return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
};

function fmtPrice(cur, val) {
  if (val == null || isNaN(val)) return '–';
  if (cur === 'KRW') return `₩${Math.round(val).toLocaleString('en-US')}`;
  if (cur === 'EUR') return `€${Number(val).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  if (cur === 'SGD') return `S$${Number(val).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  if (cur === 'JPY') return `¥${Math.round(val).toLocaleString('en-US')}`;
  return `$${Number(val).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function fmtKRW(val) {
  if (val == null || isNaN(val)) return '–';
  return `₩${Math.round(val).toLocaleString('en-US')}`;
}

function fmtCompactKRW(val) {
  if (val == null || isNaN(val)) return '–';
  if (LANG === 'ko') {
    if (Math.abs(val) >= 100_000_000) return `${(val / 100_000_000).toFixed(2)}억`;
    return `${Math.round(val / 10_000).toLocaleString('en-US')}만원`;
  }
  const m = val / 1_000_000;
  return `₩${m.toFixed(1)}M`;
}

function renderBookAndBenchmarks() {
  const s = state.summary;
  if (s && s.totalAUM != null) {
    $('#kpiFundAum').textContent = fmtCompactKRW(s.totalAUM);
    $('#bookAum').textContent = fmtCompactKRW(s.totalAUM);
    $('#bookPosBadge').textContent = `${s.positionsCount || 0} positions`;
    $('#bookUpdatedAt').textContent = `Updated ${s.updatedAt || '–'}`;

    const retEl = $('#bookRet');
    retEl.textContent = `${s.pnlPct >= 0 ? '+' : ''}${Number(s.pnlPct).toFixed(2)}%`;
    retEl.className = s.pnlPct > 0 ? 'num-gain' : s.pnlPct < 0 ? 'num-loss' : '';

    const dayEl = $('#bookDaily');
    dayEl.textContent = `${s.dailyPct >= 0 ? '+' : ''}${Number(s.dailyPct).toFixed(2)}%`;
    dayEl.className = s.dailyPct > 0 ? 'num-gain' : s.dailyPct < 0 ? 'num-loss' : '';

    $('#bookCash').textContent = `${Number(s.cashPct).toFixed(1)}%`;
  } else {
    $('#kpiFundAum').textContent = 'Syncing…';
    $('#bookAum').textContent = 'Syncing…';
  }

  const b = state.benchmarks;
  if (b && Array.isArray(b.items)) {
    $('#benchSince').textContent = `Since ${b.startDate || '–'}`;
    $('#benchGrid').innerHTML = b.items.map(it => {
      const krwPct = Number(it.returnPctKRW);
      const locPct = Number(it.returnPct);
      const cls = krwPct > 0 ? 'num-gain' : krwPct < 0 ? 'num-loss' : '';
      return `<div class="bench-tile">
        <span class="bench-tile__name">${esc(it.name)}</span>
        <span class="bench-tile__val ${cls}">${krwPct >= 0 ? '+' : ''}${krwPct.toFixed(1)}%</span>
        <span class="bench-tile__sub">Local ${locPct >= 0 ? '+' : ''}${locPct.toFixed(1)}%</span>
      </div>`;
    }).join('');
  }
}

function applyTheme() {
  document.documentElement.dataset.theme = THEME;
  $('#themeToggle').textContent = THEME === 'dark' ? '☀ Light' : '☾ Dark';
  try { localStorage.setItem('igs-equities-theme', THEME); } catch {}
  if (state.claude) renderClaudeCharts(state.claude);
}

function applyLang() {
  document.documentElement.lang = LANG;
  try { localStorage.setItem('igs-lang', LANG); } catch {}
  $$('[data-i18n]').forEach(el => {
    const val = t(el.dataset.i18n);
    if (val) el.textContent = val;
  });
  $$('.lang-btn').forEach(btn => {
    const on = btn.dataset.lang === LANG;
    btn.classList.toggle('lang-btn--active', on);
    btn.setAttribute('aria-pressed', String(on));
  });
  renderAll();
}

async function fetchJson(url) {
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

function buildThemeIndex(themesObj) {
  state.themes = (themesObj && themesObj.themes) || {};
  state.tickerToTheme = {};
  Object.entries(state.themes).forEach(([themeName, tickers]) => {
    (tickers || []).forEach(tk => { state.tickerToTheme[tk] = themeName; });
  });
}

function renderCoverage() {
  if (!state.coverage || !Array.isArray(state.coverage.names)) return;
  const rows = state.coverage.names.map(n => {
    const chg = n.prevClose ? ((n.price - n.prevClose) / n.prevClose) * 100 : 0;
    const theme = state.tickerToTheme[n.ticker] || t('unclassified');
    return { ...n, chg, theme };
  });

  $('#kpiCoverage').textContent = String(rows.length);
  $('#covUpdatedAt').textContent = `Updated ${state.coverage.updatedAt || '–'}`;
  $('#syncStamp').textContent = `Live Desk Sync · ${state.coverage.updatedAt || '–'}`;

  // Theme chips
  const themeNames = ['ALL', ...new Set(rows.map(r => r.theme))];
  $('#themeFilters').innerHTML = themeNames.map(th => {
    const lbl = th === 'ALL' ? `${t('all')} (${rows.length})` : th;
    return `<button type="button" class="chip ${state.activeTheme === th ? 'chip--active' : ''}" data-theme="${esc(th)}">${esc(lbl)}</button>`;
  }).join('');
  $$('#themeFilters .chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeTheme = btn.dataset.theme;
      renderCoverage();
    });
  });

  // Filter + sort
  const q = state.query.trim().toLowerCase();
  const filtered = rows
    .filter(r => state.activeTheme === 'ALL' || r.theme === state.activeTheme)
    .filter(r => !q || r.ticker.toLowerCase().includes(q) || (r.name || '').toLowerCase().includes(q) || (r.newsAliases || []).some(a => a.toLowerCase().includes(q)))
    .sort((a, b) => {
      if (state.sortBy === 'earn') return (a.nextEarnings || '9999').localeCompare(b.nextEarnings || '9999');
      if (state.sortBy === 'ticker') return a.ticker.localeCompare(b.ticker);
      return b.chg - a.chg;
    });

  $('#covCount').textContent = `${filtered.length} / ${rows.length}`;
  $('#covBody').innerHTML = filtered.length
    ? filtered.map(r => {
        const cls = r.chg > 0 ? 'num-gain' : r.chg < 0 ? 'num-loss' : '';
        const sign = r.chg > 0 ? '+' : '';
        const alias = (r.newsAliases && r.newsAliases[0] && r.newsAliases[0] !== r.ticker) ? r.newsAliases[0] : '';
        const nameHtml = LANG === 'ko'
          ? `<strong>${esc(r.name)}</strong>${alias ? ` <span class="ticker-code">(${esc(alias)})</span>` : ''}`
          : `<strong>${esc(alias || r.name)}</strong>${alias && alias !== r.name ? ` <span class="ticker-code">(${esc(r.name)})</span>` : ''}`;
        return `<tr>
          <td>${nameHtml}</td>
          <td><span class="ticker-code">${esc(r.ticker)}</span></td>
          <td><span class="theme-tag">${esc(r.theme)}</span></td>
          <td class="num">${esc(fmtPrice(r.currency, r.price))}</td>
          <td class="num ${cls}">${sign}${r.chg.toFixed(2)}%</td>
          <td class="num ticker-code">${esc(r.nextEarnings || '–')}</td>
        </tr>`;
      }).join('')
    : `<tr><td colspan="6" class="empty-row">No matching tickers.</td></tr>`;

  // Catalysts
  const today = new Date();
  const cats = rows
    .filter(r => r.nextEarnings)
    .map(r => ({ ...r, days: Math.ceil((new Date(r.nextEarnings) - today) / 86400000) }))
    .filter(r => r.days >= -2)
    .sort((a, b) => a.days - b.days)
    .slice(0, 7);
  $('#catCount').textContent = `${cats.length} events`;
  $('#catalystList').innerHTML = cats.length
    ? cats.map(c => {
        const alias = (c.newsAliases && c.newsAliases[0]) || c.name;
        const lbl = LANG === 'ko' ? c.name : alias;
        const dTxt = c.days >= 0 ? `D-${c.days}` : `D+${Math.abs(c.days)}`;
        return `<div class="cat-row">
          <div class="cat-row__left">
            <span class="d-badge">${dTxt}</span>
            <strong>${esc(lbl)}</strong>
            <span class="ticker-code">${esc(c.ticker)}</span>
          </div>
          <span class="ticker-code">${esc(c.nextEarnings)}</span>
        </div>`;
      }).join('')
    : `<p class="empty-row">No upcoming earnings dates.</p>`;

  // Theme Pulse
  const grouped = new Map();
  rows.forEach(r => {
    if (!grouped.has(r.theme)) grouped.set(r.theme, []);
    grouped.get(r.theme).push(r.chg);
  });
  const pulses = [...grouped.entries()].map(([theme, arr]) => ({
    theme,
    count: arr.length,
    avg: arr.reduce((a, b) => a + b, 0) / arr.length
  })).sort((a, b) => b.avg - a.avg);

  $('#pulseGrid').innerHTML = pulses.map(p => {
    const cls = p.avg > 0 ? 'num-gain' : p.avg < 0 ? 'num-loss' : '';
    const sign = p.avg > 0 ? '+' : '';
    return `<button type="button" class="pulse-tile" data-jump-theme="${esc(p.theme)}">
      <span class="pulse-tile__name">${esc(p.theme)} (${p.count})</span>
      <span class="pulse-tile__val ${cls}">${sign}${p.avg.toFixed(2)}%</span>
    </button>`;
  }).join('');
  $$('[data-jump-theme]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeTheme = btn.dataset.jumpTheme;
      renderCoverage();
    });
  });
}

function renderNews() {
  const feed = state.newsRegion === 'global' ? state.newsGlobal : state.newsKr;
  if (!feed || !Array.isArray(feed.coverage)) {
    $('#newsFeed').innerHTML = `<p class="empty-row">${esc(t('noNews'))}</p>`;
    return;
  }
  $('#newsUpdatedAt').textContent = `${feed.source || ''} · ${feed.updatedAt || ''}`;
  const flat = [];
  feed.coverage.forEach(group => {
    (group.items || []).slice(0, 3).forEach(item => {
      flat.push({
        ticker: group.ticker,
        name: group.name,
        title: stripHtml(item.title),
        summary: stripHtml(item.summary).slice(0, 190),
        link: item.link,
        date: item.publishedAt || '',
        outlet: item.outlet || ''
      });
    });
  });
  flat.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const top = flat.slice(0, 14);
  $('#newsFeed').innerHTML = top.length
    ? top.map(n => `
      <a class="news-item" href="${esc(n.link)}" target="_blank" rel="noopener">
        <div class="news-item__meta">
          <span class="news-item__ticker">${esc(n.ticker)}</span>
          <span>${esc(n.name)}</span>
          ${n.outlet ? `<span>· ${esc(n.outlet)}</span>` : ''}
          <span style="margin-left:auto" class="ticker-code">${esc(n.date)}</span>
        </div>
        <div class="news-item__title">${esc(n.title)}</div>
        ${n.summary ? `<div class="news-item__sum">${esc(n.summary)}${n.summary.length >= 190 ? '…' : ''}</div>` : ''}
      </a>`).join('')
    : `<p class="empty-row">${esc(t('noNews'))}</p>`;
}

function renderMemos() {
  const combined = [...STANDALONE_MEMOS, ...(state.reports || [])];
  $('#memoGrid').innerHTML = combined.map(r => `
    <a class="memo-card" href="${esc(r.url)}" target="_blank" rel="noopener">
      <div class="memo-card__top">
        <span class="memo-card__type">${esc(r.type || 'Research Memo')}</span>
        ${r.opinion ? `<span class="memo-card__op">${esc(r.opinion)}</span>` : ''}
      </div>
      <h3 class="memo-card__title">${esc(r.title)}</h3>
      ${r.subtitle ? `<p class="memo-card__sub">${esc(r.subtitle)}</p>` : ''}
      ${r.summary ? `<p class="memo-card__sum">${esc(r.summary)}</p>` : ''}
      <div class="memo-card__foot">
        <span class="ticker-code">${esc([r.date, r.sector].filter(Boolean).join(' · '))}</span>
        <span class="memo-card__cta">${esc(t('readReport'))}</span>
      </div>
    </a>`).join('');
}

function renderClaude() {
  const p = state.claude;
  if (!p) return;

  const equityVal = (p.holdings || []).reduce((s, h) => s + (h.marketValueKRW || 0), 0);
  const totalVal = (p.cash || 0) + equityVal;
  const invested = (p.startingAUM || 0) + (p.cashFlows || []).reduce((s, f) => s + (Number(f.amountKRW) || 0), 0);
  const pnl = totalVal - invested;
  const retPct = invested > 0 ? (pnl / invested) * 100 : 0;
  const cashPct = totalVal > 0 ? ((p.cash || 0) / totalVal) * 100 : 0;

  $('#kpiClaudeNav').textContent = fmtCompactKRW(totalVal);
  $('#clNav').textContent = fmtKRW(totalVal);
  const sign = pnl > 0 ? '+' : pnl < 0 ? '-' : '';
  const pnlEl = $('#clPnl');
  pnlEl.textContent = `${sign}₩${Math.abs(Math.round(pnl)).toLocaleString('en-US')} (${retPct >= 0 ? '+' : ''}${retPct.toFixed(1)}%)`;
  pnlEl.className = `kpi-tile__val ${pnl > 0 ? 'num-gain' : pnl < 0 ? 'num-loss' : ''}`;
  $('#clCash').textContent = `${cashPct.toFixed(1)}%`;
  $('#clCount').textContent = String((p.holdings || []).length);

  const lastDate = (p.holdings && p.holdings[0] && p.holdings[0].lastPriceDate) ||
    (p.valueHistory && p.valueHistory.length && p.valueHistory[p.valueHistory.length - 1].date) || '–';
  $('#claudeAsOf').textContent = `As of ${lastDate}`;
  $('#clStartInfo').textContent = `Start ${p.startDate} · Net Invested ${fmtCompactKRW(invested)}`;

  // Holdings table
  $('#clHoldingsBody').innerHTML = (p.holdings || []).map(h => {
    const pct = h.avgCost ? ((h.lastPrice / h.avgCost) - 1) * 100 : 0;
    const wt = totalVal > 0 ? (h.marketValueKRW / totalVal) * 100 : 0;
    const cls = pct > 0 ? 'num-gain' : pct < 0 ? 'num-loss' : '';
    return `<tr>
      <td><span class="ticker-code">${esc(h.ticker)}</span></td>
      <td><strong>${esc(h.name)}</strong></td>
      <td class="num">${h.shares}</td>
      <td class="num">${esc(fmtPrice(h.currency, h.avgCost))}</td>
      <td class="num">${esc(fmtPrice(h.currency, h.lastPrice))}</td>
      <td class="num ${cls}">${pct >= 0 ? '+' : ''}${pct.toFixed(1)}%</td>
      <td class="num"><strong>${esc(fmtKRW(h.marketValueKRW))}</strong></td>
      <td class="num">${wt.toFixed(1)}%</td>
    </tr>`;
  }).join('') + `
    <tr style="opacity:.78">
      <td><span class="ticker-code">CASH</span></td>
      <td>${esc(t('cashLabel'))}</td>
      <td class="num">–</td><td class="num">–</td><td class="num">–</td><td class="num">–</td>
      <td class="num">${esc(fmtKRW(p.cash))}</td>
      <td class="num">${cashPct.toFixed(1)}%</td>
    </tr>`;

  renderClaudeCharts(p);

  // IC Decision Log (excluding dryRun entries)
  const realDecisions = (p.decisions || []).filter(d => !d.dryRun).reverse();
  $('#clLog').innerHTML = realDecisions.map(d => {
    const tradesHtml = (d.trades || []).map(tr => {
      const isBuy = tr.action === 'buy';
      const filled = tr.status === 'filled';
      const tpHtml = filled && tr.targetPrice != null
        ? `<span class="pill-meta" style="margin-left:auto">1M TP ${Number(tr.targetPrice).toLocaleString('en-US', { maximumFractionDigits: 2 })} (${tr.expectedUpsidePct >= 0 ? '+' : ''}${Number(tr.expectedUpsidePct).toFixed(1)}%)</span>`
        : '';
      return `<div class="ic-trade">
        <div class="ic-trade__head">
          <span class="act-pill ${isBuy ? 'act-pill--buy' : 'act-pill--sell'}">${esc(isBuy ? t('buy') : t('sell'))}</span>
          <span>${esc(tr.ticker)} · ${esc(tr.name)}</span>
          ${filled ? `<span class="ticker-code">${tr.shares} @ ${Number(tr.price).toLocaleString('en-US', { maximumFractionDigits: 2 })}</span>` : `<span class="ticker-code">(${esc(tr.status)})</span>`}
          ${tpHtml}
        </div>
        <div class="ic-trade__why">${esc(tr.rationale)}</div>
      </div>`;
    }).join('');
    return `<article class="ic-entry">
      <div class="ic-entry__head">
        <span class="d-badge">${esc(d.date)}</span>
        <span class="ticker-code">NAV ${esc(fmtKRW(d.portfolioValueBefore))} → ${esc(fmtKRW(d.portfolioValueAfter))}</span>
        ${d.type === 'withdrawal' ? '<span class="pill-meta">Cash Flow</span>' : ''}
      </div>
      <p class="ic-entry__view">${esc(d.marketView)}</p>
      ${tradesHtml}
    </article>`;
  }).join('');
}

function renderClaudeCharts(p) {
  if (typeof Chart === 'undefined') return;
  const dark = THEME === 'dark';
  const textCol = dark ? '#9CA3AF' : '#666666';
  const gridCol = dark ? 'rgba(255,255,255,0.08)' : 'rgba(10,10,10,0.08)';
  const lineCol = dark ? '#E0577E' : '#6E0D25';
  const surface = dark ? '#151519' : '#FFFFFF';

  // NAV Line Chart
  const vCtx = $('#claudeValueChart');
  if (vCtx && Array.isArray(p.valueHistory) && p.valueHistory.length) {
    if (state.charts.value) state.charts.value.destroy();
    state.charts.value = new Chart(vCtx, {
      type: 'line',
      data: {
        labels: p.valueHistory.map(v => v.date),
        datasets: [{
          data: p.valueHistory.map(v => v.totalValue),
          borderColor: lineCol,
          backgroundColor: dark ? 'rgba(224,87,126,0.16)' : 'rgba(110,13,37,0.12)',
          borderWidth: 2,
          pointRadius: 0,
          pointHoverRadius: 4,
          fill: true,
          tension: 0.2
        }]
      },
      options: {
        maintainAspectRatio: false,
        scales: {
          x: { grid: { display: false }, ticks: { color: textCol, maxTicksLimit: 6, font: { size: 11 } } },
          y: { grid: { color: gridCol }, ticks: { color: textCol, font: { size: 11 }, callback: v => fmtCompactKRW(v) } }
        },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: c => ` ${fmtKRW(c.parsed.y)}` } }
        },
        interaction: { mode: 'index', intersect: false }
      }
    });
  }

  // Allocation Doughnut Chart
  const aCtx = $('#claudeAllocChart');
  if (aCtx) {
    if (state.charts.alloc) state.charts.alloc.destroy();
    const labels = [...(p.holdings || []).map(h => h.ticker), 'CASH'];
    const values = [...(p.holdings || []).map(h => h.marketValueKRW), p.cash || 0];
    const total = values.reduce((a, b) => a + b, 0) || 1;
    const palette = dark
      ? ['#981B39', '#E0577E', '#F3F3F1', '#6B7280', '#4B5563']
      : ['#6E0D25', '#981B39', '#141414', '#666666', '#B8B8B8'];
    state.charts.alloc = new Chart(aCtx, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [{ data: values, backgroundColor: palette, borderWidth: 2, borderColor: surface }]
      },
      options: {
        cutout: '64%',
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { color: textCol, boxWidth: 10, padding: 12, font: { size: 11 } } },
          tooltip: { callbacks: { label: c => ` ${c.label}: ${fmtKRW(c.parsed)} (${((c.parsed / total) * 100).toFixed(1)}%)` } }
        }
      }
    });
  }
}

function renderAll() {
  renderBookAndBenchmarks();
  renderCoverage();
  renderNews();
  renderMemos();
  renderClaude();
}

function bindEvents() {
  // Tabs
  $$('.tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.tab;
      $$('.tab').forEach(b => {
        const on = b.dataset.tab === id;
        b.classList.toggle('tab--active', on);
        b.setAttribute('aria-selected', String(on));
      });
      $$('.panel').forEach(p => { p.hidden = p.id !== `panel-${id}`; });
      if (id === 'claude' && state.claude) renderClaudeCharts(state.claude);
    });
  });

  // Search & Sort
  $('#covSearch').addEventListener('input', e => { state.query = e.target.value; renderCoverage(); });
  $$('[data-sort]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.sortBy = btn.dataset.sort;
      $$('[data-sort]').forEach(b => b.classList.toggle('chip--active', b.dataset.sort === state.sortBy));
      renderCoverage();
    });
  });

  // News region
  $$('[data-news]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.newsRegion = btn.dataset.news;
      $$('[data-news]').forEach(b => b.classList.toggle('chip--active', b.dataset.news === state.newsRegion));
      renderNews();
    });
  });

  // Lang & Theme & Skyline
  $$('.lang-btn').forEach(btn => btn.addEventListener('click', () => { LANG = btn.dataset.lang; applyLang(); }));
  $('#themeToggle').addEventListener('click', () => { THEME = THEME === 'dark' ? 'light' : 'dark'; applyTheme(); });
  $$('[data-sky]').forEach(btn => {
    btn.addEventListener('click', () => {
      const isSg = btn.dataset.sky === 'singapore';
      $('#heroSky').classList.toggle('is-sg', isSg);
      $$('[data-sky]').forEach(b => b.classList.toggle('is-active', b === btn));
    });
  });
}

async function boot() {
  bindEvents();
  applyTheme();
  applyLang();

  const [sum, bench, cov, themes, newsG, newsK, claude, reps] = await Promise.allSettled([
    fetchJson(`${STOCK_BASE}/data/public-summary.json`),
    fetchJson(`${STOCK_BASE}/data/benchmarks.json`),
    fetchJson(`${STOCK_BASE}/data/coverage.json`),
    fetchJson(`${STOCK_BASE}/data/themes.json`),
    fetchJson(`${STOCK_BASE}/data/news_global.json`),
    fetchJson(`${STOCK_BASE}/data/news.json`),
    fetchJson(`${STOCK_BASE}/data/claude-portfolio.json`),
    fetchJson(RESEARCH_FEED)
  ]);

  if (sum.status === 'fulfilled') state.summary = sum.value;
  if (bench.status === 'fulfilled') state.benchmarks = bench.value;
  if (themes.status === 'fulfilled') buildThemeIndex(themes.value);
  if (cov.status === 'fulfilled') state.coverage = cov.value;
  if (newsG.status === 'fulfilled') state.newsGlobal = newsG.value;
  if (newsK.status === 'fulfilled') state.newsKr = newsK.value;
  if (claude.status === 'fulfilled') state.claude = claude.value;
  if (reps.status === 'fulfilled' && Array.isArray(reps.value)) state.reports = reps.value;

  renderAll();
}

boot();
