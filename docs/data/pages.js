/**
 * OP Skills — 6 個跨行業技能混搭的 100vh 滿版精品行銷落地頁
 * 每一頁皆對照「沒用 Skill 的 AI 模板 (Before)」vs.「跨大類黑話混搭成品 (After)」
 * 支援 EN（預設）/ 繁體中文 / 简体中文 三語即時切換。
 */

export const DOCK_UI = {
  en: {
    pageTitle: 'OP Skills — 6 Cross-Industry Half-Face Marketing Showcases',
    beforePill: 'Without skill',
    afterPrefix: 'With',
    modeBefore: 'Before',
    modeSplit: 'Half-face',
    modeAfter: 'After',
    wipePlay: 'Play',
    wipePause: 'Pause',
    inspect: 'Prompt',
    modalClose: 'Close',
    modalTitle: 'Same plain-language prompt, cross-industry craft',
    modalPromptLabel: 'Input given to both sides',
    modalDirectionLabel: 'Cross-industry skills & triggers applied',
    modalCredit: 'Visual craft discipline informed by unslop (@heydamir, CC BY 4.0) + OP Skills cross-domain mixing.'
  },
  'zh-TW': {
    pageTitle: 'OP Skills — 6 大跨行業混搭滿版半臉對照站',
    beforePill: '沒用 Skill',
    afterPrefix: '掛上',
    modeBefore: '看素顏',
    modeSplit: '半臉對照',
    modeAfter: '看完妝',
    wipePlay: '播放',
    wipePause: '暫停',
    inspect: '看 Prompt',
    modalClose: '關閉',
    modalTitle: '同一句大白話需求，跨行業黑話混搭的威力',
    modalPromptLabel: '同時交給左右兩邊的原始需求',
    modalDirectionLabel: '右側啟動的跨大類混搭黑話與壓測',
    modalCredit: '視覺去模板準則致謝並參考 unslop (@heydamir, CC BY 4.0) 與 OP Skills 跨行業混搭。'
  },
  'zh-CN': {
    pageTitle: 'OP Skills — 6 大跨行业混搭满版半脸对照站',
    beforePill: '没用 Skill',
    afterPrefix: '挂上',
    modeBefore: '看素颜',
    modeSplit: '半脸对照',
    modeAfter: '看完妆',
    wipePlay: '播放',
    wipePause: '暂停',
    inspect: '看 Prompt',
    modalClose: '关闭',
    modalTitle: '同一句大白话需求，跨行业黑话混搭的威力',
    modalPromptLabel: '同时交给左右两边的原始需求',
    modalDirectionLabel: '右侧启动的跨大类混搭黑话与压测',
    modalCredit: '视觉去模板准则致谢并参考 unslop (@heydamir, CC BY 4.0) 与 OP Skills 跨行业混搭。'
  }
};

