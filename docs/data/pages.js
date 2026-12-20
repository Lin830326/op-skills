/**
 * OP Skills — 3 個風格截然不同的滿版精品行銷落地頁（Before 素顏 AI 模板 vs. After /op-dev 完妝大片）
 * 支援 EN（預設）/ 繁體中文 / 简体中文 三語切換。
 */

export const DOCK_UI = {
  en: {
    pageTitle: 'OP Skills — Unslopped Full-Bleed Marketing Showcase',
    beforePill: 'Without skill',
    afterPill: 'With /op-dev + /op-growth',
    modeBefore: 'Before',
    modeSplit: 'Half-face',
    modeAfter: 'After',
    wipePlay: 'Play',
    wipePause: 'Pause',
    inspect: 'Prompt',
    modalClose: 'Close',
    modalTitle: 'Same plain-language prompt, two completely different worlds',
    modalPromptLabel: 'Input given to both sides',
    modalDirectionLabel: 'Direction & /op-dev + /op-growth triggers applied',
    modalCredit: 'Visual craft discipline informed by unslop (@heydamir, CC BY 4.0) + OP Skills /op-dev.'
  },
  'zh-TW': {
    pageTitle: 'OP Skills — 全螢幕滿版行銷頁半臉前後對照',
    beforePill: '沒用 Skill',
    afterPill: '掛上 /op-dev + /op-growth',
    modeBefore: '看素顏',
    modeSplit: '半臉對照',
    modeAfter: '看完妝',
    wipePlay: '播放',
    wipePause: '暫停',
    inspect: '看 Prompt',
    modalClose: '關閉',
    modalTitle: '同一句大白話需求，截然不同的兩種設計檔次',
    modalPromptLabel: '同時交給左右兩邊的原始需求',
    modalDirectionLabel: '右側啟動的 /op-dev + /op-growth 混搭黑話',
    modalCredit: '視覺去模板準則致謝並參考 unslop (@heydamir, CC BY 4.0) 與 OP Skills /op-dev。'
  },
  'zh-CN': {
    pageTitle: 'OP Skills — 全屏满版营销页半脸前后对照',
    beforePill: '没用 Skill',
    afterPill: '挂上 /op-dev + /op-growth',
    modeBefore: '看素颜',
    modeSplit: '半脸对照',
    modeAfter: '看完妆',
    wipePlay: '播放',
    wipePause: '暂停',
    inspect: '看 Prompt',
    modalClose: '关闭',
    modalTitle: '同一句大白话需求，截然不同的两种设计档次',
    modalPromptLabel: '同时交给左右两边的原始需求',
    modalDirectionLabel: '右侧启动的 /op-dev + /op-growth 混搭黑话',
    modalCredit: '视觉去模板准则致谢并参考 unslop (@heydamir, CC BY 4.0) 与 OP Skills /op-dev。'
  }
};

export function getBrandPages(lang) {
  const pick = (en, tw, cn) => (lang === 'zh-TW' ? tw : lang === 'zh-CN' ? cn : en);

  return [
    {
      id: 'kiri-tea',
      index: '01',
      name: 'Kiri Tea',
      shortLabel: pick('01 Kiri Tea', '01 霧山冷萃', '01 雾山冷萃'),
      themeClass: 'scene-kiri',
      prompt: pick(
        'Build a landing page for Kiri, a high-mountain cold-brew oolong tea brand steeped 72 hours from Alishan leaves. Make it feel calm and high-craft.',
        '幫高山冷萃烏龍茶品牌 Kiri 做一個行銷首頁，主打阿里山 1,400m 原葉冷藏 72 小時冰滴，感覺要平靜又有職人質感。',
        '帮高山冷萃乌龙茶品牌 Kiri 做一个营销首页，主打阿里山 1,400m 原叶冷藏 72 小时冰滴，感觉要平静又有匠人质感。'
      ),
      direction: [
        'Character: calm, tactile, sun-warmed',
        'World: warm travertine plaster (#F4EFE6), espresso ink (#1F1A15)',
        'Hero Moment: medium-format daylight bottle photograph, negative space left',
        'Anti-Slop: weight 400 serif, sentence case, zero gradients, zero fake star badges'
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
              <span class="slop-btn-glass">${pick('⭐ 10,000+ Reviews', '⭐ 萬人五星好評', '⭐ 万人五星好评')}</span>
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
      shortLabel: pick('02 Kanso Studio', '02 簡素建築', '02 简素建筑'),
      themeClass: 'scene-kanso',
      prompt: pick(
        'Design a marketing landing page for Kanso Studio, a minimalist architectural practice specializing in poured concrete pavilions and coastal residences.',
        '幫極簡建築事務所 Kanso Studio 做一個品牌官網首頁，專做清水模展館與臨海住宅，希望有建築畫冊般的靜謐比例。',
        '帮极简建筑事务所 Kanso Studio 做一个品牌官网首页，专做清水模展馆与临海住宅，希望有建筑画册般的静谧比例。'
      ),
      direction: [
        'Character: monolithic, measured, literary',
        'World: pale alabaster print paper (#EEF1F5) + single cobalt ink (#1D4ED8)',
        'Hero Moment: monochrome cobalt architectural copperplate engraving right',
        'Anti-Slop: zero multi-color clutter, zero corporate clichés, unified ink language'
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
      name: 'Monolith',
      shortLabel: pick('03 Monolith OT', '03 Monolith 光學', '03 Monolith 光学'),
      themeClass: 'scene-monolith',
      prompt: pick(
        'Create a flagship product landing page for Monolith, an industrial optical edge sensor that captures factory telemetry with zero PLC impact.',
        '幫工業邊緣光學感測器 Monolith 設計旗艦產品發表頁，主打不影響產線 PLC 的單向高精度監測與 72 小時斷網緩存。',
        '帮工业边缘光学传感器 Monolith 设计旗舰产品发布页，主打不影响产线 PLC 的单向高精度监测与 72 小时断网缓存。'
      ),
      direction: [
        'Character: exact, nocturnal, engineered',
        'World: matte dark graphite (#0C0D10), off-white type (#EDEDED), single amber beam (#E5863A)',
        'Hero Moment: CNC anodized aluminum module & optical prism photography right',
        'Anti-Slop: zero neon cyan/purple glow, off-white primary CTA, crisp tabular specs'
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
    }
  ];
}
