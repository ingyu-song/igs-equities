/* ==========================================================================
   IGS EQUITIES — Live Terminal Data Engine (v2)
   Full KO / EN / ZH i18n (including every theme, badge, placeholder & memo)
   ========================================================================== */
const STOCK_BASE = 'https://ingyu-song.github.io/stock-analysis';
const RESEARCH_FEED = 'https://ingyu-song.github.io/igs-research/reports.json';

const THEME_L = {
  '반도체':          { ko: '반도체',          en: 'Semiconductors',        zh: '半导体' },
  '사이버보안':       { ko: '사이버보안',       en: 'Cybersecurity',         zh: '网络安全' },
  '빅테크·플랫폼':    { ko: '빅테크·플랫폼',    en: 'Big Tech & Platforms',  zh: '科技巨头' },
  '미국 지수':        { ko: '미국 지수',        en: 'US Indices',            zh: '美股指数' },
  '소비재·콘텐츠':    { ko: '소비재·콘텐츠',    en: 'Consumer & Content',    zh: '消费与文娱' },
  '크립토':          { ko: '크립토',          en: 'Crypto & Digital',      zh: '加密资产' },
  '방산·우주':        { ko: '방산·우주',        en: 'Defense & Aerospace',   zh: '国防航空' },
  '변동성·헤지':      { ko: '변동성·헤지',      en: 'Volatility & Hedge',    zh: '波动率对冲' },
  '고배당·인컴':      { ko: '고배당·인컴',      en: 'Dividend & Income',     zh: '高股息收益' },
  '로봇·피지컬AI':    { ko: '로봇·피지컬AI',    en: 'Robotics & AI',         zh: '机器人与具身AI' },
  '경기방어·유틸리티': { ko: '경기방어·유틸리티', en: 'Defensive & Utilities', zh: '公用与防御' },
  '헬스케어':        { ko: '헬스케어',         en: 'Healthcare',            zh: '医疗健康' },
  '원자력·SMR':      { ko: '원자력·SMR',       en: 'Nuclear & SMR',         zh: '核电与 SMR' },
  '기타':            { ko: '기타',             en: 'Other',                 zh: '其他' }
};