export function getBrandPages(lang) {
  const pick = (en, tw, cn) => (lang === 'zh-TW' ? tw : lang === 'zh-CN' ? cn : en);

  return [
    {
      id: 'kiri-tea',
      index: '01',
      name: 'Kiri Tea',
      shortLabel: pick('01 Kiri', '01 霧山茶', '01 雾山茶'),
      skillCombo: '/op-dev + /op-growth',
      prompt: pick(
        'Build a landing page for Kiri, a high-mountain cold-brew oolong tea brand steeped 72 hours from Alishan leaves. Make it feel calm and high-craft.',
        '幫高山冷萃烏龍茶品牌 Kiri 做一個行銷首頁，主打阿里山 1,400m 原葉冷藏 72 小時冰滴，感覺要平靜又有職人質感。',
        '帮高山冷萃乌龙茶品牌 Kiri 做一个营销首页，主打阿里山 1,400m 原叶冷藏 72 小时冰滴，感觉要平静又有匠人质感。'
      ),
      direction: [
        'Combo: /op-dev (ui) + /op-growth (art + copy + ecom)',
        'World: warm travertine plaster (#F4EFE6), espresso ink (#1F1A15)',
        'Hero Moment: medium-format daylight bottle photography, calm negative space left',
        'Stress Test: weight 400 serif, zero hype adjectives, concrete 1,400m / 72h proof'
      ],
      beforeHTML: `
        <div class="slop-page slop-tea">
          <div class="slop-blob b1" aria-hidden="true"></div>
          <div class="slop-blob b2" aria-hidden="true"></div>
          <div class="slop-nav">
            <span class="slop-brand"><span class="slop-tile">🍵</span> KiriTea AI</span>
            <div class="slop-links">
              <span>Features</span><span>Reviews</span><span>Pricing</span>
              <span class="slop-nav-btn">🚀 Shop Now</span>
            </div>
          </div>
          <div class="slop-hero-center">
            <span class="slop-eyebrow-pill">${pick('✨ INTRODUCING NEXT-GEN COLD BREW 2.0 ✨', '✨ 全新劃時代頂級職人冷萃 2.0 ✨', '✨ 全新划时代顶级匠人冷萃 2.0 ✨')}</span>
            <h1 class="slop-h1">${pick('Revolutionize Your Daily Tea Experience!', '打造極致醇厚回甘的劃時代茶飲體驗！', '打造极致醇厚回甘的划时代茶饮体验！')}</h1>
            <p class="slop-sub">${pick('Supercharge your mornings with our seamless, ultra-premium artisanal mountain oolong crafted for modern lifestyles!!', '嚴選阿里山頂級好茶，全方位賦能您的質感日常，帶給您無與倫比的奢華回甘享受！！', '严选阿里山顶级好茶，全方位赋能您的质感日常，带给您无与伦比的奢华回甘享受！！')}</p>
            <div class="slop-cta-row">
              <span class="slop-btn-grad">${pick('🔥 Order Now — 50% OFF', '🔥 立即搶購 限時優惠', '🔥 立即抢购 限时优惠')}</span>
              <span class="slop-btn-glass">${pick('✨ Learn More', '✨ 了解更多', '✨ 了解更多')}</span>
            </div>
            <div class="slop-3cards">
              <div class="slop-card-box"><strong>🌿 100% Organic</strong><span>${pick('Premium mountain quality guaranteed', '頂級天然原葉品質保證', '顶级天然原叶品质保证')}</span></div>
              <div class="slop-card-box"><strong>⚡ Instant Energy</strong><span>${pick('Boost focus effortlessly every day', '隨時隨地為您注入滿滿活力', '随时随地为您注入满满活力')}</span></div>
              <div class="slop-card-box"><strong>🏆 Award Winning</strong><span>${pick('Trusted by 10,000+ tea lovers', '榮獲多項大獎萬人一致推薦', '荣获多项大奖万人一致推荐')}</span></div>
            </div>
          </div>
        </div>
      `,
      afterHTML: `
        <div class="craft-page craft-kiri">
          <img class="craft-bg-img" src="./assets/hero-kiri-tea.jpg" alt="Glass bottle of amber cold-brew oolong tea on travertine stone in morning sunlight" />
          <div class="craft-wash kiri-wash" aria-hidden="true"></div>
          <div class="craft-shell">
            <nav class="craft-nav" aria-label="Kiri Tea navigation">
              <span class="craft-wordmark serif-mark">Kiri</span>
              <div class="craft-nav-links">
                <span>${pick('Harvest', '冬茶產季', '冬茶产季')}</span>
                <span>${pick('Brew guide', '品飲指南', '品饮指南')}</span>
                <span>${pick('Stockists', '選物據點', '选物据点')}</span>
                <span>${pick('Journal', '茶園誌', '茶园志')}</span>
              </div>
              <div class="craft-nav-right">
                <span class="craft-quiet-link">${pick('Account', '會員', '会员')}</span>
                <span class="craft-nav-cta kiri-cta">${pick('Reserve bottle', '預訂冬茶', '预订冬茶')}</span>
              </div>
            </nav>
            <div class="craft-hero-grid">
              <div class="craft-copy">
                <h1 class="craft-h1 kiri-h1">${pick('Alishan oolong, steeped cold for seventy-two hours', '阿里山冬片原葉，低溫靜置七十二小時', '阿里山冬片原叶，低温静置七十二小时')}</h1>
                <p class="craft-sub kiri-sub">${pick('Picked by hand at 1,400 meters and drawn slowly through mountain spring water, leaving only floral clarity and zero bitterness.', '手採海拔一千四百公尺高山茶菁，緩慢萃取山泉冷泡，只留下清澈花香與零澀感的尾韻。', '手采海拔一千四百米高山茶青，缓慢萃取山泉冷泡，只留下清澈花香与零涩感的尾韵。')}</p>
                <div class="craft-actions">
                  <span class="craft-btn-primary kiri-btn-p">${pick('Reserve winter harvest', '預訂本季批次', '预订本季批次')}</span>
                  <span class="craft-btn-secondary kiri-btn-s">${pick('Read harvest notes', '閱讀茶園筆記', '阅读茶园笔记')}</span>
                </div>
              </div>
            </div>
            <div class="craft-foot-strip kiri-strip">
              <div class="strip-item"><span class="strip-k">${pick('Elevation', '產區海拔', '产区海拔')}</span><span class="strip-v">1,400 m</span></div>
              <div class="strip-item"><span class="strip-k">${pick('Extraction', '冷萃時間', '冷萃时间')}</span><span class="strip-v">72 hours at 4°C</span></div>
              <div class="strip-item"><span class="strip-k">${pick('Current lot', '本季編號', '本季编号')}</span><span class="strip-v">Batch 014 · 320 bottles</span></div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'kanso-arch',
      index: '02',
      name: 'Kanso Studio',
      shortLabel: pick('02 Kanso', '02 簡素', '02 简素'),
      skillCombo: '/op-dev + /op-growth',
      prompt: pick(
        'Design a marketing landing page for Kanso Studio, a minimalist architectural practice specializing in poured concrete pavilions and coastal residences.',
        '幫極簡建築事務所 Kanso Studio 做一個品牌官網首頁，專做清水模展館與臨海住宅，希望有建築畫冊般的靜謐比例。',
        '帮极简建筑事务所 Kanso Studio 做一个品牌官网首页，专做清水模展馆与临海住宅，希望有建筑画册般的静谧比例。'
      ),
      direction: [
        'Combo: /op-dev (ui) + /op-growth (art + brand)',
        'World: pale alabaster paper (#EEF1F5) + single cobalt blue ink (#1D4ED8)',
        'Hero Moment: monochrome cobalt architectural copperplate engraving right',
        'Stress Test: Logo Swap Test passed, unified ink system, zero corporate clichés'
      ],
      beforeHTML: `
        <div class="slop-page slop-arch">
          <div class="slop-nav">
            <span class="slop-brand"><span class="slop-tile arch-tile">🏗️</span> Kanso Build Pro</span>
            <div class="slop-links">
              <span>Home</span><span>Services</span><span>Portfolio</span>
              <span class="slop-nav-btn arch-nav-btn">📞 Free Quote</span>
            </div>
          </div>
          <div class="slop-hero-center">
            <span class="slop-eyebrow-pill arch-pill">${pick('🏆 #1 TRUSTED ARCHITECTURE FIRM', '🏆 業界第一值得信賴建築設計團隊', '🏆 业界第一值得信赖建筑设计团队')}</span>
            <h1 class="slop-h1 arch-h1">${pick('Build Your Dream Modern Space Today!', '為您打造夢想中的頂級奢華建築空間！', '为您打造梦想中的顶级奢华建筑空间！')}</h1>
            <p class="slop-sub">${pick('We provide end-to-end innovative architectural solutions with world-class quality and customer satisfaction guaranteed!!', '我們提供一站式全方位建築與室內規劃服務，以最高專業品質成就您的美好未來！！', '我们提供一站式全方位建筑与室内规划服务，以最高专业品质成就您的美好未来！！')}</p>
            <div class="slop-cta-row">
              <span class="slop-btn-grad arch-grad">${pick('🚀 Get Free Consultation', '🚀 立即預約免費諮詢', '🚀 立即预约免费咨询')}</span>
              <span class="slop-btn-glass">${pick('📐 View Projects', '📐 查看案例', '📐 查看案例')}</span>
            </div>
            <div class="slop-3cards">
              <div class="slop-card-box"><strong>🏠 Modern Design</strong><span>${pick('Cutting-edge aesthetic excellence', '前衛美學打造非凡品味', '前卫美学打造非凡品味')}</span></div>
              <div class="slop-card-box"><strong>👷 Expert Team</strong><span>${pick('20+ years industry experience', '二十年以上資深專業團隊', '二十年以上资深专业团队')}</span></div>
              <div class="slop-card-box"><strong>💎 Best Value</strong><span>${pick('On-time and on-budget delivery', '如期如質交付最安心選擇', '如期如质交付最安心选择')}</span></div>
            </div>
          </div>
        </div>
      `,
      afterHTML: `
        <div class="craft-page craft-kanso">
          <img class="craft-bg-img" src="./assets/hero-kanso-arch.jpg" alt="Cobalt blue copperplate engraving of a cantilevered concrete pavilion over still coastal water" />
          <div class="craft-wash kanso-wash" aria-hidden="true"></div>
          <div class="craft-shell">
            <nav class="craft-nav kanso-nav" aria-label="Kanso Studio navigation">
              <span class="craft-wordmark kanso-mark">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M2 14V4h14v5H7v5H2z" stroke="currentColor" stroke-width="1.4" />
                </svg>
                Kanso
              </span>
              <div class="craft-nav-links kanso-links">
                <span>${pick('Works', '建築作品', '建筑作品')}</span>
                <span>${pick('Monographs', '作品集冊', '作品集册')}</span>
                <span>${pick('Practice', '事務所', '事务所')}</span>
                <span>${pick('Archive', '圖紙檔案', '图纸档案')}</span>
              </div>
              <div class="craft-nav-right">
                <span class="craft-quiet-link kanso-quiet">${pick('Journal', '札記', '札记')}</span>
                <span class="craft-nav-cta kanso-cta">${pick('Inquire', '委託洽談', '委托洽谈')}</span>
              </div>
            </nav>
            <div class="craft-hero-grid">
              <div class="craft-copy">
                <h1 class="craft-h1 kanso-h1">${pick('Quiet concrete shaped by coastal light', '在海風與斜光之間，構築安靜的清水模', '在海风与斜光之间，构筑安静的清水模')}</h1>
                <p class="craft-sub kanso-sub">${pick('Architectural pavilions and residences cast to weather honestly alongside timber, stone, and shifting afternoon shadow.', '專注清水混凝土展館與臨海住宅，以克制結構與自然光線，讓空間隨時間沉澱出真實肌理。', '专注清水混凝土展馆与临海住宅，以克制结构与自然光线，让空间随时间沉淀出真实肌理。')}</p>
                <div class="craft-actions">
                  <span class="craft-btn-primary kanso-btn-p">${pick('View selected works', '瀏覽精選作品', '浏览精选作品')}</span>
                  <span class="craft-btn-secondary kanso-btn-s">${pick('Request monograph', '索取建築畫冊', '索取建筑画册')}</span>
                </div>
              </div>
            </div>
            <div class="craft-foot-strip kanso-strip">
              <div class="strip-item"><span class="strip-k">${pick('Coordinates', '事務所座標', '事务所坐标')}</span><span class="strip-v">35.6762° N, 139.6503° E</span></div>
              <div class="strip-item"><span class="strip-k">${pick('Completed', '落成實績', '落成实绩')}</span><span class="strip-v">18 built works</span></div>
              <div class="strip-item"><span class="strip-k">${pick('Publication', '年度刊物', '年度刊物')}</span><span class="strip-v">Monograph IV · 2026</span></div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'monolith-optics',
      index: '03',
      name: 'Monolith OT',
      shortLabel: pick('03 Monolith', '03 光學 OT', '03 光学 OT'),
      skillCombo: '/op-dev + /op-biz + /op-growth',
      prompt: pick(
        'Create a flagship product landing page for Monolith, an industrial optical edge sensor that captures factory telemetry with zero PLC impact.',
        '幫工業邊緣光學感測器 Monolith 設計旗艦產品發表頁，主打不影響產線 PLC 的單向高精度監測與 72 小時斷網緩存。',
        '帮工业边缘光学传感器 Monolith 设计旗舰产品发布页，主打不影响产线 PLC 的单向高精度监测与 72 小时断网缓存。'
      ),
      direction: [
        'Combo: /op-dev (ui) + /op-biz (ot-mfg) + /op-growth (art)',
        'World: matte dark graphite (#0C0D10), off-white type, single amber beam (#E5863A)',
        'OT Jargon: Purdue L3.5 DMZ, OPC UA Read-Only, Edge Store-and-Forward, Cpk 1.46',
        'Stress Test: 30-min WAN outage 0 drop · 0.0ms PLC loop jitter'
      ],
      beforeHTML: `
        <div class="slop-page slop-saas">
          <div class="slop-blob b3" aria-hidden="true"></div>
          <div class="slop-blob b4" aria-hidden="true"></div>
          <div class="slop-nav">
            <span class="slop-brand"><span class="slop-tile saas-tile">⚡</span> MonolithAI</span>
            <div class="slop-links">
              <span>Solutions</span><span>AI Engine</span><span>Pricing</span>
              <span class="slop-nav-btn saas-nav-btn">✨ Get Started Free</span>
            </div>
          </div>
          <div class="slop-hero-center">
            <span class="slop-eyebrow-pill saas-pill">${pick('✨ AI-POWERED INDUSTRY 5.0 PLATFORM ✨', '✨ 新世代 AI 賦能智慧工廠 5.0 雲端平台 ✨', '✨ 新世代 AI 赋能智慧工厂 5.0 云端平台 ✨')}</span>
            <h1 class="slop-h1 saas-h1">${pick('Supercharge Your Smart Factory With AI!', '用 AI 全面引爆您的產線效能與未來！', '用 AI 全面引爆您的产线效能与未来！')}</h1>
            <p class="slop-sub">${pick('Unlock 10x productivity with seamless cloud integration, magic predictive insights, and real-time holographic dashboards!!', '一鍵直連雲端解鎖十倍生產力，全自動魔法預測洞察，立即邁向無人智慧製造新紀元！！', '一键直连云端解锁十倍生产力，全自动魔法预测洞察，立即迈向无人智慧制造新纪元！！')}</p>
            <div class="slop-cta-row">
              <span class="slop-btn-grad saas-grad">${pick('🚀 Start Free Trial', '🚀 免費開始體驗', '🚀 免费开始体验')}</span>
              <span class="slop-btn-glass">${pick('🎬 Watch AI Demo', '🎬 觀看產品演示', '🎬 观看产品演示')}</span>
            </div>
            <div class="slop-3cards">
              <div class="slop-card-box glow-box"><strong>🤖 Smart AI</strong><span>${pick('Autonomous factory optimization', '全方位自動化智慧決策', '全方位自动化智慧决策')}</span></div>
              <div class="slop-card-box glow-box"><strong>☁️ Cloud Sync</strong><span>${pick('Direct PLC cloud connection', '機台秒連雲端零門檻', '机台秒连云端零门槛')}</span></div>
              <div class="slop-card-box glow-box"><strong>📈 10x ROI</strong><span>${pick('Trusted by 10,000+ factories', '全球萬間工廠一致首選', '全球万间工厂一致首选')}</span></div>
            </div>
          </div>
        </div>
      `,
      afterHTML: `
        <div class="craft-page craft-monolith">
          <img class="craft-bg-img" src="./assets/hero-monolith-optics.jpg" alt="Matte black CNC anodized aluminum industrial sensor beside an optical glass prism refracting a warm amber light beam" />
          <div class="craft-wash mono-wash" aria-hidden="true"></div>
          <div class="craft-shell">
            <nav class="craft-nav mono-nav" aria-label="Monolith navigation">
              <span class="craft-wordmark mono-mark">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" stroke-width="1.4" />
                  <circle cx="8" cy="8" r="2.2" fill="#E5863A" />
                </svg>
                Monolith
              </span>
              <div class="craft-nav-links mono-links">
                <span>${pick('Hardware', '硬體規格', '硬件规格')}</span>
                <span>${pick('Purdue L3.5', '隔離架構', '隔离架构')}</span>
                <span>${pick('Benchmarks', '壓測實證', '压测实证')}</span>
                <span>${pick('Docs', '技術文件', '技术文档')}</span>
              </div>
              <div class="craft-nav-right">
                <span class="craft-quiet-link mono-quiet">${pick('Sign in', '登入', '登录')}</span>
                <span class="craft-nav-cta mono-cta">${pick('Request kit', '申請樣機', '申请样机')}</span>
              </div>
            </nav>
            <div class="craft-hero-grid">
              <div class="craft-copy">
                <h1 class="craft-h1 mono-h1">${pick('Factory telemetry that never touches your PLC', '不干擾產線半毫秒的工業邊緣光學監測', '不干扰产线半毫秒的工业边缘光学监测')}</h1>
                <p class="craft-sub mono-sub">${pick('Unidirectional optical-grade capture with 72-hour local ring buffering. Engineered for production lines where one millisecond of jitter costs a shift.', '單向只讀隔離採集搭配 72 小時邊緣斷網續傳。專為零容忍停機與高精度製程打造的硬體級感測模組。', '单向只读隔离采集搭配 72 小时边缘断网续传。专为零容忍停机与高精度制程打造的硬件级传感模块。')}</p>
                <div class="craft-actions">
                  <span class="craft-btn-primary mono-btn-p">${pick('Request evaluation kit', '申請現場評估樣機', '申请现场评估样机')}</span>
                  <span class="craft-btn-secondary mono-btn-s">${pick('Read Purdue L3.5 spec', '檢視隔離架構規格', '查看隔离架构规格')}</span>
                </div>
              </div>
            </div>
            <div class="craft-foot-strip mono-strip">
              <div class="strip-item"><span class="strip-k"><i class="live-amber" aria-hidden="true"></i>${pick('Isolation', '安全邊界', '安全边界')}</span><span class="strip-v">OPC UA Read-Only</span></div>
              <div class="strip-item"><span class="strip-k">${pick('PLC impact', '節拍干擾', '节拍干扰')}</span><span class="strip-v">0.0 ms jitter</span></div>
              <div class="strip-item"><span class="strip-k">${pick('Offline buffer', '斷網緩存', '断网缓存')}</span><span class="strip-v">72h zero-drop ring</span></div>
              <div class="strip-item"><span class="strip-k">${pick('Verified Cpk', '實測製程能力', '实测制程能力')}</span><span class="strip-v">1.46 across 14 lines</span></div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'aegis-legal',
      index: '04',
      name: 'Aegis Legal',
      shortLabel: pick('04 Aegis', '04 法務', '04 法务'),
      skillCombo: '/op-dev + /op-org + /op-biz',
      prompt: pick(
        'Build a landing page for Aegis, a contract review platform that catches uncapped liability, infinite acceptance clauses, and IP leaks before signing.',
        '幫企業合約審閱平台 Aegis 做首頁，主打簽約前自動抓出無上限賠償、霸王驗收條款與既有 IP 外流，視覺要沉穩有權威感。',
        '帮企业合同审阅平台 Aegis 做首页，主打签约前自动抓出无上限赔偿、霸王验收条款与既有 IP 外流，视觉要沉稳有权威感。'
      ),
      direction: [
        'Combo: /op-dev (ui) + /op-org (legal) + /op-biz (fin)',
        'World: warm ivory cotton bond (#F6F3EC), forest-green marble (#143228), brushed brass',
        'Legal Jargon: Deemed Acceptance, Liability Cap, Background vs. Foreground IP',
        'Stress Test: Worst-case financial exposure & paste-ready redline proof upfront'
      ],
      beforeHTML: `
        <div class="slop-page slop-legal">
          <div class="slop-blob b1" aria-hidden="true"></div>
          <div class="slop-nav">
            <span class="slop-brand"><span class="slop-tile legal-tile">⚖️</span> LawBot AI Pro</span>
            <div class="slop-links">
              <span>AI Lawyer</span><span>Templates</span><span>Pricing</span>
              <span class="slop-nav-btn legal-nav-btn">✨ Scan Free</span>
            </div>
          </div>
          <div class="slop-hero-center">
            <span class="slop-eyebrow-pill">${pick('⚖️ #1 AI LEGAL ASSISTANT REVOLUTION ⚖️', '⚖️ 全新劃時代 AI 魔法法務助手 ⚖️', '⚖️ 全新划时代 AI 魔法法务助手 ⚖️')}</span>
            <h1 class="slop-h1 arch-h1">${pick('Review Any Contract In 1 Click With AI!', '一鍵 AI 智慧秒審合約，輕鬆搞定法律大小事！', '一键 AI 智慧秒审合同，轻松搞定法律大小事！')}</h1>
            <p class="slop-sub">${pick('Save thousands on lawyers with our magic instant legal AI! Seamless compliance and total peace of mind for every business!!', '再也不用花大錢請律師！全自動法務賦能，給您全方位零煩惱的安心簽約體驗！！', '再也不用花大钱请律师！全自动法务赋能，给您全方位零烦恼的安心签约体验！！')}</p>
            <div class="slop-cta-row">
              <span class="slop-btn-grad arch-grad">${pick('🚀 Upload PDF Now', '🚀 立即免費上傳合約', '🚀 立即免费上传合同')}</span>
              <span class="slop-btn-glass">${pick('⭐ 50,000+ Contracts', '⭐ 五萬份合約實證', '⭐ 五万份合同实证')}</span>
            </div>
            <div class="slop-3cards">
              <div class="slop-card-box"><strong>🤖 Instant AI</strong><span>${pick('Checks payment and NDA clauses', '快速提醒注意付款與保密條款', '快速提醒注意付款与保密条款')}</span></div>
              <div class="slop-card-box"><strong>⚡ 100x Faster</strong><span>${pick('No more boring legal jargon', '告別繁雜法律條文輕鬆讀懂', '告别繁杂法律条文轻松读懂')}</span></div>
              <div class="slop-card-box"><strong>🔒 100% Safe</strong><span>${pick('Enterprise-grade AI security', '軍規級雲端安全加密防護', '军规级云端安全加密防护')}</span></div>
            </div>
          </div>
        </div>
      `,
      afterHTML: `
        <div class="craft-page craft-aegis">
          <img class="craft-bg-img" src="./assets/hero-aegis-legal.jpg" alt="Dark forest green marble paperweight and brushed brass fountain pen on heavy ivory cotton paper" />
          <div class="craft-wash aegis-wash" aria-hidden="true"></div>
          <div class="craft-shell">
            <nav class="craft-nav aegis-nav" aria-label="Aegis Legal navigation">
              <span class="craft-wordmark serif-mark aegis-mark">Aegis</span>
              <div class="craft-nav-links aegis-links">
                <span>${pick('Redline engine', '紅線審查', '红线审查')}</span>
                <span>${pick('Clause library', '條款紅線庫', '条款红线库')}</span>
                <span>${pick('Exposure model', '財損試算', '财损试算')}</span>
                <span>${pick('Security', '資安合規', '安全合规')}</span>
              </div>
              <div class="craft-nav-right">
                <span class="craft-quiet-link aegis-quiet">${pick('Sign in', '登入', '登录')}</span>
                <span class="craft-nav-cta aegis-cta">${pick('Review draft', '上傳審約', '上传审约')}</span>
              </div>
            </nav>
            <div class="craft-hero-grid">
              <div class="craft-copy">
                <h1 class="craft-h1 aegis-h1">${pick('Catch uncapped liability before the ink dries', '在落筆簽約之前，先鎖死賠償上限與驗收陷阱', '在落笔签约之前，先锁死赔偿上限与验收陷阱')}</h1>
                <p class="craft-sub aegis-sub">${pick('Cross-checks definitions, indemnity carve-outs, and acceptance triggers across every vendor agreement — returning paste-ready redlines and worst-case exposure.', '交叉比對定義條款、間接損害排除與視為驗收期限，逐條產出可直接發給對方的紅線修訂文與最壞財損試算。', '交叉比对定义条款、间接损害排除与视为验收期限，逐条产出可直接发给对方的红线修订文与最坏财损试算。')}</p>
                <div class="craft-actions">
                  <span class="craft-btn-primary aegis-btn-p">${pick('Upload agreement for redline', '上傳草案產生紅線', '上传草案生成红线')}</span>
                  <span class="craft-btn-secondary aegis-btn-s">${pick('Inspect sample redline', '檢視紅線範例', '查看红线示例')}</span>
                </div>
              </div>
            </div>
            <div class="craft-foot-strip aegis-strip">
              <div class="strip-item"><span class="strip-k">${pick('Acceptance guard', '驗收護欄', '验收护栏')}</span><span class="strip-v">10-day Deemed Acceptance</span></div>
              <div class="strip-item"><span class="strip-k">${pick('Liability cap', '責任上限', '责任上限')}</span><span class="strip-v">100% fees paid</span></div>
              <div class="strip-item"><span class="strip-k">${pick('IP boundary', '智財隔離', '知产隔离')}</span><span class="strip-v">Background IP carved out</span></div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'verdant-esg',
      index: '05',
      name: 'Verdant ESG',
      shortLabel: pick('05 Verdant', '05 碳盤查', '05 碳盘查'),
      skillCombo: '/op-dev + /op-data + /op-biz',
      prompt: pick(
        'Build a landing page for Verdant, an ISO 14064-1 and EU CBAM carbon ledger built on a Lakehouse pipeline with raw invoice traceability.',
        '幫歐盟 CBAM 與 ISO 14064-1 企業碳排數據湖平台 Verdant 做首頁，強調從原始電費單到第三方查證零漂綠、可追溯。',
        '帮欧盟 CBAM 与 ISO 14064-1 企业碳排数据湖平台 Verdant 做首页，强调从原始电费单到第三方查证零漂绿、可追溯。'
      ),
      direction: [
        'Combo: /op-dev (ui) + /op-data (etl + lake) + /op-biz (esg)',
        'World: Nordic pale mineral mist (#F2F5F2), deep forest slate (#16241D), moss green (#1E5C3E)',
        'ESG + Data Jargon: ISO 14064-1 Scope 1/2/3, EU CBAM, Medallion Lineage, AR6 Factors',
        'Stress Test: Zero greenwashing slogans · 3× idempotent pipeline rerun parity'
      ],
      beforeHTML: `
        <div class="slop-page slop-esg">
          <div class="slop-blob b2" aria-hidden="true"></div>
          <div class="slop-nav">
            <span class="slop-brand"><span class="slop-tile esg-tile">🌱</span> EcoGreen AI</span>
            <div class="slop-links">
              <span>Planet</span><span>Zero Carbon</span><span>Pricing</span>
              <span class="slop-nav-btn esg-nav-btn">🌍 Go Green Now</span>
            </div>
          </div>
          <div class="slop-hero-center">
            <span class="slop-eyebrow-pill">${pick('🌿 SAVE THE PLANET WITH GREEN AI 🌿', '🌿 攜手綠色 AI 共創零碳美好未來 🌿', '🌿 携手绿色 AI 共创零碳美好未来 🌿')}</span>
            <h1 class="slop-h1 esg-h1">${pick('Achieve Instant Net-Zero Today!', '一鍵達成企業碳中和，點亮地球永續願景！', '一键达成企业碳中和，点亮地球永续愿景！')}</h1>
            <p class="slop-sub">${pick('Empower your sustainability journey with seamless eco-friendly AI reports and instant green badges for all your stakeholders!!', '全自動產出溫馨永續宣言與環保徽章，輕鬆展現企業愛護地球的綠色承諾！！', '全自动产出温馨永续宣言与环保徽章，轻松展现企业爱护地球的绿色承诺！！')}</p>
            <div class="slop-cta-row">
              <span class="slop-btn-grad esg-grad">${pick('🌱 Get Net-Zero Badge', '🌱 免費領取減碳徽章', '🌱 免费领取减碳徽章')}</span>
              <span class="slop-btn-glass">${pick('✨ Learn More', '✨ 了解更多', '✨ 了解更多')}</span>
            </div>
            <div class="slop-3cards">
              <div class="slop-card-box"><strong>🌍 Eco Vision</strong><span>${pick('Inspiring sustainability statements', '為您撰寫動人綠色環保願景', '为您撰写动人绿色环保愿景')}</span></div>
              <div class="slop-card-box"><strong>♻️ Offset Credits</strong><span>${pick('Instant cheap carbon offsets', '一鍵購買碳權快速宣稱零碳', '一键购买碳权快速宣称零碳')}</span></div>
              <div class="slop-card-box"><strong>🌟 Green Brand</strong><span>${pick('Boost ESG brand reputation', '立即拉高品牌環保友善形象', '立即拉高品牌环保友善形象')}</span></div>
            </div>
          </div>
        </div>
      `,
      afterHTML: `
        <div class="craft-page craft-verdant">
          <img class="craft-bg-img" src="./assets/hero-verdant-esg.jpg" alt="Clear borosilicate glass specimen cloche with Nordic moss fern on pale limestone plinth" />
          <div class="craft-wash verdant-wash" aria-hidden="true"></div>
          <div class="craft-shell">
            <nav class="craft-nav verdant-nav" aria-label="Verdant ESG navigation">
              <span class="craft-wordmark serif-mark verdant-mark">Verdant</span>
              <div class="craft-nav-links verdant-links">
                <span>${pick('ISO 14064-1', '組織盤查', '组织盘查')}</span>
                <span>${pick('EU CBAM', '歐盟碳關稅', '欧盟碳关税')}</span>
                <span>${pick('Data lineage', '資料血緣', '数据血缘')}</span>
                <span>${pick('Audit pack', '查證清冊', '查证清册')}</span>
              </div>
              <div class="craft-nav-right">
                <span class="craft-quiet-link verdant-quiet">${pick('Methodology', '方法學', '方法学')}</span>
                <span class="craft-nav-cta verdant-cta">${pick('Start inventory', '建立盤查清冊', '建立盘查清册')}</span>
              </div>
            </nav>
            <div class="craft-hero-grid">
              <div class="craft-copy">
                <h1 class="craft-h1 verdant-h1">${pick('Carbon inventories built for third-party auditors', '為第三方查證官打造的可溯源碳排清冊', '为第三方查证官打造的可溯源碳排清册')}</h1>
                <p class="craft-sub verdant-sub">${pick('Ingest utility bills, weighbridge logs, and ERP activity data through an idempotent Medallion pipeline — every Scope 1, 2, and 3 figure tied to its source invoice and factor year.', '透過冪等 Medallion 資料管線整合電費單、磅單與 ERP 活動數據，讓每一筆 Scope 1/2/3 排放量都綁定原始憑證與 AR6 係數出處。', '通过幂等 Medallion 数据管线整合电费单、磅单与 ERP 活动数据，让每一笔 Scope 1/2/3 排放量都绑定原始凭证与 AR6 系数出处。')}</p>
                <div class="craft-actions">
                  <span class="craft-btn-primary verdant-btn-p">${pick('Open CBAM ledger', '開啟 CBAM 盤查表', '打开 CBAM 盘查表')}</span>
                  <span class="craft-btn-secondary verdant-btn-s">${pick('Inspect audit trail', '檢視佐證鏈範例', '查看佐证链示例')}</span>
                </div>
              </div>
            </div>
            <div class="craft-foot-strip verdant-strip">
              <div class="strip-item"><span class="strip-k">${pick('Standard', '盤查標準', '盘查标准')}</span><span class="strip-v">ISO 14064-1 · EU CBAM</span></div>
              <div class="strip-item"><span class="strip-k">${pick('Scope 2', '雙重報告', '双重报告')}</span><span class="strip-v">Market &amp; Location-based</span></div>
              <div class="strip-item"><span class="strip-k">${pick('Pipeline parity', '管線冪等性', '管线幂等性')}</span><span class="strip-v">3× rerun · 0.0% drift</span></div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: 'meridien-fin',
      index: '06',
      name: 'Meridien',
      shortLabel: pick('06 Meridien', '06 財務 BI', '06 财务 BI'),
      skillCombo: '/op-dev + /op-biz + /op-data',
      prompt: pick(
        'Create a flagship landing page for Meridien, an executive financial modeling and BI treasury workspace that stress-tests runway and unifies department revenue.',
        '幫高管財務建模與統一營收 BI 駕駛艙 Meridien 設計官網首頁，主打 6 折保守現金流壓測與單一語意層營收口徑。',
        '帮高管财务建模与统一营收 BI 驾驶舱 Meridien 设计官网首页，主打 6 折保守现金流压测与单一语义层营收口径。'
      ),
      direction: [
        'Combo: /op-dev (ui) + /op-biz (fin + ppt) + /op-data (bi)',
        'World: warm Swiss basalt charcoal (#141312), brushed titanium, warm bronze (#C98A4B)',
        'Fin + BI Jargon: CAC Payback, Bear/Base/Bull Sensitivity, Semantic Metric Layer',
        'Stress Test: 40% revenue haircut runway floor · Finance & Sales 100% KPI parity'
      ],
      beforeHTML: `
        <div class="slop-page slop-fin">
          <div class="slop-blob b3" aria-hidden="true"></div>
          <div class="slop-blob b1" aria-hidden="true"></div>
          <div class="slop-nav">
            <span class="slop-brand"><span class="slop-tile saas-tile">💰</span> FinRocket AI</span>
            <div class="slop-links">
              <span>AI CFO</span><span>Crypto</span><span>Pricing</span>
              <span class="slop-nav-btn">🚀 Boost Profit</span>
            </div>
          </div>
          <div class="slop-hero-center">
            <span class="slop-eyebrow-pill saas-pill">${pick('💎 NEXT-GEN AI CFO WEALTH ENGINE 💎', '💎 劃時代 AI 財務長暴富引擎 💎', '💎 划时代 AI 财务长暴富引擎 💎')}</span>
            <h1 class="slop-h1">${pick('10x Your Revenue Forecast Automatically!', '讓 AI 幫您自動翻倍營收與無限成長！', '让 AI 帮您自动翻倍营收与无限成长！')}</h1>
            <p class="slop-sub">${pick('Revolutionize corporate finance with magic bullish projections and stunning rainbow charts loved by 50,000+ hypergrowth startups!!', '一鍵產出超樂觀營收成長曲線與炫彩圖表，全球五萬家獨角獸一致好評推薦！！', '一键产出超乐观营收成长曲线与炫彩图表，全球五万家独角兽一致好评推荐！！')}</p>
            <div class="slop-cta-row">
              <span class="slop-btn-grad">${pick('🔥 Unlock AI CFO Now', '🔥 立即解鎖 AI 財務長', '🔥 立即解锁 AI 财务长')}</span>
              <span class="slop-btn-glass">${pick('📈 See Magic Charts', '📈 觀看炫彩圖表', '📈 观看炫彩图表')}</span>
            </div>
            <div class="slop-3cards">
              <div class="slop-card-box glow-box"><strong>🚀 Hockey Stick</strong><span>${pick('Instant bullish growth decks', '秒生完美曲棍球棒成長簡報', '秒生完美曲棍球棒成长汇报')}</span></div>
              <div class="slop-card-box glow-box"><strong>✨ Auto KPIs</strong><span>${pick('Custom numbers per team', '各部門自由定義喜愛口徑', '各部门自由定义喜爱口径')}</span></div>
              <div class="slop-card-box glow-box"><strong>🏆 50k+ CFOs</strong><span>${pick('Rated 5 stars worldwide', '全球五星評價一致推薦', '全球五星评价一致推荐')}</span></div>
            </div>
          </div>
        </div>
      `,
      afterHTML: `
        <div class="craft-page craft-meridien">
          <img class="craft-bg-img" src="./assets/hero-meridien-fin.jpg" alt="Two blank matte obsidian titanium treasury cards beside a brushed warm-bronze geometric cube on dark basalt" />
          <div class="craft-wash meridien-wash" aria-hidden="true"></div>
          <div class="craft-shell">
            <nav class="craft-nav meridien-nav" aria-label="Meridien navigation">
              <span class="craft-wordmark serif-mark meridien-mark">Meridien</span>
              <div class="craft-nav-links meridien-links">
                <span>${pick('Scenarios', '三情境壓測', '三情境压测')}</span>
                <span>${pick('Semantic BI', '統一語意層', '统一语义层')}</span>
                <span>${pick('Board packs', '董事會提案', '董事会提案')}</span>
                <span>${pick('Security', '稽核權限', '审计权限')}</span>
              </div>
              <div class="craft-nav-right">
                <span class="craft-quiet-link meridien-quiet">${pick('Sign in', '登入', '登录')}</span>
                <span class="craft-nav-cta meridien-cta">${pick('Request access', '預約演示', '预约演示')}</span>
              </div>
            </nav>
            <div class="craft-hero-grid">
              <div class="craft-copy">
                <h1 class="craft-h1 meridien-h1">${pick('Board-ready cash models that survive a 40% haircut', '經得起效益打六折拷問的董事會財務與 BI 帳本', '经得起效益打六折拷问的董事会财务与 BI 账本')}</h1>
                <p class="craft-sub meridien-sub">${pick('Lock Finance and Sales onto one semantic metric layer, model Base/Bull/Bear payback upfront, and pinpoint the single variable that drains runway before the board asks.', '將財務與業務鎖死在同一語意層口徑，自動展開保守／基準／樂觀回收期，在董事會提問前先標出最危險的斷鏈變數。', '将财务与业务锁死在同一语义层口径，自动展开保守／基准／乐观回收期，在董事会提问前先标出最危险的断链变量。')}</p>
                <div class="craft-actions">
                  <span class="craft-btn-primary meridien-btn-p">${pick('Open live Bear/Base model', '開啟保守／基準模型', '打开保守／基准模型')}</span>
                  <span class="craft-btn-secondary meridien-btn-s">${pick('Read metric spec', '檢視單一口徑規範', '查看单一口径规范')}</span>
                </div>
              </div>
            </div>
            <div class="craft-foot-strip meridien-strip">
              <div class="strip-item"><span class="strip-k">${pick('CAC payback', '獲客回收期', '获客回收期')}</span><span class="strip-v">11.2 months</span></div>
              <div class="strip-item"><span class="strip-k">${pick('60% Bear IRR', '六折保守 IRR', '六折保守 IRR')}</span><span class="strip-v">24.0% verified</span></div>
              <div class="strip-item"><span class="strip-k">${pick('Runway floor', '現金安全底線', '现金安全底线')}</span><span class="strip-v">18 months cash</span></div>
              <div class="strip-item"><span class="strip-k">${pick('KPI parity', '跨部門口徑', '跨部门口径')}</span><span class="strip-v">Finance = Sales 100%</span></div>
            </div>
          </div>
        </div>
      `
    }
  ];
}
