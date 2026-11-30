/**
 * 网站字体相关配置
 *
 */
module.exports = {
  // START ************网站字体*****************
  // ['font-serif','font-sans'] 两种可选，分别是衬线和无衬线: 参考 https://www.jianshu.com/p/55e410bd2115
  // 后面空格隔开的font-light的字体粗细，留空是默认粗细；参考 https://www.tailwindcss.cn/docs/font-weight
  FONT_STYLE: process.env.NEXT_PUBLIC_FONT_STYLE || 'font-sans font-light',
  // 字体CSS 例如 https://npm.elemecdn.com/lxgw-wenkai-webfont@1.6.0/style.css
  // Site uses FONT_STYLE font-sans; drop unused Bitter / Noto Serif SC
  // (~446KB combined). Keep one weight of Noto Sans SC as a CJK fallback
  // behind PingFang / YaHei, with font-display=swap.
  // Full family (unicode-range split, many woff2 files) is lazy-loaded after
  // idle. First paint uses FONT_SUBSET_TEXT only (homepage + chrome + locales).
  FONT_URL: [
    'https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300&display=swap'
  ],
  FONT_SUBSET_TEXT: " !'(),-./0123456789:ABCDEFGHIKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz{|}ÀÖçéêöüğİıŞş—’⃣✨、。あいえおかがくこさしすせそただつてでなにのはまみめらりるれをんアイェオカクグゲコゴサシジスセタッテデトドナバパビピフブペホマムメョラリルロワンー一上下中为主之习了事于互交产享人以们件位低体作你使例供便信個偶免入公共关具典内出击分切列到制刻前力加务助势区升协協博卡及发取可台合后启告和品問回地址場声处复外多天好始字存学完官实客容密察导封尋導工巧已布帮平建开式归录微心您情意感成我战戻手才扫找技持换採接推提搜摘支政数整文新方於日时明是智更替最月有服本术来析果查标格案档検槛標模權次欢此每水沒没注洞流浅深港湾灵点無然片用登的目直相看知码碼社私站章端策签简箱篇籤类索細終結統網繁线结统网美群者联能至航色荐获营落著處表製複要覧角解触訂計記訪許註詳誌語誤読請議计订讨让议讯许论访评试详误请读调谢責購资趋転載輸轉转载输迎近返送逛連道違邮部郵采量錄錯鎖钟链销锁错长開関閱閲關门闭问闻阅降除随隐電需面頁頂項類页顶频题首香验️！，🌏🎉👏",
  // 无衬线字体 例如'"LXGW WenKai"'
  FONT_SANS: [
    // '"LXGW WenKai"',
    '"PingFang SC"',
    '-apple-system',
    'BlinkMacSystemFont',
    '"Hiragino Sans GB"',
    '"Microsoft YaHei"',
    '"Segoe UI Emoji"',
    '"Segoe UI Symbol"',
    '"Segoe UI"',
    '"Noto Sans SC"',
    'HarmonyOS_Regular',
    '"Helvetica Neue"',
    'Helvetica',
    '"Source Han Sans SC"',
    'Arial',
    'sans-serif',
    '"Apple Color Emoji"'
  ],
  // 衬线字体 例如'"LXGW WenKai"'
  FONT_SERIF: [
    // '"LXGW WenKai"',
    'Bitter',
    '"Noto Serif SC"',
    'SimSun',
    '"Times New Roman"',
    'Times',
    'serif',
    '"Segoe UI Emoji"',
    '"Segoe UI Symbol"',
    '"Apple Color Emoji"'
  ],
  FONT_AWESOME:
    process.env.NEXT_PUBLIC_FONT_AWESOME_PATH ||
    '/fa/css/all.min.css?v=20261129' // 自托管 Font Awesome 6.4.0 子集（只含本站用到的图标，见 scripts/fa-subset.py）；原地址 https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css ； font-awesome 字体图标地址; 可选 /css/all.min.css ， https://lf9-cdn-tos.bytecdntp.com/cdn/expire-1-M/font-awesome/6.0.0/css/all.min.css

  // END ************网站字体*****************
}