const I18N = {
  ko: {
    'parent.back': '← IGS Partners',
    'tape.syncing': '실시간 마켓 데이터 동기화 중…',
    'tape.top': '최고 상승',
    'tape.synced': '동기화',
    'hero.kicker': 'IGS PARTNERS · PUBLIC EQUITIES DIVISION',
    'hero.title': '퍼블릭 에쿼티 & 펀더멘털 데스크',
    'hero.desc': 'IGS Partners 산하 상장주식 운용 데스크의 대외 대시보드입니다. 실제 포트폴리오 기준가, 글로벌 벤치마크 대비 성과, 단일 종목 커버리지, 실적 캐탈리스트, 리서치 메모 및 AI 모의펀드를 실시간 연동합니다.',
    'hero.ctaFund': 'IGS Partners 플랫폼 →',
    'hero.ctaRes': 'IGS Research 아카이브 ↗',
    'kpi.fundRet': '실제 포트폴리오 기준가',
    'kpi.coverage': '커버리지 종목',
    'kpi.claudeLbl': 'AI 모의펀드 NAV',
    'tab.coverage': '데스크 터미널',
    'tab.memos': '리서치 메모',
    'tab.claude': 'AI 모의펀드 (Claude)',
    'book.kicker': 'LIVE EQUITIES BOOK · AGGREGATE',
    'book.title': '상장주식 운용 현황',
    'book.ret': '누적 수익률',
    'book.daily': '전일 대비',
    'book.equity': '주식 투자',
    'book.cash': '현금',
    'book.positions': '{n}개 포지션',
    'book.selfLbl': 'IGS Equities (실운용)',
    'book.navSub': '기준가 · {d} = 100 · {a} 종가 기준',
    'book.note': '실제 계좌의 보유 종목과 현금으로 매일 자동 계산합니다. 이미 판 종목의 손익도 들어 있고, 입출금은 영향을 주지 않습니다. 수수료·세금·배당은 빠져 있으며 외부 검증을 받은 기록은 아닙니다.',
    'nav.dd': '최대 낙폭',
    'nav.vol': '변동성 (연)',
    'nav.beta': '베타 (S&P 500)',
    'nav.win': '이익 낸 매도',
    'nav.vsSp': 'S&P 500 {v}',
    'nav.cash': '평균 현금 {v}',
    'nav.trades': '{w} / {n}건',
    'bench.kicker': 'RELATIVE PERFORMANCE · KRW BASIS',
    'bench.title': '벤치마크 대비 성과',
    'bench.alpha': 'vs S&P 500 {v}',
    'bench.since': '기준일 {d}',
    'bench.local': '현지통화 {v}',
    'tf.1D': '하루',
    'tf.1W': '1주',
    'tf.1M': '1개월',
    'tf.ITD': '시작 이후',
    'cov.label': 'LIVE COVERAGE UNIVERSE',
    'cov.tableTitle': '단일 종목 커버리지',
    'cov.searchPh': '티커 또는 종목 검색…',
    'cov.hint': '종목 행을 클릭하면 우측 데스크 와이어가 해당 종목 뉴스로 필터링됩니다.',
    'cov.count': '{shown} / {total}종목',
    'sort.chg': '등락률',
    'sort.earn': '실적일',
    'sort.ticker': '티커',
    'col.company': '종목',
    'col.ticker': '티커',
    'col.theme': '테마',
    'col.price': '현재가',
    'col.daily': '전일대비',
    'col.earnings': '실적발표',
    'col.shares': '수량',
    'col.avg': '평단',
    'col.pnlPct': '수익률',
    'col.valKrw': '평가액 (KRW)',
    'col.weight': '비중',
    'pulse.title': '테마 펄스 히트맵',
    'pulse.sub': '1D 평균',
    'cat.title': '실적 캐탈리스트',
    'cat.count': '{n}건 예정',
    'cat.empty': '현재 예정된 실적발표 일정이 없습니다.',
    'news.title': '실시간 데스크 와이어',
    'news.global': '글로벌',
    'news.kr': '국내',
    'news.filter': '{tk} 관련 뉴스 필터링 중',
    'news.clear': '전체 보기',
    'news.empty': '표시할 최신 뉴스가 없습니다.',
    'memo.label': 'SINGLE-NAME & CROSS-ASSET RESEARCH',
    'memo.title': '발간 종목 · 섹터 리서치 메모',
    'memo.desc': 'IGS Equities의 단독 종목 메모와 IGS Research에 발간된 심층 리포트·밸류에이션 모델을 통합 제공합니다.',
    'memo.openAll': 'IGS Research 전체 보기 ↗',
    'readReport': '리포트 읽기 ↗',
    'claude.label': 'AUTONOMOUS MONTHLY FUNDAMENTAL MODEL PORTFOLIO',
    'claude.title': 'IGS AI 모의투자 펀드 (Claude)',
    'claude.desc': '매월 1회 펀더멘털 기준으로 종목을 점검하고 리밸런싱하는 자율 운용 모의 포트폴리오입니다.',
    'claude.nav': '현재 NAV (KRW)',
    'claude.pnl': '누적 손익 (순투입 대비)',
    'claude.cash': '현금 비중',
    'claude.count': '보유 종목 수',
    'claude.navChart': '자산 추이 (NAV Curve)',
    'claude.allocChart': '자산 배분',
    'claude.mark': 'KRW 시가평가',
    'claude.holdings': '보유 내역',
    'claude.dailyMark': '일일 종가 기준 시가평가',
    'claude.logTitle': '월간 투자심의(IC) 의사결정 로그',
    'claude.logSub': '매월 1회 자동 실행',
    'claude.startInfo': '시작 {d} · 순투입 {v}',
    'claude.asOf': '기준일 {d}',
    'sync.live': '실시간 연동 · {d}',
    'all': '전체',
    'loading': '실시간 데이터를 불러오는 중입니다…',
    'noMatch': '조건에 맞는 종목이 없습니다.',
    'cashLabel': '현금 (KRW)',
    'buy': '매수',
    'sell': '매도',
    'updated': '업데이트 {d}',
    'footer.note': '가상 모델 PE 펀드의 상장주식 데스크 · 정보 제공 목적이며 투자 권유가 아닙니다',
    'disclosure.title': '중요 고지사항 (IMPORTANT DISCLOSURE)',
    'disclosure.body': 'IGS Partners, IGS Research 및 IGS Equities는 교육, 투자 분석 연습 및 개인 포트폴리오 시연 목적으로 구축된 가상의 사모펀드(PE) 모델 펀드 및 리서치 플랫폼입니다. IGS Partners는 어떠한 관할권에서도 등록·인가된 법인, 자산운용사 또는 투자자문업자가 아니며, 외부 자금을 운용하거나 투자자를 모집하지 않습니다. 본 웹사이트에 수록된 커버리지, AI 모의펀드 수치 및 리서치는 정보 제공 및 시뮬레이션 목적이며, 어떠한 내용도 투자 권유, 자문 또는 금융상품 매매의 청약을 구성하지 않습니다.'
  },
  en: {
    'parent.back': '← IGS Partners',
    'tape.syncing': 'Syncing live market data…',
    'tape.top': 'TOP MOVER',
    'tape.synced': 'SYNCED',
    'hero.kicker': 'IGS PARTNERS · PUBLIC EQUITIES DIVISION',
    'hero.title': 'Public Equities & Fundamental Desk',
    'hero.desc': 'Front-facing equities dashboard of IGS Partners. Live-synced with the unit price of the actual book, performance against global benchmarks, single-name coverage, earnings catalysts, research memos, and the autonomous AI paper fund.',
    'hero.ctaFund': 'Open IGS Partners →',
    'hero.ctaRes': 'IGS Research Archive ↗',
    'kpi.fundRet': 'Live Book Unit Price',
    'kpi.coverage': 'Active Coverage',
    'kpi.claudeLbl': 'AI Paper Fund NAV',
    'tab.coverage': 'Desk Terminal',
    'tab.memos': 'Research Memos',
    'tab.claude': 'AI Paper Fund (Claude)',
    'book.kicker': 'LIVE EQUITIES BOOK · AGGREGATE',
    'book.title': 'Live Equities Portfolio',
    'book.ret': 'Cumulative Return',
    'book.daily': '1D Move',
    'book.equity': 'Equities Deployed',
    'book.cash': 'Cash',
    'book.positions': '{n} Positions',
    'book.selfLbl': 'IGS Equities (Live)',
    'book.navSub': 'Unit price · {d} = 100 · as of {a} close',
    'book.note': 'Calculated daily from the shares and cash actually held. Losses and gains on sold names stay in; deposits and withdrawals do not move it. Excludes fees, taxes and dividends. Not externally verified.',
    'nav.dd': 'Max Drawdown',
    'nav.vol': 'Volatility (ann.)',
    'nav.beta': 'Beta (S&P 500)',
    'nav.win': 'Winning Sales',
    'nav.vsSp': 'S&P 500 {v}',
    'nav.cash': 'avg cash {v}',
    'nav.trades': '{w} of {n}',
    'bench.kicker': 'RELATIVE PERFORMANCE · KRW BASIS',
    'bench.title': 'Performance vs Benchmarks',
    'bench.alpha': 'vs S&P 500 {v}',
    'bench.since': 'Since {d}',
    'bench.local': 'Local {v}',
    'tf.1D': '1D',
    'tf.1W': '1W',
    'tf.1M': '1M',
    'tf.ITD': 'Since start',
    'cov.label': 'LIVE COVERAGE UNIVERSE',
    'cov.tableTitle': 'Single-Name Coverage',
    'cov.searchPh': 'Filter ticker or company…',
    'cov.hint': 'Click any row to filter the right-hand Desk Wire to that company.',
    'cov.count': '{shown} / {total} names',
    'sort.chg': '1D %',
    'sort.earn': 'Earnings',
    'sort.ticker': 'Ticker',
    'col.company': 'Company',
    'col.ticker': 'Ticker',
    'col.theme': 'Theme',
    'col.price': 'Last Price',
    'col.daily': '1D Change',
    'col.earnings': 'Earnings',
    'col.shares': 'Shares',
    'col.avg': 'Avg Cost',
    'col.pnlPct': 'Return',
    'col.valKrw': 'Value (KRW)',
    'col.weight': 'Weight',
    'pulse.title': 'Theme Pulse Heatmap',
    'pulse.sub': '1D Avg',
    'cat.title': 'Earnings Catalysts',
    'cat.count': '{n} upcoming',
    'cat.empty': 'No scheduled earnings in the current window.',
    'news.title': 'Live Desk Wire',
    'news.global': 'Global',
    'news.kr': 'Korea',
    'news.filter': 'Filtered to {tk}',
    'news.clear': 'Show all',
    'news.empty': 'No recent headlines for this filter.',
    'memo.label': 'SINGLE-NAME & CROSS-ASSET RESEARCH',
    'memo.title': 'Published Equity & Sector Memos',
    'memo.desc': 'Standalone equity-credit notes from IGS Equities alongside long-form primers and valuation packages published on IGS Research.',
    'memo.openAll': 'View All on IGS Research ↗',
    'readReport': 'Read Memo ↗',
    'claude.label': 'AUTONOMOUS MONTHLY FUNDAMENTAL MODEL PORTFOLIO',
    'claude.title': 'IGS AI Paper Fund (Claude)',
    'claude.desc': 'Monthly autonomous fundamental paper portfolio tracking live mark-to-market NAV, holdings attribution, and IC trade rationales.',
    'claude.nav': 'Current NAV (KRW)',
    'claude.pnl': 'Cumulative P&L (vs Net Invested)',
    'claude.cash': 'Cash Weight',
    'claude.count': 'Active Positions',
    'claude.navChart': 'NAV Trajectory',
    'claude.allocChart': 'Asset Allocation',
    'claude.mark': 'KRW Mark-to-Market',
    'claude.holdings': 'Current Holdings',
    'claude.dailyMark': 'Daily closing mark-to-market',
    'claude.logTitle': 'Monthly IC Decision Log',
    'claude.logSub': 'Automated Monthly Review',
    'claude.startInfo': 'Start {d} · Net Invested {v}',
    'claude.asOf': 'As of {d}',
    'sync.live': 'Live Sync · {d}',
    'all': 'All',
    'loading': 'Loading live desk feeds…',
    'noMatch': 'No matching tickers.',
    'cashLabel': 'Cash (KRW)',
    'buy': 'BUY',
    'sell': 'SELL',
    'updated': 'Updated {d}',
    'footer.note': 'Public Equities Desk of a hypothetical model PE platform · Informational only, not investment advice',
    'disclosure.title': 'IMPORTANT DISCLOSURE',
    'disclosure.body': 'IGS Partners, IGS Research, and IGS Equities represent a hypothetical private equity model fund and personal investment research platform created solely for educational, analytical, and portfolio demonstration purposes. IGS Partners is not a registered legal entity, licensed fund management company, or regulated investment adviser in any jurisdiction, does not manage third-party capital, and does not solicit or accept investments. All coverage, AI paper fund data, and research on this website are illustrative simulations and do not constitute investment advice or an offer to buy or sell any security.'
  },
  zh: {
    'parent.back': '← IGS Partners',
    'tape.syncing': '正在同步实时市场数据…',
    'tape.top': '领涨标的',
    'tape.synced': '同步于',
    'hero.kicker': 'IGS PARTNERS · 二级市场股票研究部',
    'hero.title': '二级市场股票与基本面研究台',
    'hero.desc': 'IGS Partners 旗下二级市场股票对外仪表盘，实时同步实盘单位净值、相对全球基准表现、个股覆盖池、财报催化日历、深度备忘录及 Claude AI 模拟组合。',
    'hero.ctaFund': '进入 IGS Partners →',
    'hero.ctaRes': 'IGS Research 档案库 ↗',
    'kpi.fundRet': '实盘单位净值',
    'kpi.coverage': '覆盖标的数',
    'kpi.claudeLbl': 'AI 模拟基金净值',
    'tab.coverage': '投研终端',
    'tab.memos': '研究备忘录',
    'tab.claude': 'AI 模拟基金 (Claude)',
    'book.kicker': 'LIVE EQUITIES BOOK · AGGREGATE',
    'book.title': '二级股票实盘概览',
    'book.ret': '累计收益率',
    'book.daily': '日涨跌幅',
    'book.equity': '股票持仓',
    'book.cash': '现金',
    'book.positions': '{n} 个持仓',
    'book.selfLbl': 'IGS Equities (实盘)',
    'book.navSub': '单位净值 · {d} = 100 · 截至 {a} 收盘',
    'book.note': '根据真实账户的持仓与现金每日自动计算。已卖出标的的盈亏同样计入，出入金不影响净值。未计手续费、税费与股息，且未经外部审计。',
    'nav.dd': '最大回撤',
    'nav.vol': '年化波动率',
    'nav.beta': '贝塔 (标普500)',
    'nav.win': '盈利卖出',
    'nav.vsSp': '标普500 {v}',
    'nav.cash': '平均现金 {v}',
    'nav.trades': '{w} / {n} 笔',
    'bench.kicker': 'RELATIVE PERFORMANCE · KRW BASIS',
    'bench.title': '基准对比',
    'bench.alpha': 'vs 标普500 {v}',
    'bench.since': '起始日 {d}',
    'bench.local': '原币种 {v}',
    'tf.1D': '1日',
    'tf.1W': '1周',
    'tf.1M': '1个月',
    'tf.ITD': '成立以来',
    'cov.label': 'LIVE COVERAGE UNIVERSE',
    'cov.tableTitle': '个股覆盖清单',
    'cov.searchPh': '搜索代码或公司名称…',
    'cov.hint': '点击任意标的即可筛选右侧实时资讯流。',
    'cov.count': '{shown} / {total} 只标的',
    'sort.chg': '涨跌幅',
    'sort.earn': '财报日',
    'sort.ticker': '代码',
    'col.company': '公司',
    'col.ticker': '代码',
    'col.theme': '主题赛道',
    'col.price': '最新价',
    'col.daily': '日涨跌幅',
    'col.earnings': '财报日期',
    'col.shares': '股数',
    'col.avg': '均价',
    'col.pnlPct': '收益率',
    'col.valKrw': '市值 (KRW)',
    'col.weight': '权重',
    'pulse.title': '赛道脉冲热力图',
    'pulse.sub': '日均涨跌',
    'cat.title': '财报催化日历',
    'cat.count': '{n} 场即将发布',
    'cat.empty': '近期暂无已公布的财报日程。',
    'news.title': '实时资讯专线',
    'news.global': '全球',
    'news.kr': '韩国',
    'news.filter': '已筛选 {tk} 相关资讯',
    'news.clear': '查看全部',
    'news.empty': '当前筛选条件下暂无最新资讯。',
    'memo.label': 'SINGLE-NAME & CROSS-ASSET RESEARCH',
    'memo.title': '已发布股票与行业备忘录',
    'memo.desc': '整合 IGS Equities 独立信用/股票备忘录，以及 IGS Research 发布的深度行业框架与估值模型。',
    'memo.openAll': '前往 IGS Research 查看全部 ↗',
    'readReport': '阅读全文 ↗',
    'claude.label': 'AUTONOMOUS MONTHLY FUNDAMENTAL MODEL PORTFOLIO',
    'claude.title': 'IGS AI 模拟投资基金 (Claude)',
    'claude.desc': '按月自动执行基本面复盘与调仓的 AI 模拟组合，展示每日收盘市值净值、持仓归因与月度投委会决策记录。',
    'claude.nav': '当前净值 (KRW)',
    'claude.pnl': '累计盈亏 (较净投入)',
    'claude.cash': '现金占比',
    'claude.count': '持仓标的数',
    'claude.navChart': '净值走势 (NAV Curve)',
    'claude.allocChart': '资产配置',
    'claude.mark': '韩元市价估值',
    'claude.holdings': '当前持仓明细',
    'claude.dailyMark': '每日收盘按市价估值',
    'claude.logTitle': '月度投委会 (IC) 决策日志',
    'claude.logSub': '每月自动复盘执行',
    'claude.startInfo': '起始 {d} · 净投入 {v}',
    'claude.asOf': '截至 {d}',
    'sync.live': '实时同步 · {d}',
    'all': '全部',
    'loading': '正在同步实时行情数据…',
    'noMatch': '未找到匹配标的。',
    'cashLabel': '现金 (KRW)',
    'buy': '买入',
    'sell': '卖出',
    'updated': '更新于 {d}',
    'footer.note': '虚拟模型私募股权基金旗下二级股票研究台 · 仅供参考，不构成任何投资建议',
    'disclosure.title': '重要声明 (IMPORTANT DISCLOSURE)',
    'disclosure.body': 'IGS Partners、IGS Research 及 IGS Equities 系仅为教学研究、投资分析实践及个人作品展示目的而设立的虚拟私募股权（PE）模型基金与投研平台。IGS Partners 并非任何司法管辖区内注册或持牌的法律实体、基金管理人或投资顾问机构，不管理任何第三方资金，亦不面向公众或机构募集资金。本网站展示的覆盖数据、AI 模拟基金与研究内容均仅作信息参考与模拟演示之用，不构成任何投资建议或买卖招揽。'
  }
};

const STANDALONE_MEMOS = [
  {
    type: { ko: '크레딧 · 에쿼티 메모', en: 'Credit / Equity Note', zh: '信用与股票备忘录' },
    opinion: 'WATCH',
    date: '2026.10.27',
    sector: { ko: 'AI 인프라', en: 'AI Infrastructure', zh: 'AI 基础设施' },
    title: {
      ko: 'CoreWeave 크레딧 쇼크 — 네오클라우드 레버리지와 GPU 감가상각',
      en: 'CoreWeave Credit Shock — Neocloud Leverage & GPU Depreciation',
      zh: 'CoreWeave 信用冲击 — AI 算力云杠杆与 GPU 折旧风险'
    },
    subtitle: {
      ko: 'GPU 담보 부채 약정, 내용연수 미스매치 및 하이퍼스케일러 파급효과',
      en: 'Debt covenants, GPU useful-life mismatch & hyperscaler spillover',
      zh: 'GPU 抵押债务契约、折旧周期错配及云巨头传导效应'
    },
    summary: {
      ko: 'CoreWeave의 자본구조 리스크, GPU 담보 대출 구조 및 AI 인프라 상장 주식 전반에 미치는 2차 파급효과를 분석한 단독 리포트입니다.',
      en: 'Standalone credit-equity analysis examining CoreWeave capital structure stress, collateralized GPU debt mechanics, and second-order impacts across AI infrastructure equities.',
      zh: '深度剖析 CoreWeave 资本结构压力、GPU 抵押融资机制及其对 AI 基础设施上市板块的二次传导影响。'
    },
    url: './report/coreweave-credit-shock-2026-10-27.html'
  },
  {
    type: { ko: '3위 수상 · 스톡 피치', en: '3rd Place · Stock Pitch', zh: '大赛季军 · 股票路演' },
    opinion: 'SELL · -16.3%',
    date: '2026.11.14',
    sector: { ko: '반도체 소재', en: 'Semiconductors', zh: '半导体材料' },
    title: {
      ko: 'Nitto Boseki (TYO: 3110) — AI T-Glass 과열 너머 보기',
      en: 'Nitto Boseki (TYO: 3110) — Looking Past The AI Hype',
      zh: '日东纺 Nitto Boseki (TYO: 3110) — 穿透 AI T-Glass 炒作周期'
    },
    subtitle: {
      ko: 'SemiAnalysis × Nanyang Capital 2026 (2nd Runner Up, S$1,000)',
      en: 'SemiAnalysis × Nanyang Capital 2026 (2nd Runner Up, S$1,000)',
      zh: '2026 SemiAnalysis × Nanyang Capital 股票路演大赛季军 (S$1,000)'
    },
    summary: {
      ko: '42페이지 파이널 프레젠테이션, 서면 리포트 및 2Q27 실적 반영 엑셀 모델(목표가 ¥2,009, -16.3%, 연환산 IRR 35.2%). SOTP + 10,000회 DCF 몬테카를로 검증.',
      en: '42-page finals deck, written report, and post-2Q27 Excel model targeting ¥2,009 (-16.3% downside, 35.2% annualised IRR) via SOTP relative valuation and 10,000-run Monte Carlo DCF.',
      zh: '包含 42 页决赛路演稿、研报及 2Q27 更新 Excel 模型（目标价 ¥2,009，下行空间 16.3%，年化 IRR 35.2%），以 SOTP 与万次蒙特卡洛 DCF 交叉验证。'
    },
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
  selectedTicker: null,
  benchTf: 'ITD',
  track: null,
  sortBy: 'chg',
  query: '',
  newsRegion: 'global',
  charts: { value: null, alloc: null }
};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const t = (k, vars = {}) => {
  let str = (I18N[LANG] && I18N[LANG][k]) || I18N.en[k] || k;
  Object.entries(vars).forEach(([vk, vv]) => { str = str.replace(`{${vk}}`, vv); });
  return str;
};
const lblTheme = raw => (THEME_L[raw] && THEME_L[raw][LANG]) || raw;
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
  const sign = val < 0 ? '-' : '';
  return `${sign}₩${Math.abs(Math.round(val)).toLocaleString('en-US')}`;
}

function fmtCompactKRW(val) {
  if (val == null || isNaN(val)) return '–';
  const abs = Math.abs(val);
  const sign = val < 0 ? '-' : '';
  if (LANG === 'ko') {
    if (abs >= 100_000_000) return `${sign}${(abs / 100_000_000).toFixed(2)}억`;
    return `${sign}${Math.round(abs / 10_000).toLocaleString('en-US')}만원`;
  }
  if (LANG === 'zh') {
    if (abs >= 100_000_000) return `${sign}${(abs / 100_000_000).toFixed(2)}亿韩元`;
    return `${sign}${Math.round(abs / 10_000).toLocaleString('en-US')}万韩元`;
  }
  return `${sign}₩${(abs / 1_000_000).toFixed(1)}M`;
}

function fmtSignedPct(v, d = 2) {
  if (v == null || isNaN(v)) return '–';
  return `${v > 0 ? '+' : ''}${Number(v).toFixed(d)}%`;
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
  $('#covSearch').placeholder = t('cov.searchPh');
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

function renderTickerTape() {
  const parts = [];
  const s = state.summary;
  const b = state.benchmarks;
  if (s && s.fxUSD) {
    parts.push(`<span class="tape-item"><i class="tape-dot"></i><span class="tape-lbl">USD/KRW</span><span>${Number(s.fxUSD).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</span></span>`);
  }
  if (s && s.fxEUR) {
    parts.push(`<span class="tape-item"><span class="tape-lbl">EUR/KRW</span><span>${Number(s.fxEUR).toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</span></span>`);
  }
  if (b && Array.isArray(b.items)) {
    b.items.forEach(it => {
      const v = Number(it.periods && it.periods['1D'] ? it.periods['1D'].returnPctKRW : NaN);
      if (!Number.isFinite(v)) return;
      const cls = v >= 0 ? 'tape-up' : 'tape-dn';
      parts.push(`<span class="tape-item"><span class="tape-lbl">${esc(it.name)} 1D (KRW)</span><span class="${cls}">${fmtSignedPct(v, 1)}</span></span>`);
    });
  }
  if (state.coverage && Array.isArray(state.coverage.names) && state.coverage.names.length) {
    const sorted = state.coverage.names
      .map(n => ({ tk: n.ticker, chg: n.prevClose ? ((n.price - n.prevClose) / n.prevClose) * 100 : 0 }))
      .sort((a, b2) => b2.chg - a.chg);
    const best = sorted[0];
    parts.push(`<span class="tape-item"><span class="tape-lbl">${esc(t('tape.top'))}</span><span>${esc(best.tk)}</span><span class="${best.chg >= 0 ? 'tape-up' : 'tape-dn'}">${fmtSignedPct(best.chg, 2)}</span></span>`);
  }
  const ts = (s && s.updatedAt) || (state.coverage && state.coverage.updatedAt) || '';
  if (ts) {
    const shortTs = ts.length > 10 ? ts.slice(5) : ts;
    parts.push(`<span class="tape-item" style="margin-left:auto"><span class="tape-lbl">${esc(t('tape.synced'))}</span><span>${esc(shortTs)} KST</span></span>`);
  }
  if (parts.length) {
    $('#tickerTape').innerHTML = parts.join('<span class="tape-sep" aria-hidden="true"></span>');
  }
}

/* track-record.json: one row per close with the live book's unit price and three indices, all 100 at the start date, in won. */
const signCls = v => v > 0 ? 'num-gain' : v < 0 ? 'num-loss' : '';

function baseRow(series, tf) {
  if (tf === 'ITD') return series[0];
  if (tf === '1D') return series[series.length - 2] || series[0];
  const d = new Date(`${series[series.length - 1].d}T00:00:00Z`);
  if (tf === '1W') {
    d.setUTCDate(d.getUTCDate() - 7);
  } else {
    const day = d.getUTCDate();
    d.setUTCMonth(d.getUTCMonth() - 1);
    if (d.getUTCDate() !== day) d.setUTCDate(0); // 31 March - 1 month = the last day of February
  }
  const iso = d.toISOString().slice(0, 10);
  return [...series].reverse().find(r => r.d <= iso) || series[0];
}

const pctFrom = (now, base) => (now / base - 1) * 100;

function renderBookAndBenchmarks() {
  const s = state.summary;
  if (s && s.cashPct != null) {
    $('#bookPosBadge').textContent = t('book.positions', { n: s.positionsCount || 0 });
    $('#bookUpdatedAt').textContent = t('updated', { d: s.updatedAt || '–' });
    const cashPct = Number(s.cashPct) || 0;
    const eqPct = Math.max(0, 100 - cashPct);
    $('#bookEqPct').textContent = `${eqPct.toFixed(1)}%`;
    $('#bookCashPct').textContent = `${cashPct.toFixed(1)}%`;
    $('#deployEqBar').style.width = `${eqPct.toFixed(1)}%`;
    $('#deployCashBar').style.width = `${cashPct.toFixed(1)}%`;
  }

  const tr = state.track;
  if (!tr || !Array.isArray(tr.series) || tr.series.length < 2) return;
  const now = tr.series[tr.series.length - 1];
  const day = pctFrom(now.nav, baseRow(tr.series, '1D').nav);
  const total = pctFrom(now.nav, tr.series[0].nav);

  $('#kpiFundRet').textContent = now.nav.toFixed(2);
  const kpiD = $('#kpiFundDelta');
  kpiD.textContent = `${t('tf.ITD')} ${fmtSignedPct(total, 2)}`;
  kpiD.style.color = total >= 0 ? '#FB7185' : '#93C5FD';

  $('#bookNav').textContent = now.nav.toFixed(2);
  $('#bookNavSub').textContent = t('book.navSub', { d: tr.startDate, a: tr.asOf });
  [['#bookRet', total], ['#bookDaily', day]].forEach(([id, v]) => {
    $(id).textContent = fmtSignedPct(v, 2);
    $(id).className = signCls(v);
  });

  const st = tr.stats || {};
  const cells = [
    [t('nav.dd'), st.maxDrawdownPct, `${st.maxDrawdownPct}%`, t('nav.vsSp', { v: `${st.sp500MaxDrawdownPct}%` })],
    [t('nav.vol'), st.volPct, `${st.volPct}%`, t('nav.vsSp', { v: `${st.sp500VolPct}%` })],
    [t('nav.beta'), st.betaSp500, Number(st.betaSp500).toFixed(2), t('nav.cash', { v: `${Math.round(st.avgCashPct)}%` })],
    [t('nav.win'), st.closedTrades || null, `${Math.round(st.closedWins / st.closedTrades * 100)}%`, t('nav.trades', { w: st.closedWins, n: st.closedTrades })]
  ].filter(c => c[1] != null);
  $('#navStats').innerHTML = cells.map(([lbl, , val, sub]) =>
    `<div class="nav-stat"><span>${esc(lbl)}</span><b>${esc(val)}</b><i>${esc(sub)}</i></div>`).join('');

  drawNavChart(tr);

  const tf = state.benchTf || 'ITD';
  const base = baseRow(tr.series, tf);
  const fxRet = pctFrom(now.usdkrw, base.usdkrw);
  const rows = [
    { name: t('book.selfLbl'), val: pctFrom(now.nav, base.nav), sub: 'KRW', isSelf: true },
    ...[['S&P 500', 'sp500', true], ['Nasdaq 100', 'ndx', true], ['KOSPI', 'kospi', false]].map(([name, key, usd]) => {
      const val = pctFrom(now[key], base[key]);
      const local = usd ? ((1 + val / 100) / (1 + fxRet / 100) - 1) * 100 : val;
      return { name, val, sub: usd ? t('bench.local', { v: fmtSignedPct(local, 1) }) : 'KRW', isSelf: false };
    })
  ];
  const gap = Math.round((rows[0].val - rows[1].val) * 10) / 10 || 0; // || 0 turns -0 into 0
  $('#alphaBadge').textContent = t('bench.alpha', { v: `${gap > 0 ? '+' : ''}${gap.toFixed(1)}%p` });

  const maxAbs = Math.max(2, ...rows.map(r => Math.abs(r.val)));
  $('#benchBars').innerHTML = rows.map(r => {
    const w = Math.min(100, Math.max(3, (Math.abs(r.val) / maxAbs) * 100));
    const fillCls = r.isSelf ? 'bbar-fill--self' : (r.val >= 0 ? 'bbar-fill--gain' : 'bbar-fill--loss');
    return `<div class="bbar-row">
        <div class="bbar-top">
          <span class="bbar-name ${r.isSelf ? 'is-self' : ''}">${esc(r.name)} <span class="bbar-sub">${esc(r.sub)}</span></span>
          <span class="bbar-val ${signCls(r.val)}">${fmtSignedPct(r.val, 2)}</span>
        </div>
        <div class="bbar-track"><div class="bbar-fill ${fillCls}" style="width:${w.toFixed(1)}%"></div></div>
      </div>`;
  }).join('');
  $('#benchSince').textContent = t('bench.since', { d: `${base.d} → ${now.d}` });
  $('#benchFx').textContent = `USD/KRW ${now.usdkrw.toFixed(1)} (${fmtSignedPct(fxRet, 1)})`;
}

function drawNavChart(tr) {
  const ctx = $('#navChart');
  if (!ctx || !window.Chart) return;
  if (state.charts.nav) state.charts.nav.destroy();
  const dark = document.documentElement.dataset.theme === 'dark';
  const text = dark ? '#A1A1AA' : '#6B6B70';
  const line = (label, key, color, width, dash) => ({
    label, data: tr.series.map(r => r[key]), borderColor: color, backgroundColor: color, borderWidth: width,
    borderDash: dash, pointRadius: 0, pointHoverRadius: 3, tension: 0.15
  });
  state.charts.nav = new Chart(ctx, {
    type: 'line',
    data: {
      labels: tr.series.map(r => r.d),
      datasets: [
        line('IGS Equities', 'nav', dark ? '#FB7185' : '#6E0D25', 2.4),
        line('S&P 500', 'sp500', dark ? '#93C5FD' : '#3B5FC0', 1.4),
        line('KOSPI', 'kospi', dark ? '#A1A1AA' : '#8A8A90', 1.4, [4, 3])
      ]
    },
    options: {
      maintainAspectRatio: false,
      animation: false,
      interaction: { mode: 'index', intersect: false },
      scales: {
        x: { grid: { display: false }, ticks: { color: text, maxTicksLimit: 5, maxRotation: 0, font: { size: 10.5 }, callback(v) { return this.getLabelForValue(v).slice(5); } } },
        y: { grid: { color: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)' }, ticks: { color: text, maxTicksLimit: 5, font: { size: 10.5 } } }
      },
      plugins: {
        legend: { position: 'top', align: 'end', labels: { color: text, boxWidth: 14, boxHeight: 1.5, padding: 12, font: { size: 11 } } },
        tooltip: { callbacks: { label: c => ` ${c.dataset.label} ${c.parsed.y.toFixed(2)}` } }
      }
    }
  });
}

function renderCoverage() {
  if (!state.coverage || !Array.isArray(state.coverage.names)) return;
  const rows = state.coverage.names.map(n => {
    const chg = n.prevClose ? ((n.price - n.prevClose) / n.prevClose) * 100 : 0;
    const rawTheme = state.tickerToTheme[n.ticker] || '기타';
    return { ...n, chg, rawTheme, theme: lblTheme(rawTheme) };
  });

  $('#kpiCoverage').textContent = String(rows.length);
  const best = [...rows].sort((a, b) => b.chg - a.chg)[0];
  if (best) $('#kpiCovTop').textContent = `${best.ticker} ${fmtSignedPct(best.chg, 1)}`;
  $('#syncStamp').textContent = t('sync.live', { d: state.coverage.updatedAt || '–' });

  // Theme filter chips (100% localized via THEME_L)
  const rawThemes = ['ALL', ...new Set(rows.map(r => r.rawTheme))];
  $('#themeFilters').innerHTML = rawThemes.map(raw => {
    const lbl = raw === 'ALL' ? `${t('all')} (${rows.length})` : lblTheme(raw);
    return `<button type="button" class="chip ${state.activeTheme === raw ? 'chip--active' : ''}" data-theme="${esc(raw)}">${esc(lbl)}</button>`;
  }).join('');
  $$('#themeFilters .chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeTheme = btn.dataset.theme;
      renderCoverage();
    });
  });

  const q = state.query.trim().toLowerCase();
  const filtered = rows
    .filter(r => state.activeTheme === 'ALL' || r.rawTheme === state.activeTheme)
    .filter(r => !q || r.ticker.toLowerCase().includes(q) || (r.name || '').toLowerCase().includes(q) || (r.newsAliases || []).some(a => a.toLowerCase().includes(q)))
    .sort((a, b) => {
      if (state.sortBy === 'earn') return (a.nextEarnings || '9999').localeCompare(b.nextEarnings || '9999');
      if (state.sortBy === 'ticker') return a.ticker.localeCompare(b.ticker);
      return b.chg - a.chg;
    });

  const maxChg = Math.max(4, ...rows.map(r => Math.abs(r.chg)));
  $('#covCount').textContent = t('cov.count', { shown: filtered.length, total: rows.length });
  $('#covBody').innerHTML = filtered.length
    ? filtered.map(r => {
        const cls = r.chg > 0 ? 'num-gain' : r.chg < 0 ? 'num-loss' : '';
        const alias = (r.newsAliases && r.newsAliases[0] && r.newsAliases[0] !== r.ticker) ? r.newsAliases[0] : '';
        const primary = LANG === 'ko' ? r.name : (alias || r.name);
        const secondary = LANG === 'ko' ? `${r.ticker}${alias ? ' · ' + alias : ''}` : r.ticker;
        const barW = Math.min(50, (Math.abs(r.chg) / maxChg) * 50);
        const sel = state.selectedTicker === r.ticker ? 'is-selected' : '';
        return `<tr class="${sel}" data-pick-tk="${esc(r.ticker)}">
          <td>
            <div class="co-cell">
              <span class="co-name">${esc(primary)}</span>
              <span class="co-sub">${esc(secondary)}</span>
            </div>
          </td>
          <td><span class="theme-tag">${esc(r.theme)}</span></td>
          <td class="num">${esc(fmtPrice(r.currency, r.price))}</td>
          <td class="num">
            <div class="chg-cell">
              <span class="chg-bar-wrap" aria-hidden="true">
                <i class="chg-bar-mid"></i>
                <i class="chg-bar-fill ${r.chg >= 0 ? 'up' : 'dn'}" style="width:${barW.toFixed(1)}%"></i>
              </span>
              <span class="chg-val ${cls}">${fmtSignedPct(r.chg, 2)}</span>
            </div>
          </td>
          <td class="num ticker-code">${esc(r.nextEarnings ? r.nextEarnings.slice(5) : '–')}</td>
        </tr>`;
      }).join('')
    : `<tr><td colspan="5" class="empty-row">${esc(t('noMatch'))}</td></tr>`;

  $$('#covBody tr[data-pick-tk]').forEach(tr => {
    tr.addEventListener('click', () => {
      const tk = tr.dataset.pickTk;
      state.selectedTicker = state.selectedTicker === tk ? null : tk;
      renderCoverage();
      renderNews();
    });
  });

  // Theme Pulse Heatmap (localized!)
  const grouped = new Map();
  rows.forEach(r => {
    if (!grouped.has(r.rawTheme)) grouped.set(r.rawTheme, []);
    grouped.get(r.rawTheme).push(r.chg);
  });
  const pulses = [...grouped.entries()].map(([raw, arr]) => ({
    raw,
    label: lblTheme(raw),
    count: arr.length,
    avg: arr.reduce((a, b) => a + b, 0) / arr.length
  })).sort((a, b) => b.avg - a.avg);

  $('#pulseGrid').innerHTML = pulses.map(p => {
    const cls = p.avg > 0 ? 'num-gain' : p.avg < 0 ? 'num-loss' : '';
    const tileCls = p.avg > 0 ? 'is-up' : p.avg < 0 ? 'is-dn' : '';
    return `<button type="button" class="pulse-tile ${tileCls}" data-jump-theme="${esc(p.raw)}">
      <span class="pulse-tile__name">${esc(p.label)} (${p.count})</span>
      <span class="pulse-tile__val ${cls}">${fmtSignedPct(p.avg, 2)}</span>
    </button>`;
  }).join('');
  $$('[data-jump-theme]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeTheme = state.activeTheme === btn.dataset.jumpTheme ? 'ALL' : btn.dataset.jumpTheme;
      renderCoverage();
    });
  });

  // Earnings Catalysts
  const today = new Date();
  const cats = rows
    .filter(r => r.nextEarnings)
    .map(r => ({ ...r, days: Math.ceil((new Date(r.nextEarnings) - today) / 86400000) }))
    .filter(r => r.days >= -2)
    .sort((a, b) => a.days - b.days)
    .slice(0, 6);
  $('#catCount').textContent = t('cat.count', { n: cats.length });
  $('#catalystList').innerHTML = cats.length
    ? cats.map(c => {
        const alias = (c.newsAliases && c.newsAliases[0]) || c.name;
        const lbl = LANG === 'ko' ? c.name : alias;
        const dTxt = c.days >= 0 ? `D-${c.days}` : `D+${Math.abs(c.days)}`;
        return `<div class="cat-row">
          <div class="cat-row__left">
            <span class="d-badge">${dTxt}</span>
            <span class="cat-row__name">${esc(lbl)}</span>
            <span class="ticker-code">${esc(c.ticker)}</span>
          </div>
          <span class="ticker-code">${esc(c.nextEarnings)}</span>
        </div>`;
      }).join('')
    : `<p class="empty-row" style="padding:14px 4px !important;font-size:12px">${esc(t('cat.empty'))}</p>`;
}

function renderNews() {
  const feed = state.newsRegion === 'global' ? state.newsGlobal : state.newsKr;
  const chipEl = $('#newsFilterChip');
  if (state.selectedTicker) {
    chipEl.hidden = false;
    chipEl.innerHTML = `<span>${esc(t('news.filter', { tk: state.selectedTicker }))}</span><button type="button" id="clearNewsTk">${esc(t('news.clear'))}</button>`;
    $('#clearNewsTk').addEventListener('click', () => {
      state.selectedTicker = null;
      renderCoverage();
      renderNews();
    });
  } else {
    chipEl.hidden = true;
  }

  if (!feed || !Array.isArray(feed.coverage)) {
    $('#newsFeed').innerHTML = `<p class="empty-row">${esc(t('news.empty'))}</p>`;
    return;
  }
  $('#newsUpdatedAt').textContent = t('updated', { d: feed.updatedAt || '–' });
  const flat = [];
  feed.coverage.forEach(group => {
    if (state.selectedTicker && group.ticker !== state.selectedTicker) return;
    (group.items || []).slice(0, state.selectedTicker ? 8 : 3).forEach(item => {
      flat.push({
        ticker: group.ticker,
        name: group.name,
        title: stripHtml(item.title),
        summary: stripHtml(item.summary).slice(0, 140),
        link: item.link,
        date: (item.publishedAt || '').slice(5),
        outlet: item.outlet || ''
      });
    });
  });
  flat.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const top = flat.slice(0, 12);
  $('#newsFeed').innerHTML = top.length
    ? top.map(n => `
      <a class="news-item" href="${esc(n.link)}" target="_blank" rel="noopener">
        <div class="news-item__meta">
          <span class="news-item__ticker">${esc(n.ticker)}</span>
          ${n.outlet ? `<span>${esc(n.outlet)}</span>` : ''}
          <span style="margin-left:auto" class="ticker-code">${esc(n.date)}</span>
        </div>
        <div class="news-item__title">${esc(n.title)}</div>
        ${n.summary ? `<div class="news-item__sum">${esc(n.summary)}${n.summary.length >= 140 ? '…' : ''}</div>` : ''}
      </a>`).join('')
    : `<p class="empty-row">${esc(t('news.empty'))}</p>`;
}

function renderMemos() {
  const localCards = STANDALONE_MEMOS.map(m => ({
    type: m.type[LANG] || m.type.en,
    opinion: m.opinion,
    date: m.date,
    sector: m.sector[LANG] || m.sector.en,
    title: m.title[LANG] || m.title.en,
    subtitle: m.subtitle[LANG] || m.subtitle.en,
    summary: m.summary[LANG] || m.summary.en,
    url: m.url
  }));
  const combined = [...localCards, ...(state.reports || [])];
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
  const clD = $('#kpiClaudeDelta');
  clD.textContent = fmtSignedPct(retPct, 1);
  clD.style.color = retPct >= 0 ? '#FB7185' : '#93C5FD';

  $('#clNav').textContent = fmtKRW(totalVal);
  const pnlEl = $('#clPnl');
  pnlEl.textContent = `${pnl > 0 ? '+' : ''}${fmtKRW(pnl)} (${fmtSignedPct(retPct, 1)})`;
  pnlEl.className = `kpi-tile__val ${pnl > 0 ? 'num-gain' : pnl < 0 ? 'num-loss' : ''}`;
  $('#clCash').textContent = `${cashPct.toFixed(1)}%`;
  $('#clCount').textContent = String((p.holdings || []).length);

  const lastDate = (p.holdings && p.holdings[0] && p.holdings[0].lastPriceDate) ||
    (p.valueHistory && p.valueHistory.length && p.valueHistory[p.valueHistory.length - 1].date) || '–';
  $('#claudeAsOf').textContent = t('claude.asOf', { d: lastDate });
  $('#clStartInfo').textContent = t('claude.startInfo', { d: p.startDate, v: fmtCompactKRW(invested) });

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
      <td class="num ${cls}">${fmtSignedPct(pct, 1)}</td>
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

  const realDecisions = (p.decisions || []).filter(d => !d.dryRun).reverse();
  $('#clLog').innerHTML = realDecisions.map(d => {
    const tradesHtml = (d.trades || []).map(tr => {
      const isBuy = tr.action === 'buy';
      const filled = tr.status === 'filled';
      const tpHtml = filled && tr.targetPrice != null
        ? `<span class="pill-meta" style="margin-left:auto">1M TP ${Number(tr.targetPrice).toLocaleString('en-US', { maximumFractionDigits: 2 })} (${fmtSignedPct(tr.expectedUpsidePct, 1)})</span>`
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
      </div>
      <p class="ic-entry__view">${esc(d.marketView)}</p>
      ${tradesHtml}
    </article>`;
  }).join('');
}

function renderClaudeCharts(p) {
  if (typeof Chart === 'undefined') return;
  const dark = THEME === 'dark';
  const textCol = dark ? '#9CA3AF' : '#63636B';
  const gridCol = dark ? 'rgba(255,255,255,0.08)' : 'rgba(10,10,10,0.08)';
  const lineCol = dark ? '#FB7185' : '#6E0D25';
  const surface = dark ? '#131317' : '#FFFFFF';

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
          backgroundColor: dark ? 'rgba(251,113,133,0.14)' : 'rgba(110,13,37,0.11)',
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

  const aCtx = $('#claudeAllocChart');
  if (aCtx) {
    if (state.charts.alloc) state.charts.alloc.destroy();
    const labels = [...(p.holdings || []).map(h => h.ticker), 'CASH'];
    const values = [...(p.holdings || []).map(h => h.marketValueKRW), p.cash || 0];
    const total = values.reduce((a, b) => a + b, 0) || 1;
    const palette = dark
      ? ['#981B39', '#FB7185', '#F4F4F5', '#71717A', '#3F3F46']
      : ['#6E0D25', '#981B39', '#141414', '#71717A', '#D4D4D8'];
    state.charts.alloc = new Chart(aCtx, {
      type: 'doughnut',
      data: { labels, datasets: [{ data: values, backgroundColor: palette, borderWidth: 2, borderColor: surface }] },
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
  renderTickerTape();
  renderBookAndBenchmarks();
  renderCoverage();
  renderNews();
  renderMemos();
  renderClaude();
}

function bindEvents() {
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

  $('#covSearch').addEventListener('input', e => { state.query = e.target.value; renderCoverage(); });
  $$('[data-tf]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.benchTf = btn.dataset.tf;
      $$('[data-tf]').forEach(b => b.classList.toggle('is-active', b.dataset.tf === state.benchTf));
      renderBookAndBenchmarks();
    });
  });

  $$('[data-sort]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.sortBy = btn.dataset.sort;
      $$('[data-sort]').forEach(b => b.classList.toggle('is-active', b.dataset.sort === state.sortBy));
      renderCoverage();
    });
  });
  $$('[data-news]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.newsRegion = btn.dataset.news;
      $$('[data-news]').forEach(b => b.classList.toggle('is-active', b.dataset.news === state.newsRegion));
      renderNews();
    });
  });

  $$('.lang-btn').forEach(btn => btn.addEventListener('click', () => { LANG = btn.dataset.lang; applyLang(); }));
  $('#themeToggle').addEventListener('click', () => { THEME = THEME === 'dark' ? 'light' : 'dark'; applyTheme(); });
  $$('[data-sky]').forEach(btn => {
    btn.addEventListener('click', () => {
      $('#heroSky').classList.toggle('is-sg', btn.dataset.sky === 'singapore');
      $$('[data-sky]').forEach(b => b.classList.toggle('is-active', b === btn));
    });
  });
}

async function boot() {
  bindEvents();
  applyTheme();
  applyLang();

  const [sum, bench, cov, themes, newsG, newsK, claude, reps, track] = await Promise.allSettled([
    fetchJson(`${STOCK_BASE}/data/public-summary.json`),
    fetchJson(`${STOCK_BASE}/data/benchmarks.json`),
    fetchJson(`${STOCK_BASE}/data/coverage.json`),
    fetchJson(`${STOCK_BASE}/data/themes.json`),
    fetchJson(`${STOCK_BASE}/data/news_global.json`),
    fetchJson(`${STOCK_BASE}/data/news.json`),
    fetchJson(`${STOCK_BASE}/data/claude-portfolio.json`),
    fetchJson(RESEARCH_FEED),
    fetchJson(`${STOCK_BASE}/data/track-record.json`)
  ]);

  if (sum.status === 'fulfilled') state.summary = sum.value;
  if (track.status === 'fulfilled') state.track = track.value;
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
