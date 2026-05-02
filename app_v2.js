

(function(){
  // Compatibility layer for older Android WebView. Keep this block ES5-only.
  if (!Array.prototype.forEach) Array.prototype.forEach = function(cb, thisArg){ for (var i=0;i<this.length;i++) if (i in this) cb.call(thisArg, this[i], i, this); };
  if (!Array.prototype.map) Array.prototype.map = function(cb, thisArg){ var a=[]; for (var i=0;i<this.length;i++) if (i in this) a.push(cb.call(thisArg, this[i], i, this)); return a; };
  if (!Array.prototype.filter) Array.prototype.filter = function(cb, thisArg){ var a=[]; for (var i=0;i<this.length;i++) if (i in this && cb.call(thisArg, this[i], i, this)) a.push(this[i]); return a; };
  if (!Array.prototype.reduce) Array.prototype.reduce = function(cb, init){ var i=0, acc; if (arguments.length>1) acc=init; else { while (i<this.length && !(i in this)) i++; acc=this[i++]; } for (;i<this.length;i++) if (i in this) acc=cb(acc,this[i],i,this); return acc; };
  if (!Array.prototype.some) Array.prototype.some = function(cb, thisArg){ for (var i=0;i<this.length;i++) if (i in this && cb.call(thisArg,this[i],i,this)) return true; return false; };
  if (!Array.prototype.includes) Array.prototype.includes = function(x){ for (var i=0;i<this.length;i++) if (this[i]===x || (this[i]!==this[i] && x!==x)) return true; return false; };
  if (!String.prototype.startsWith) String.prototype.startsWith = function(s,pos){ pos=pos||0; return String(this).substr(pos, String(s).length)===String(s); };
  if (!String.prototype.includes) String.prototype.includes = function(s,pos){ return String(this).indexOf(String(s), pos||0)!==-1; };
  if (!String.prototype.padStart) String.prototype.padStart = function(len, fill){ var str=String(this); fill=fill==null?' ':String(fill); while(str.length<len) str=fill+str; return str.slice(-len); };
  if (window.NodeList && !NodeList.prototype.forEach) NodeList.prototype.forEach = Array.prototype.forEach;
  if (window.HTMLCollection && !HTMLCollection.prototype.forEach) HTMLCollection.prototype.forEach = Array.prototype.forEach;
  if (window.Element && !Element.prototype.matches) Element.prototype.matches = Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector || function(sel){ var nodes=(this.document||this.ownerDocument).querySelectorAll(sel), i=0; while(nodes[i] && nodes[i]!==this) i++; return !!nodes[i]; };
  if (window.Element && !Element.prototype.closest) Element.prototype.closest = function(sel){ var el=this; while(el && el.nodeType===1){ if(el.matches(sel)) return el; el=el.parentElement||el.parentNode; } return null; };
  if (window.Element && !Element.prototype.remove) Element.prototype.remove = function(){ if(this.parentNode) this.parentNode.removeChild(this); };
  if (!window.requestAnimationFrame) window.requestAnimationFrame = function(cb){ return setTimeout(function(){ cb(+new Date()); },16); };
  if (!window.cancelAnimationFrame) window.cancelAnimationFrame = function(id){ clearTimeout(id); };
  if (!window.Promise) {
    window.Promise = function(fn){
      var state='pending', value, callbacks=[];
      function settle(s,v){ if(state!=='pending') return; state=s; value=v; setTimeout(function(){ for(var i=0;i<callbacks.length;i++) handle(callbacks[i]); callbacks=[]; },0); }
      function resolve(v){ if(v && typeof v.then==='function') return v.then(resolve,reject); settle('fulfilled',v); }
      function reject(e){ settle('rejected',e); }
      function handle(cb){
        if(state==='pending'){ callbacks.push(cb); return; }
        var fn = state==='fulfilled' ? cb.onFulfilled : cb.onRejected;
        if(!fn){ (state==='fulfilled'?cb.resolve:cb.reject)(value); return; }
        try{ cb.resolve(fn(value)); }catch(e){ cb.reject(e); }
      }
      this.then=function(onFulfilled,onRejected){ return new Promise(function(resolve,reject){ handle({onFulfilled:onFulfilled,onRejected:onRejected,resolve:resolve,reject:reject}); }); };
      this.catch=function(onRejected){ return this.then(null,onRejected); };
      try{ fn(resolve,reject); }catch(e){ reject(e); }
    };
    Promise.resolve=function(v){ return new Promise(function(resolve){ resolve(v); }); };
    Promise.reject=function(e){ return new Promise(function(resolve,reject){ reject(e); }); };
  }
  // Old WebView versions may ignore the second force argument of classList.toggle.
  if (window.DOMTokenList && DOMTokenList.prototype && DOMTokenList.prototype.toggle.length < 2) {
    var nativeToggle = DOMTokenList.prototype.toggle;
    DOMTokenList.prototype.toggle = function(token, force){
      if (arguments.length > 1) {
        if (force) { this.add(token); return true; }
        this.remove(token); return false;
      }
      return nativeToggle.call(this, token);
    };
  }
  if (window.Element) {
    var nativeScrollTo = Element.prototype.scrollTo;
    Element.prototype.scrollTo = function(x,y){
      if (typeof x === 'object' && x) { this.scrollLeft = x.left || this.scrollLeft || 0; this.scrollTop = x.top || 0; return; }
      if (nativeScrollTo) return nativeScrollTo.call(this,x,y);
      this.scrollLeft = x || 0; this.scrollTop = y || 0;
    };
  }
})();

var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var $ = function (id) { return document.getElementById(id); };
var todayStr = function () { return new Date().toISOString().slice(0, 10); };
var LS = { entries: 'mjz_entries', cats: 'mjz_cats', incomeCats: 'mjz_income_cats', budget: 'mjz_budget', nick: 'mjz_nick', avatar: 'mjz_avatar', reminder: 'mjz_reminder', theme: 'mjz_theme' };
function readJSON(k, f) { try {
    var v = localStorage.getItem(k);
    return v ? JSON.parse(v) : f;
}
catch (e) {
    return f;
} }
function readNum(k, f) { var n = parseFloat(localStorage.getItem(k)); return isNaN(n) ? f : n; }
var entries = readJSON(LS.entries, []), cats = readJSON(LS.cats, null) || [['餐饮', '🍜'], ['出行', '🚌'], ['购物', '🛍️'], ['日用', '🧻'], ['娱乐', '🎮'], ['医疗', '✚'], ['教育', '🎓'], ['其他', '…'], ['蔬果', '🥬'], ['水果', '🍎'], ['蔬菜', '🥦'], ['肉蛋', '🥩'], ['海鲜', '🐟'], ['饮品', '🧃'], ['咖啡', '☕'], ['早餐', '🍞'], ['住房', '🏠'], ['水电', '💡'], ['通讯', '📱'], ['加油', '⛽'], ['停车', '🅿️'], ['养车', '🚗'], ['快递', '📦'], ['服饰', '👕'], ['美妆', '💄'], ['宠物', '🐶'], ['孩子', '👶'], ['运动', '🏃'], ['电影', '🎬'], ['音乐', '🎧'], ['书籍', '📚'], ['维修', '🧰'], ['人情', '🎁'], ['红包', '🧧'], ['还款', '💳'], ['贷款', '🏦']], incomeCats = readJSON(LS.incomeCats, null) || [['工资', '💴'], ['兼职', '🕘'], ['理财', '📈'], ['礼金', '💌'], ['红包', '🧧'], ['奖金', '🎁'], ['报销', '💳'], ['退款', '↩️'], ['转账', '🏦'], ['其他', '💰']], budget = readNum(LS.budget, 3000), nick = localStorage[LS.nick] || '记账用户', avatar = localStorage[LS.avatar] || '🙂', reminder = readJSON(LS.reminder, { enabled: false, time: '21:00' });
var EXTRA_CATS_MIGRATION_KEY = 'mjz_cat_extra_v2';
if (!localStorage.getItem(EXTRA_CATS_MIGRATION_KEY)) {
    var expenseExtras = [['蔬果', '🥬'], ['水果', '🍎'], ['蔬菜', '🥦'], ['肉蛋', '🥩'], ['海鲜', '🐟'], ['饮品', '🧃'], ['咖啡', '☕'], ['早餐', '🍞'], ['住房', '🏠'], ['水电', '💡'], ['通讯', '📱'], ['加油', '⛽'], ['停车', '🅿️'], ['养车', '🚗'], ['快递', '📦'], ['服饰', '👕'], ['美妆', '💄'], ['宠物', '🐶'], ['孩子', '👶'], ['运动', '🏃'], ['电影', '🎬'], ['音乐', '🎧'], ['书籍', '📚'], ['维修', '🧰'], ['人情', '🎁'], ['红包', '🧧'], ['还款', '💳'], ['贷款', '🏦']];
    var incomeExtras = [['红包', '🧧'], ['奖金', '🎁'], ['报销', '💳'], ['退款', '↩️'], ['转账', '🏦']];
    expenseExtras.forEach(function (c) { if (!cats.some(function (x) { return x && x[0] === c[0]; }))
        cats.push(c); });
    incomeExtras.forEach(function (c) { if (!incomeCats.some(function (x) { return x && x[0] === c[0]; }))
        incomeCats.push(c); });
    localStorage.setItem(EXTRA_CATS_MIGRATION_KEY, '1');
    localStorage.setItem(LS.cats, JSON.stringify(cats));
    localStorage.setItem(LS.incomeCats, JSON.stringify(incomeCats));
}
var billDetailRows = [];
var currentPage = 'home', selectedDate = localStorage.mjz_selectedDate || todayStr(), addType = 'expense', addCat = cats[0], addAmount = '', addDate = todayStr(), editingIndex = null, pendingIndex = null, statPeriod = ['week', 'month', 'year'].includes(localStorage.mjz_stat_period) ? localStorage.mjz_stat_period : 'week', statMetric = localStorage.mjz_stat_metric || 'expense', chartType = localStorage.mjz_chart_type || 'bar', chartTipIndex = -1, billMode = ['year', 'month', 'week', 'day'].includes(localStorage.mjz_bill_mode) ? localStorage.mjz_bill_mode : 'year', manageType = 'expense', reminderHour = '21', reminderMinute = '00', monthCursor = new Date(selectedDate), noteSuggestionsOpen = false, currentTheme = localStorage[LS.theme] || 'orange';
var THEME_LABELS = { orange: '橙色活力', green: '薄荷清新', blue: '海盐蓝', purple: '葡萄紫', sakura: '樱花粉', latte: '奶茶棕', dark: '黑金夜间', minimal: '极简灰白' };
var THEME_PREVIEW = { orange: ['#ff6a00', '#ffb13d', '#fff4e6'], green: ['#12b981', '#8ee6c3', '#f0fff8'], blue: ['#2f80ed', '#56ccf2', '#eff7ff'], purple: ['#7c3aed', '#f0abfc', '#fbf5ff'], sakura: ['#ff6fae', '#ffd1df', '#fff6f9'], latte: ['#9a6a3a', '#e4c39c', '#fff8ef'], dark: ['#f6b453', '#2b2118', '#111318'], minimal: ['#4b5563', '#e5e7eb', '#fafafa'] };
function themeName(k) { return THEME_LABELS[k] || THEME_LABELS.orange; }
function syncFloatingThemeColor() { try {
    var c = (THEME_PREVIEW[currentTheme] && THEME_PREVIEW[currentTheme][0]) || '#12b981';
    if (window.AndroidBridge && AndroidBridge.setFloatingColor)
        AndroidBridge.setFloatingColor(c);
}
catch (e) { } }
function applyTheme(k) { if (!THEME_LABELS[k])
    k = 'orange'; currentTheme = k; Object.keys(THEME_LABELS).forEach(function (x) { document.body.classList.remove('theme-' + x); }); document.body.classList.add('theme-' + k); localStorage[LS.theme] = k; syncFloatingThemeColor(); }
applyTheme(currentTheme);
var lastHaptic = 0;
function haptic(ms) {
    if (ms === void 0) { ms = 45; }
    try {
        var n = Date.now();
        if (n - lastHaptic < 35)
            return;
        lastHaptic = n;
        if (window.AndroidBridge && AndroidBridge.vibrate)
            AndroidBridge.vibrate(ms);
        else if (navigator.vibrate)
            navigator.vibrate(ms);
    }
    catch (e) { }
}
function closestSafe(el, sel) { while (el && el.nodeType !== 1) el = el.parentNode; return el && el.closest ? el.closest(sel) : null; }
document.addEventListener('click', function (e) { if (closestSafe(e.target, 'button,.row,.setting,.cat,.month-cell,.bill-table tbody tr'))
    haptic(45); }, true);
document.addEventListener('contextmenu', function (e) { if (!e.target.closest('input,textarea,.text-box'))
    e.preventDefault(); }, { capture: true });
document.addEventListener('selectstart', function (e) { if (!e.target.closest('input,textarea,.text-box'))
    e.preventDefault(); }, { capture: true });
setTimeout(function () { $('splash').classList.add('hide'); }, 900);
function saveAll() { localStorage[LS.entries] = JSON.stringify(entries); localStorage[LS.cats] = JSON.stringify(cats); localStorage[LS.incomeCats] = JSON.stringify(incomeCats); localStorage[LS.budget] = budget; localStorage[LS.nick] = nick; localStorage[LS.avatar] = avatar; localStorage[LS.reminder] = JSON.stringify(reminder); localStorage[LS.theme] = currentTheme; localStorage.mjz_selectedDate = selectedDate; localStorage.mjz_stat_period = statPeriod; localStorage.mjz_stat_metric = statMetric; localStorage.mjz_chart_type = chartType; localStorage.mjz_bill_mode = billMode; }
function money(v) { var s = Math.abs(Number(v) || 0).toFixed(2); return (v < 0 ? '-' : '') + '¥' + s; }
function yuan(v) { return '¥' + (Number(v) || 0).toFixed(2); }
function plain(v) { return (Number(v) || 0).toFixed(2); }
function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (m) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]); }); }
function ym() { return selectedDate.slice(0, 7); }
function monthTitle(ds) {
    if (ds === void 0) { ds = selectedDate; }
    var _a = ds.slice(0, 7).split('-'), y = _a[0], m = _a[1];
    return "".concat(y, "\u5E74").concat(parseInt(m), "\u6708");
}
function isMonth(e, m) {
    if (m === void 0) { m = ym(); }
    return e.date && e.date.startsWith(m);
}
function exp(list) { return list.filter(function (e) { return e.amount < 0; }).reduce(function (a, e) { return a + Math.abs(e.amount); }, 0); }
function inc(list) { return list.filter(function (e) { return e.amount > 0; }).reduce(function (a, e) { return a + Math.abs(e.amount); }, 0); }
function monthEntries(m) {
    if (m === void 0) { m = ym(); }
    return entries.filter(function (e) { return isMonth(e, m); });
}
function toast(t) { var el = $('toast'); el.textContent = t; el.classList.add('show'); clearTimeout(window.__tt); var ms = String(t || '').length > 24 ? 2800 : 1700; window.__tt = setTimeout(function () { return el.classList.remove('show'); }, ms); }
function appDialog(opts) { opts = opts || {}; return new Promise(function (resolve) { var panel = $('appDialogPanel'), box = $('appDialogBox'), title = $('appDialogTitle'), msg = $('appDialogMessage'), inputWrap = $('appDialogInputWrap'), actions = $('appDialogActions'); if (!panel || !box) {
    resolve(opts.type === 'confirm' ? false : null);
    return;
} window.__appDialogResolve = resolve; window.__appDialogType = opts.type || 'alert'; title.textContent = opts.title || '提示'; msg.textContent = opts.message || ''; msg.style.display = opts.message ? 'block' : 'none'; inputWrap.innerHTML = ''; box.classList.toggle('danger', !!opts.danger); box.classList.toggle('input-mode', opts.type === 'prompt'); if (opts.type === 'prompt') {
    var el_1 = document.createElement(opts.multiline ? 'textarea' : 'input');
    el_1.className = 'app-dialog-input';
    el_1.placeholder = opts.placeholder || '';
    el_1.value = opts.value || '';
    if (!opts.multiline)
        el_1.type = 'text';
    inputWrap.appendChild(el_1);
    setTimeout(function () { el_1.focus(); try {
        el_1.setSelectionRange(el_1.value.length, el_1.value.length);
    }
    catch (e) { } }, 120);
} var cancelText = opts.cancelText || '取消', okText = opts.okText || (opts.type === 'alert' ? '知道了' : '确定'); actions.innerHTML = (opts.type === 'alert' ? '' : "<button class=\"app-dialog-btn ghost\" onclick=\"appDialogCancel()\">".concat(cancelText, "</button>")) + "<button class=\"app-dialog-btn primary\" onclick=\"appDialogOk()\">".concat(okText, "</button>"); panel.classList.add('show'); haptic(25); }); }
function appDialogOk() { var panel = $('appDialogPanel'), type = window.__appDialogType, resolve = window.__appDialogResolve, val = true; if (type === 'prompt') {
    var el = panel && panel.querySelector('.app-dialog-input');
    val = el ? el.value : null;
}
else if (type === 'alert') {
    val = true;
} if (panel)
    panel.classList.remove('show'); window.__appDialogResolve = null; if (resolve)
    resolve(val); }
function appDialogCancel() { var panel = $('appDialogPanel'), type = window.__appDialogType, resolve = window.__appDialogResolve; if (panel)
    panel.classList.remove('show'); window.__appDialogResolve = null; if (resolve)
    resolve(type === 'prompt' ? null : false); }
function appAlert(title, message, opts) { opts = opts || {}; opts.type = 'alert'; opts.title = title || opts.title; opts.message = message || opts.message; return appDialog(opts); }
function appConfirm(title, message, opts) { opts = opts || {}; opts.type = 'confirm'; opts.title = title || opts.title; opts.message = message || opts.message; return appDialog(opts); }
function appPrompt(title, value, opts) { opts = opts || {}; opts.type = 'prompt'; opts.title = title || opts.title; opts.value = value || ''; opts.message = opts.message || ''; return appDialog(opts); }
function maskClose(e, id) { if (e.target.id === id)
    closePanel(id); }
function closePanel(id) { $(id).classList.remove('show'); if (id === 'recordActionPanel') {
    pendingIndex = null;
    clearRecordPress();
    if (currentPage === 'home')
        renderHome();
} }
function go(p) { currentPage = p; var pages = document.querySelectorAll('.page'); for (var i=0;i<pages.length;i++) pages[i].classList.toggle('active', pages[i].id === p); var bs = document.querySelectorAll('.nav [data-go]'); for (var j=0;j<bs.length;j++) bs[j].classList.toggle('on', bs[j].getAttribute('data-go') === p); render(); }
(function bindNav(){ var bs = document.querySelectorAll('.nav [data-go]'); for (var i=0;i<bs.length;i++){ bs[i].onclick = function(){ go(this.getAttribute('data-go')); }; } })();
window.appBack = function () { if ($('appDialogPanel') && $('appDialogPanel').classList.contains('show')) {
    appDialogCancel();
    return true;
} var open = __spreadArray([], document.querySelectorAll('.panel.show,.sheet.show'), true)[0]; if (open) {
    open.classList.remove('show');
    return true;
} if (currentPage !== 'home') {
    go('home');
    return true;
} return false; };
function render() { if (currentPage === 'home')
    renderHome(); if (currentPage === 'chart')
    renderChart(); if (currentPage === 'bill')
    renderBill(); if (currentPage === 'mine')
    renderMine(); scheduleReminder(); }
function renderHome() { var list = monthEntries(), e = exp(list), i = inc(list); var recent = list.slice().sort(function (a, b) { return (b.date + b.time).localeCompare(a.date + a.time); }).slice(0, 20); $('home').innerHTML = "<div class=\"top\"><div><div class=\"logo-title\"><span class=\"logo-mark\">\u26A1</span><div class=\"title\">\u79D2\u8BB0\u8D26</div></div><div class=\"sub\">\u8BB0\u5F55\u6BCF\u4E00\u7B14\u5C0F\u8D26</div></div><button class=\"pill\" onclick=\"openMonthPanel()\">".concat(monthTitle(), " \u25BC</button></div><div class=\"card summary home-summary\"><div class=\"label\">\u672C\u6708\u652F\u51FA</div><div class=\"big\">").concat(yuan(e), "</div><div class=\"summary-grid\"><div><span class=\"label\">\u6536\u5165</span><b>").concat(yuan(i), "</b></div><div><span class=\"label\">\u9884\u7B97\u5269\u4F59</span><b>").concat(money(budget - e), "</b></div><div><span class=\"label\">\u7B14\u6570</span><b>").concat(list.length, "</b></div></div></div><div class=\"card\"><div class=\"top\" style=\"margin:0 0 4px\"><b>\u6700\u8FD1\u8D26\u5355</b><span class=\"sub\">").concat(list.length, " \u7B14</span></div>").concat(recent.length ? recent.map(rowHtml).join('') : '<div class="empty">本月还没有记录，点中间 + 开始记账</div>', "</div>"); }
function recentRowMeta(r) { var d = r.date || '', y = String(new Date().getFullYear()); if (d.startsWith(y + '-'))
    d = d.slice(5); var base = (d + (r.time ? ' ' + r.time : '')).trim(); return base + (r.note ? ' · ' + esc(r.note) : ''); }
function rowHtml(r) { var idx = entries.indexOf(r); var positive = r.amount > 0, selected = idx === pendingIndex; return "<div class=\"row record-row home-record ".concat(selected ? 'selected' : '', "\" onclick=\"return handleRecordClick(event,").concat(idx, ")\" ontouchstart=\"startRecordPress(event,").concat(idx, ")\" ontouchmove=\"moveRecordPress(event)\" ontouchend=\"clearRecordPress()\" ontouchcancel=\"clearRecordPress()\" onmousedown=\"startRecordPress(event,").concat(idx, ")\" onmousemove=\"moveRecordPress(event)\" onmouseup=\"clearRecordPress()\" onmouseleave=\"clearRecordPress()\" oncontextmenu=\"return false\"><div class=\"icon\">").concat(r.icon || '…', "</div><div class=\"row-main\"><div class=\"row-head\"><div class=\"row-title\">").concat(esc(r.name || '其他'), "</div><div class=\"money ").concat(positive ? 'inc' : 'exp', "\">").concat(positive ? '+' : '').concat(money(r.amount), "</div></div><div class=\"row-note\">").concat(recentRowMeta(r), "</div></div></div>"); }
function openMonthPanel() { monthCursor = new Date(selectedDate); $('monthPanel').classList.add('show'); renderMonthPanel(); }
function changeMonthYear(n) { monthCursor.setFullYear(monthCursor.getFullYear() + n); renderMonthPanel(); }
function renderMonthPanel() { var y = monthCursor.getFullYear(); $('monthYearBtn').textContent = y + '年'; var html = ''; for (var m = 1; m <= 12; m++) {
    var key = y + '-' + String(m).padStart(2, '0'), total = exp(monthEntries(key));
    var on = ym() === key;
    html += "<button class=\"month-cell ".concat(on ? 'on' : '', "\" onclick=\"selectMonth('").concat(key, "')\"><b>").concat(m, "\u6708</b><small>").concat(yuan(total), "</small></button>");
} $('monthGrid').innerHTML = html; }
function selectMonth(key) { selectedDate = key + '-01'; saveAll(); closePanel('monthPanel'); render(); }
function isBadText(x) { x = String(x || '').trim(); return !x || x === '0' || x === '0.00' || x === 'undefined' || x === 'null' || /^[-+]?\d+(\.\d+)?$/.test(x); }
function cleanNote(x) { x = String(x || '').trim(); return isBadText(x) ? '' : x; }
function entryName(e) { var n = String(e.name || e.category || e.typeName || '').trim(); return isBadText(n) ? (e.amount > 0 ? '收入' : '其他') : n; }
var recordPressTimer = null, recordPressPoint = null, recordPressOpened = false, recordDetailPressTimer = null, recordDetailPressPoint = null, recordDetailPressOpened = false;
function recordEventPoint(ev) { var t = (ev && ev.touches && ev.touches[0]) || (ev && ev.changedTouches && ev.changedTouches[0]) || ev || {}; return { x: t.clientX || 0, y: t.clientY || 0 }; }
function startRecordPress(ev, i) { clearRecordPress(); recordPressOpened = false; recordPressPoint = recordEventPoint(ev); recordPressTimer = setTimeout(function () { recordPressTimer = null; recordPressOpened = true; openRecordActions(i); }, 520); }
function moveRecordPress(ev) { if (!recordPressPoint)
    return; var p = recordEventPoint(ev), dx = Math.abs(p.x - recordPressPoint.x), dy = Math.abs(p.y - recordPressPoint.y); if (dx > 10 || dy > 10)
    clearRecordPress(); }
function clearRecordPress() { if (recordPressTimer) {
    clearTimeout(recordPressTimer);
    recordPressTimer = null;
} recordPressPoint = null; }
function handleRecordClick(ev, i) { if (recordPressOpened) {
    recordPressOpened = false;
    if (ev) {
        ev.preventDefault();
        ev.stopPropagation();
    }
    return false;
} openRecordActions(i); return true; }
function startRecordDetailPress(ev, i) { clearRecordDetailPress(); recordDetailPressOpened = false; recordDetailPressPoint = recordEventPoint(ev); recordDetailPressTimer = setTimeout(function () { recordDetailPressTimer = null; recordDetailPressOpened = true; viewRecordDetail(i); }, 520); }
function moveRecordDetailPress(ev) { if (!recordDetailPressPoint)
    return; var p = recordEventPoint(ev), dx = Math.abs(p.x - recordDetailPressPoint.x), dy = Math.abs(p.y - recordDetailPressPoint.y); if (dx > 10 || dy > 10)
    clearRecordDetailPress(); }
function clearRecordDetailPress() { if (recordDetailPressTimer) {
    clearTimeout(recordDetailPressTimer);
    recordDetailPressTimer = null;
} recordDetailPressPoint = null; }
function handleRecordDetailClick(ev, i) { if (recordDetailPressOpened) {
    recordDetailPressOpened = false;
    if (ev) {
        ev.preventDefault();
        ev.stopPropagation();
    }
    return false;
} viewRecordDetail(i); return true; }
function openRecordActions(i) { pendingIndex = i; var e = entries[i]; if (!e)
    return; var name = entryName(e), note = cleanNote(e.note), dt = [e.date, e.time].filter(Boolean).join(' '), amount = (e.amount > 0 ? '+' : '') + money(e.amount); $('recordActionSummary').innerHTML = "<b>".concat(esc(name), " ").concat(amount, "</b><span>").concat(esc(dt)).concat(note ? ' · ' + esc(note) : '', "</span>"); if (currentPage === 'home')
    renderHome(); $('recordActionPanel').classList.add('show'); }
function rowHtmlReadonly(r) { var idx = entries.indexOf(r); var positive = r.amount > 0; return "<div class=\"row record-row home-record readonly\" onclick=\"return handleRecordDetailClick(event,".concat(idx, ")\" ontouchstart=\"startRecordDetailPress(event,").concat(idx, ")\" ontouchmove=\"moveRecordDetailPress(event)\" ontouchend=\"clearRecordDetailPress()\" ontouchcancel=\"clearRecordDetailPress()\" onmousedown=\"startRecordDetailPress(event,").concat(idx, ")\" onmousemove=\"moveRecordDetailPress(event)\" onmouseup=\"clearRecordDetailPress()\" onmouseleave=\"clearRecordDetailPress()\" oncontextmenu=\"return false\"><div class=\"icon\">").concat(r.icon || '…', "</div><div class=\"row-main\"><div class=\"row-head\"><div class=\"row-title\">").concat(esc(r.name || '其他'), "</div><div class=\"money ").concat(positive ? 'inc' : 'exp', "\">").concat(positive ? '+' : '').concat(money(r.amount), "</div></div><div class=\"row-note\">").concat(recentRowMeta(r), "</div></div></div>"); }
function viewRecordDetail(i) { var e = entries[i]; if (!e)
    return; var name = entryName(e), note = cleanNote(e.note) || '无', dt = [e.date, e.time].filter(Boolean).join(' ') || '未记录', amount = (e.amount > 0 ? '+' : '') + money(e.amount), type = e.amount > 0 ? '收入' : '支出', icon = e.icon || '…', account = cleanNote(e.account || e.accountName || '') || '默认账户', box = $('recordViewContent'); if (!box) {
    toast("".concat(name, " ").concat(amount));
    return;
} box.innerHTML = "<div class=\"entry-view-card\"><div class=\"entry-view-top\"><div class=\"icon\">".concat(esc(icon), "</div><div class=\"entry-view-title\"><b>").concat(esc(name), "</b><span>").concat(esc(dt), "</span></div><div class=\"entry-view-amount money ").concat(e.amount > 0 ? 'inc' : 'exp', "\">").concat(amount, "</div></div><div class=\"entry-view-rows\"><div class=\"entry-view-row\"><span>\u7C7B\u578B</span><span>").concat(type, "</span></div><div class=\"entry-view-row\"><span>\u91D1\u989D</span><span>").concat(amount, "</span></div><div class=\"entry-view-row\"><span>\u5206\u7C7B</span><span>").concat(esc(name), "</span></div><div class=\"entry-view-row\"><span>\u65F6\u95F4</span><span>").concat(esc(dt), "</span></div><div class=\"entry-view-row\"><span>\u5907\u6CE8</span><span>").concat(esc(note), "</span></div><div class=\"entry-view-row\"><span>\u8D26\u6237</span><span>").concat(esc(account), "</span></div></div></div>"); $('recordViewPanel').classList.add('show'); haptic(25); }
function editPendingRecord() { var i = pendingIndex; closePanel('recordActionPanel'); if (i !== null)
    editRecord(i); }
function deletePendingRecord() { var i = pendingIndex, e = entries[i]; if (!e) {
    closePanel('recordActionPanel');
    return;
} entries.splice(i, 1); pendingIndex = null; closePanel('recordActionPanel'); saveAll(); render(); toast('已删除'); }
function editRecord(i) { var e = entries[i]; editingIndex = i; addType = e.amount < 0 ? 'expense' : 'income'; addCat = [e.name, e.icon]; addAmount = String(Math.abs(e.amount)); addDate = e.date || todayStr(); $('noteInput').value = e.note || ''; openAdd(true); }
function deleteRecord(i) {
    return __awaiter(this, void 0, void 0, function () { return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, appConfirm('确认删除', '确认删除这条记录？', { danger: true, okText: '删除' })];
            case 1:
                if (_a.sent()) {
                    entries.splice(i, 1);
                    saveAll();
                    render();
                    toast('已删除');
                }
                return [2 /*return*/];
        }
    }); });
}
function openAdd(edit) {
    if (edit === void 0) { edit = false; }
    noteSuggestionsOpen = false;
    if (!edit) {
        editingIndex = null;
        addType = 'expense';
        addCat = cats[0];
        addAmount = '';
        addDate = todayStr();
        $('noteInput').value = '';
    }
    $('addSheet').classList.add('show');
    setAddType(addType);
    renderAmount();
    renderKeypad();
    renderNoteSuggestions();
}
function closeAdd() { noteSuggestionsOpen = false; renderNoteSuggestions(); $('addSheet').classList.remove('show'); }
function currentCats() { return addType === 'expense' ? cats : incomeCats; }
function setAddType(t) { addType = t; $('expenseBtn').classList.toggle('on', t === 'expense'); $('incomeBtn').classList.toggle('on', t === 'income'); var list = currentCats(); if (!list.some(function (c) { return c[0] === addCat[0] && c[1] === addCat[1]; }))
    addCat = list[0]; renderCats(); renderNoteSuggestions(); }
function renderCats() { var list = currentCats().slice(0, 8); $('catGrid').innerHTML = list.map(function (c) { return "<button class=\"cat ".concat(c[0] === addCat[0] ? 'on' : '', "\" onclick='pickCat(").concat(JSON.stringify(c), ")'><span>").concat(c[1], "</span><small>").concat(c[0], "</small></button>"); }).join(''); }
function pickCat(c) { addCat = c; renderCats(); renderNoteSuggestions(); }
function hasAmount() { return (parseFloat(addAmount || '0') || 0) > 0; }
function flashAmountBox() { var box = $('amountBox'); if (!box)
    return; box.classList.remove('warn'); void box.offsetWidth; box.classList.add('warn'); setTimeout(function () { return box.classList.remove('warn'); }, 420); haptic(35); }
function updateAmountGate() { var note = $('noteInput'); if (!note)
    return; var ok = hasAmount(); note.readOnly = !ok; note.classList.toggle('locked', !ok); if (!ok) {
    noteSuggestionsOpen = false;
    renderNoteSuggestions();
} }
function handleNoteFocus(ev) { if (!hasAmount()) {
    if (ev && ev.target)
        ev.target.blur();
    flashAmountBox();
    return false;
} showNoteSuggestions(); return true; }
function handleNoteClick(ev) { if (!hasAmount()) {
    if (ev && ev.target)
        ev.target.blur();
    flashAmountBox();
    return false;
} showNoteSuggestions(); return true; }
function renderAmount() { var raw = addAmount || '0'; $('amountDisplay').innerHTML = raw + '<span class="amount-cursor"></span>'; $('entryDateInput').value = addDate; updateAmountGate(); }
function keyNum(ch) { if (ch === '.' && addAmount.includes('.'))
    return; if (ch === '.' && !addAmount)
    addAmount = '0'; if (addAmount === '0' && ch !== '.')
    addAmount = ''; var v = addAmount + ch; if (/^\d{0,8}(\.\d{0,2})?$/.test(v)) {
    addAmount = v;
    renderAmount();
} }
function backspace() { addAmount = addAmount.slice(0, -1); renderAmount(); }
function clearAmount() { addAmount = ''; renderAmount(); }
function renderKeypad() { var dateLabel = addDate === todayStr() ? '今天' : '日期'; $('keypad').innerHTML = "<button onclick=\"keyNum('1')\">1</button><button onclick=\"keyNum('2')\">2</button><button onclick=\"keyNum('3')\">3</button><button class=\"soft-key back-key\" onclick=\"backspace()\">\u232B</button><button onclick=\"keyNum('4')\">4</button><button onclick=\"keyNum('5')\">5</button><button onclick=\"keyNum('6')\">6</button><button class=\"soft-key\" onclick=\"clearAmount()\">\u6E05\u7A7A</button><button onclick=\"keyNum('7')\">7</button><button onclick=\"keyNum('8')\">8</button><button onclick=\"keyNum('9')\">9</button><button class=\"save-key\" onclick=\"saveEntry()\">\u5B8C\u6210</button><button class=\"date-key\" onclick=\"pickDate()\"><span class=\"cal-blank\"></span>".concat(dateLabel, "</button><button onclick=\"keyNum('0')\">0</button><button onclick=\"keyNum('.')\">.</button>"); }
function pickDate() { $('entryDateInput').value = addDate; $('entryDateInput').showPicker ? $('entryDateInput').showPicker() : $('entryDateInput').click(); }
function onDatePicked(v) { if (v) {
    addDate = v;
    renderAmount();
    renderKeypad();
} }
function isValidNoteSuggestion(x) { var v = cleanNote(x); if (!v)
    return false; if (['0', '0.0', '0.00', 'undefined', 'null', 'nan'].includes(v.toLowerCase()))
    return false; if (/^-?\d+(\.\d+)?$/.test(v))
    return false; return true; }
function frequentNotes() { var cur = addCat && addCat[0], typed = cleanNote($('noteInput') && $('noteInput').value), map = new Map(); entries.forEach(function (e, idx) { var n = cleanNote(e.note); if (!isValidNoteSuggestion(n) || n === typed)
    return; var item = map.get(n) || { note: n, total: 0, cat: 0, last: -1 }; item.total++; if (entryName(e) === cur)
    item.cat++; item.last = Math.max(item.last, entries.length - idx); map.set(n, item); }); var arr = __spreadArray([], map.values(), true).filter(function (x) { return x.total >= 2; }); arr.sort(function (a, b) { return (b.cat - a.cat) || (b.total - a.total) || (b.last - a.last) || a.note.localeCompare(b.note); }); return arr.slice(0, 6).map(function (x) { return x.note; }); }
function showNoteSuggestions() { noteSuggestionsOpen = true; renderNoteSuggestions(); }
function renderNoteSuggestions() { var box = $('noteSuggestions'); if (!box)
    return; if (!noteSuggestionsOpen) {
    box.classList.remove('show');
    box.innerHTML = '';
    return;
} var notes = frequentNotes(); box.innerHTML = notes.map(function (n) { return "<button class=\"note-chip\" title=\"".concat(esc(n), "\" onclick=\"useNoteSuggestion(decodeURIComponent('").concat(encodeURIComponent(n), "'))\">").concat(esc(n), "</button>"); }).join(''); box.classList.toggle('show', notes.length > 0); }
function useNoteSuggestion(n) { $('noteInput').value = n; noteSuggestionsOpen = false; renderNoteSuggestions(); haptic(25); }
function saveEntry() { var v = parseFloat(addAmount || '0'); if (!v) {
    flashAmountBox();
    return;
} var d = new Date(), time = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); var data = { name: addCat[0], icon: addCat[1], amount: addType === 'expense' ? -Math.abs(v) : Math.abs(v), date: addDate, time: time, note: $('noteInput').value.trim() }; if (editingIndex !== null)
    entries[editingIndex] = data;
else
    entries.unshift(data); selectedDate = addDate.slice(0, 7) + '-01'; saveAll(); closeAdd(); render(); haptic(90); toast(editingIndex !== null ? '已修改' : '已保存'); }
function dateObj(ds) { return new Date(ds + 'T00:00:00'); }
function statRangeInfo() { var base = dateObj(selectedDate), start, end, title; if (statPeriod === 'week') {
    var day = base.getDay() || 7;
    start = new Date(base);
    start.setDate(base.getDate() - day + 1);
    end = new Date(start);
    end.setDate(start.getDate() + 7);
    title = "".concat(String(start.getMonth() + 1).padStart(2, '0'), "/").concat(String(start.getDate()).padStart(2, '0'), "-").concat(String(new Date(end - 86400000).getMonth() + 1).padStart(2, '0'), "/").concat(String(new Date(end - 86400000).getDate()).padStart(2, '0'));
}
else if (statPeriod === 'year') {
    start = new Date(base.getFullYear(), 0, 1);
    end = new Date(base.getFullYear() + 1, 0, 1);
    title = "".concat(base.getFullYear(), "\u5E74");
}
else {
    start = new Date(base.getFullYear(), base.getMonth(), 1);
    end = new Date(base.getFullYear(), base.getMonth() + 1, 1);
    title = monthTitle(selectedDate);
} return { start: start, end: end, title: title }; }
function rangeEntries() { var r = statRangeInfo(); return entries.filter(function (e) { if (!e.date)
    return false; var x = dateObj(e.date); return x >= r.start && x < r.end; }); }
function metricValue(e) { return statMetric === 'expense' ? Math.max(0, -e.amount) : Math.max(0, e.amount); }
function changeStatRange(n) { var d = dateObj(selectedDate); if (statPeriod === 'week')
    d.setDate(d.getDate() + n * 7);
else if (statPeriod === 'year')
    d.setFullYear(d.getFullYear() + n);
else
    d.setMonth(d.getMonth() + n); selectedDate = d.toISOString().slice(0, 10); chartTipIndex = -1; saveAll(); render(); }
function renderChart() { var list = rangeEntries(), total = list.reduce(function (a, e) { return a + metricValue(e); }, 0), avg = list.length ? total / list.length : 0; var income = inc(list), expense = exp(list); var range = statRangeInfo(); $('chart').innerHTML = "<div class=\"top\"><div><div class=\"title\">\u56FE\u8868</div><div class=\"sub\">\u770B\u61C2\u94B1\u82B1\u5728\u54EA</div></div><div class=\"seg\"><button class=\"".concat(statMetric === 'expense' ? 'on' : '', "\" onclick=\"setMetric('expense')\">\u652F\u51FA</button><button class=\"").concat(statMetric === 'income' ? 'on' : '', "\" onclick=\"setMetric('income')\">\u6536\u5165</button></div></div><div class=\"card\"><div class=\"seg\" style=\"width:100%;display:grid;grid-template-columns:repeat(3,1fr)\"><button class=\"").concat(statPeriod === 'week' ? 'on' : '', "\" onclick=\"setPeriod('week')\">\u5468</button><button class=\"").concat(statPeriod === 'month' ? 'on' : '', "\" onclick=\"setPeriod('month')\">\u6708</button><button class=\"").concat(statPeriod === 'year' ? 'on' : '', "\" onclick=\"setPeriod('year')\">\u5E74</button></div><div class=\"chart-range\"><button onclick=\"changeStatRange(-1)\">\u2039</button><b>").concat(range.title, "</b><button onclick=\"changeStatRange(1)\">\u203A</button></div><div style=\"display:flex;justify-content:space-between;align-items:end;margin-top:12px\"><div><div class=\"sub\">").concat(statMetric === 'expense' ? '总支出' : '总收入', "</div><div style=\"font-size:30px;font-weight:900\">").concat(yuan(total), "</div></div><div class=\"sub\" style=\"text-align:right\">\u6536\u5165 ").concat(yuan(income), "<br>\u652F\u51FA ").concat(yuan(expense), "<br>\u5E73\u5747 ").concat(yuan(avg), "</div></div></div><div class=\"card chart-card\"><div class=\"chart-tools\"><b>\u8D8B\u52BF</b><div class=\"seg\"><button class=\"").concat(chartType === 'bar' ? 'on' : '', "\" onclick=\"setChartType('bar')\">\u67F1\u72B6</button><button class=\"").concat(chartType === 'line' ? 'on' : '', "\" onclick=\"setChartType('line')\">\u6298\u7EBF</button><button class=\"").concat(chartType === 'pie' ? 'on' : '', "\" onclick=\"setChartType('pie')\">\u997C\u56FE</button></div></div>").concat(chartHtml(list), "</div><div class=\"card\"><b>AI \u6D88\u8D39\u5206\u6790</b><div class=\"analysis\">").concat(analysisText(list), "</div></div><div class=\"card\"><b>\u5206\u7C7B\u6392\u884C</b>").concat(rankHtml(list), "</div>"); }
function setMetric(m) { statMetric = m; chartTipIndex = -1; saveAll(); renderChart(); }
function setPeriod(p) { statPeriod = p; if (p === 'week')
    selectedDate = todayStr(); chartTipIndex = -1; saveAll(); renderChart(); }
function setChartType(t) { chartType = t; chartTipIndex = -1; saveAll(); renderChart(); }
function setChartTip(i) { chartTipIndex = i; renderChart(); }
function chartSeries(list) { var map = {}, labels = []; var base = dateObj(selectedDate); if (statPeriod === 'year') {
    for (var i = 1; i <= 12; i++) {
        var k = String(i) + '月';
        map[k] = 0;
        labels.push(k);
    }
    list.forEach(function (e) { var k = parseInt(e.date.slice(5, 7)) + '月'; map[k] = (map[k] || 0) + metricValue(e); });
}
else if (statPeriod === 'month') {
    var days = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
    for (var i = 1; i <= days; i++) {
        var k = String(i);
        map[k] = 0;
        labels.push(k);
    }
    list.forEach(function (e) { var k = String(parseInt(e.date.slice(8, 10))); map[k] = (map[k] || 0) + metricValue(e); });
}
else {
    var r = statRangeInfo();
    for (var d = new Date(r.start); d < r.end; d.setDate(d.getDate() + 1)) {
        var k = String(d.getMonth() + 1).padStart(2, '0') + '/' + String(d.getDate()).padStart(2, '0');
        map[k] = 0;
        labels.push(k);
    }
    list.forEach(function (e) { var d = dateObj(e.date), k = String(d.getMonth() + 1).padStart(2, '0') + '/' + String(d.getDate()).padStart(2, '0'); map[k] = (map[k] || 0) + metricValue(e); });
} return labels.map(function (k) { return [k, map[k] || 0]; }); }
function chartLabel(k) { k = String(k); if (statPeriod === 'month')
    return k + '日'; return k; }
function chartHtml(list) { if (chartType === 'line')
    return chartLine(list); if (chartType === 'pie')
    return chartPie(list); return chartBars(list); }
function axisMoney(v) { v = Number(v) || 0; return '¥' + (v >= 1000 ? Math.round(v) : Number(v.toFixed(0))).toLocaleString('zh-CN'); }
function chartGrid(max) { max = Math.max(1, max || 1); var top = niceMax(max), mid = top / 2; return "<div class=\"chart-grid\"><span class=\"chart-grid-label\" style=\"top:0%\">".concat(axisMoney(top), "</span><i class=\"chart-grid-line\" style=\"top:0%\"></i><span class=\"chart-grid-label\" style=\"top:50%\">").concat(axisMoney(mid), "</span><i class=\"chart-grid-line\" style=\"top:50%\"></i><span class=\"chart-grid-label\" style=\"top:100%\">\u00A50</span><i class=\"chart-grid-line\" style=\"top:100%\"></i></div>"); }
function niceMax(v) { var p = Math.pow(10, Math.floor(Math.log10(v))), n = Math.ceil(v / p); if (n <= 2)
    n = 2;
else if (n <= 5)
    n = 5;
else
    n = 10; return n * p; }
function chartBars(list) { var s = chartSeries(list); if (!s.length)
    return '<div class="empty">暂无数据</div>'; var max = Math.max.apply(Math, __spreadArray(__spreadArray([], s.map(function (x) { return x[1]; }), false), [1], false)), gridMax = niceMax(max); if (chartTipIndex < 0 || chartTipIndex >= s.length)
    chartTipIndex = s.findIndex(function (x) { return x[1] > 0; }); var tip = s[chartTipIndex]; var bars = s.map(function (_a, idx) {
    var k = _a[0], v = _a[1];
    var h = v === 0 ? 0 : Math.max(4, Math.round(v / gridMax * 100));
    var on = idx === chartTipIndex;
    return "<div class=\"bar-wrap ".concat(on ? 'on' : '', "\" style=\"--h:").concat(h, "%\" onclick=\"setChartTip(").concat(idx, ")\">").concat(on && tip ? "<div class=\"bar-tip\">".concat(chartLabel(k), "\u3000").concat(yuan(v), "</div>") : '', "<div class=\"bar ").concat(v === 0 ? 'zero' : '', "\" style=\"height:").concat(h, "%;--h:").concat(h, "%\"></div></div>");
}).join(''); var step = statPeriod === 'month' ? 5 : Math.max(1, Math.ceil(s.length / 7)); var labs = s.map(function (_a, idx) {
    var k = _a[0];
    return "<span>".concat(statPeriod === 'month' ? ((idx === 0 || idx % step === 4 || idx === s.length - 1) ? k : '') : (s.length <= 12 || idx % step === 0 ? k : ''), "</span>");
}).join(''); return "".concat(tip ? "<div class=\"chart-selected\"><span>\u5F53\u524D\u9009\u4E2D</span><b>".concat(chartLabel(tip[0]), "\u3000").concat(yuan(tip[1]), "</b></div>") : '<div class="chart-selected"><span>点击柱子查看详情</span><b></b></div>', "<div class=\"bars clean\">").concat(chartGrid(gridMax)).concat(bars, "</div><div class=\"xlabels\">").concat(labs, "</div>"); }
function chartLine(list) { var s = chartSeries(list); if (!s.length)
    return '<div class="empty">暂无数据</div>'; var max = Math.max.apply(Math, __spreadArray(__spreadArray([], s.map(function (x) { return x[1]; }), false), [1], false)), gridMax = niceMax(max), w = 320, h = 130, pad = 18; if (chartTipIndex < 0 || chartTipIndex >= s.length)
    chartTipIndex = s.findIndex(function (x) { return x[1] > 0; }); var pts = s.map(function (x, i) { var px = s.length === 1 ? w / 2 : pad + i * (w - pad * 2) / (s.length - 1); var py = h - pad - (x[1] / gridMax) * (h - pad * 2); return [px, py, x[0], x[1]]; }); var path = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' '); var step = Math.max(1, Math.ceil(s.length / 6)); var tip = pts[chartTipIndex]; var tipHtml = tip ? "<div class=\"chart-tip\" style=\"left:".concat(Math.max(14, Math.min(86, tip[0] / w * 100)), "%;top:").concat(Math.max(0, tip[1] * 150 / h - 24), "px\">").concat(chartLabel(tip[2]), "\u3000").concat(yuan(tip[3]), "</div>") : ''; return "".concat(tip ? "<div class=\"chart-selected\"><span>\u5F53\u524D\u9009\u4E2D</span><b>".concat(chartLabel(tip[2]), "\u3000").concat(yuan(tip[3]), "</b></div>") : '<div class="chart-selected"><span>点击折线查看详情</span><b></b></div>', "<div class=\"line-chart\">").concat(chartGrid(gridMax)).concat(tipHtml, "<svg viewBox=\"0 0 ").concat(w, " ").concat(h, "\" preserveAspectRatio=\"none\"><path d=\"M").concat(pad, " ").concat(h - pad, " H").concat(w - pad, "\" stroke=\"#eee\" fill=\"none\"/><path d=\"").concat(path, "\" stroke=\"var(--primary)\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>").concat(pts.map(function (p, i) { return "<circle class=\"line-point\" onclick=\"setChartTip(".concat(i, ")\" cx=\"").concat(p[0], "\" cy=\"").concat(p[1], "\" r=\"").concat(i === chartTipIndex ? 5 : 3.5, "\" fill=\"").concat(p[3] ? 'var(--primary)' : '#fff', "\" stroke=\"var(--primary)\" stroke-width=\"2\"/>"); }).join('')).concat(pts.map(function (p, i) { return i % step === 0 ? "<text x=\"".concat(p[0], "\" y=\"").concat(h - 1, "\" text-anchor=\"middle\">").concat(p[2], "</text>") : ''; }).join(''), "</svg></div>"); }
function chartPie(list) { var map = {}; list.forEach(function (e) { var v = metricValue(e); if (v)
    map[(e.icon || '') + ' ' + (e.name || '其他')] = (map[(e.icon || '') + ' ' + (e.name || '其他')] || 0) + v; }); var arr = Object.entries(map).sort(function (a, b) { return b[1] - a[1]; }); if (!arr.length)
    return '<div class="empty">暂无占比数据</div>'; var total = arr.reduce(function (a, b) { return a + b[1]; }, 0), colors = ['#ff7a00', '#ffb066', '#ffd4ab', '#ffe8d4', '#e8d7c7']; var cur = 0, stops = []; arr.slice(0, 5).forEach(function (x, i) { var a = cur, b = cur + x[1] / total * 100; stops.push("".concat(colors[i], " ").concat(a, "% ").concat(b, "%")); cur = b; }); if (cur < 100)
    stops.push("#f2ede8 ".concat(cur, "% 100%")); return "<div class=\"pie-wrap\"><div class=\"pie\" style=\"background:conic-gradient(".concat(stops.join(','), ")\"></div><div class=\"pie-list\">").concat(arr.slice(0, 5).map(function (x, i) { return "<div class=\"pie-item\"><span><i class=\"pie-dot\" style=\"background:".concat(colors[i], "\"></i>").concat(x[0], "</span><b>").concat(Math.round(x[1] / total * 100), "%</b></div>"); }).join(''), "</div></div>"); }
function rankHtml(list) { var map = {}; list.forEach(function (e) { var val = metricValue(e); if (val) {
    var k = (e.icon || '') + ' ' + (e.name || '其他');
    map[k] = (map[k] || 0) + val;
} }); var arr = Object.entries(map).sort(function (a, b) { return b[1] - a[1]; }); if (!arr.length)
    return '<div class="empty">暂无排行数据</div>'; var max = arr[0][1]; return arr.map(function (x, i) { return "<div class=\"rank-row\"><b>".concat(i + 1, "</b><div><b>").concat(x[0], "</b><div class=\"progress\"><i style=\"width:").concat(Math.round(x[1] / max * 100), "%\"></i></div></div><div class=\"money\">").concat(yuan(x[1]), "</div></div>"); }).join(''); }
function analysisText(list) { var income = inc(list), expense = exp(list), balance = income - expense; var metricTotal = list.reduce(function (a, e) { return a + metricValue(e); }, 0); if (!list.length || (!income && !expense))
    return '<div class="analysis-block"><b>暂无可分析数据</b><p>当前范围还没有记录。继续记几笔后，这里会自动生成更完整的收支小结。</p></div>'; var metricName = statMetric === 'expense' ? '支出' : '收入', count = list.length, avgExpense = count ? expense / count : 0; var map = {}; list.forEach(function (e) { var v = metricValue(e); if (v) {
    var k = entryName(e);
    map[k] = (map[k] || 0) + v;
} }); var top = Object.entries(map).sort(function (a, b) { return b[1] - a[1]; }); var topHtml = top.length ? top.slice(0, 3).map(function (x, i) { return "".concat(i + 1, ".\u300C").concat(esc(x[0]), "\u300D").concat(yuan(x[1]), "\uFF0C\u5360").concat(metricName, "\u7EA6 ").concat(Math.round(x[1] / Math.max(1, metricTotal) * 100), "%"); }).join('；') : '暂无明显分类集中。'; var series = chartSeries(list), nz = series.filter(function (x) { return x[1] > 0; }), peak = nz.slice().sort(function (a, b) { return b[1] - a[1]; })[0]; var avgPeriod = nz.length ? metricTotal / nz.length : 0, peakRatio = peak && avgPeriod ? peak[1] / avgPeriod : 0; var wave = peak ? peakRatio >= 2.2 ? "\u672C\u671F".concat(metricName, "\u6CE2\u52A8\u8F83\u660E\u663E\uFF0C\u6700\u9AD8\u65F6\u6BB5\u7EA6\u4E3A\u6709\u8BB0\u5F55\u65F6\u6BB5\u5E73\u5747\u503C\u7684 ").concat(peakRatio.toFixed(1), " \u500D\u3002") : peakRatio >= 1.4 ? "\u672C\u671F".concat(metricName, "\u6709\u4E00\u5B9A\u8D77\u4F0F\uFF0C\u4F46\u6574\u4F53\u4ECD\u5904\u5728\u53EF\u89C2\u5BDF\u8303\u56F4\u5185\u3002") : "\u672C\u671F".concat(metricName, "\u6BD4\u8F83\u5E73\u7A33\uFF0C\u6CA1\u6709\u7279\u522B\u7A81\u51FA\u7684\u9AD8\u5CF0\u3002") : '暂无足够数据判断波动。'; var advice; if (statMetric === 'expense') {
    if (expense > income && income > 0)
        advice = '本期支出已经高于收入，建议优先回看占比最高的分类，先压缩非必要消费。';
    else if (top[0] && top[0][1] / Math.max(1, metricTotal) >= 0.4)
        advice = "\u300C".concat(esc(top[0][0]), "\u300D\u5360\u6BD4\u8F83\u9AD8\uFF0C\u53EF\u4EE5\u7ED9\u8FD9\u4E2A\u5206\u7C7B\u5355\u72EC\u8BBE\u4E00\u4E2A\u5C0F\u9884\u7B97\uFF0C\u6708\u5E95\u66F4\u5BB9\u6613\u63A7\u4F4F\u3002");
    else
        advice = '目前收支状态相对健康，可以继续保持记录频率，并关注偶发大额消费。';
}
else {
    advice = '收入结构越稳定，后续越适合做固定储蓄或预算规划；如果某一项收入波动较大，可以单独备注来源。';
} return "<div class=\"analysis-block\"><b>\u672C\u671F\u6982\u89C8</b><p>\u5171 ".concat(count, " \u7B14\u8BB0\u5F55\uFF0C\u6536\u5165 <b>").concat(yuan(income), "</b>\uFF0C\u652F\u51FA <b>").concat(yuan(expense), "</b>\uFF0C\u7ED3\u4F59 <b>").concat(money(balance), "</b>\u3002\u5E73\u5747\u6BCF\u7B14\u652F\u51FA\u7EA6 ").concat(yuan(avgExpense), "\u3002</p></div><div class=\"analysis-block\"><b>\u5206\u7C7B\u53BB\u5411</b><p>").concat(topHtml, "</p></div><div class=\"analysis-block\"><b>\u9AD8\u5CF0\u63D0\u9192</b><p>").concat(peak ? "".concat(chartLabel(peak[0]), " \u7684").concat(metricName, "\u6700\u9AD8\uFF0C\u4E3A <b>").concat(yuan(peak[1]), "</b>\u3002").concat(avgPeriod ? "\u6709\u8BB0\u5F55\u65F6\u6BB5\u5E73\u5747\u7EA6 ".concat(yuan(avgPeriod), "\u3002") : '') : '暂无高峰数据。', "</p></div><div class=\"analysis-block\"><b>\u6D88\u8D39\u6CE2\u52A8</b><p>").concat(wave, "</p></div><div class=\"analysis-block\"><b>\u5EFA\u8BAE</b><p>").concat(advice, "</p></div>"); }
function billYear() { return selectedDate.slice(0, 4); }
function yearEntries(y) {
    if (y === void 0) { y = billYear(); }
    return entries.filter(function (e) { return e.date && e.date.startsWith(String(y)); });
}
function openYearPanel() { renderYearWheel(); $('yearPanel').classList.add('show'); setTimeout(function () { centerYearWheel(); attachYearWheel(); updateYearWheelState(false); }, 80); }
function renderYearWheel() { var y = Number(billYear()), html = '', start = y - 12, end = y + 12; for (var i = start; i <= end; i++) {
    html += "<button class=\"year-item ".concat(i === y ? 'on' : '', "\" data-year=\"").concat(i, "\" onclick=\"selectBillYear(").concat(i, ",true)\">").concat(i, "\u5E74</button>");
} $('yearWheel').innerHTML = html; }
function centerYearWheel() { var wheel = $('yearWheel'), el = wheel && wheel.querySelector('.year-item.on'); if (wheel && el)
    wheel.scrollTop = el.offsetTop - (wheel.clientHeight - el.offsetHeight) / 2; }
function nearestYearItem() { var wheel = $('yearWheel'); if (!wheel)
    return null; var center = wheel.scrollTop + wheel.clientHeight / 2, best = null, dist = Infinity; __spreadArray([], wheel.querySelectorAll('.year-item'), true).forEach(function (it) { var d = Math.abs((it.offsetTop + it.offsetHeight / 2) - center); if (d < dist) {
    dist = d;
    best = it;
} }); return best; }
function updateYearWheelState(snap) {
    if (snap === void 0) { snap = false; }
    var wheel = $('yearWheel'), item = nearestYearItem();
    if (!wheel || !item)
        return null;
    var y = Number(item.dataset.year);
    __spreadArray([], wheel.querySelectorAll('.year-item'), true).forEach(function (it) { var diff = Math.abs((it.offsetTop + it.offsetHeight / 2) - (wheel.scrollTop + wheel.clientHeight / 2)); it.classList.toggle('on', it === item); it.classList.toggle('near', diff < 70 && it !== item); });
    if (snap)
        wheel.scrollTo({ top: item.offsetTop - (wheel.clientHeight - item.offsetHeight) / 2, behavior: 'smooth' });
    return y;
}
function attachYearWheel() { var wheel = $('yearWheel'); if (!wheel || wheel.dataset.snapReady)
    return; wheel.dataset.snapReady = '1'; var timer = null; wheel.addEventListener('scroll', function () { updateYearWheelState(false); clearTimeout(timer); timer = setTimeout(function () { var y = updateYearWheelState(true); if (y) {
    selectedDate = String(y) + '-' + selectedDate.slice(5, 7) + '-01';
    saveAll();
    renderBill();
} }, 120); }, { passive: true }); }
function selectBillYear(y, snap) {
    if (snap === void 0) { snap = false; }
    selectedDate = String(y) + '-' + selectedDate.slice(5, 7) + '-01';
    saveAll();
    renderYearWheel();
    renderBill();
    if (snap)
        setTimeout(function () { centerYearWheel(); updateYearWheelState(true); }, 30);
}
function renderBill() { var y = billYear(), summaryList = yearEntries(y); var e = exp(summaryList), i = inc(summaryList); $('bill').innerHTML = "<div class=\"top\"><div><div class=\"title\">\u8D26\u5355</div><div class=\"sub\">\u6309\u5E74 / \u6708 / \u5468 / \u65E5\u5BF9\u7167</div></div><button class=\"pill\" onclick=\"openYearPanel()\">".concat(y, "\u5E74 \u25BC</button></div><div class=\"card summary\"><div class=\"label\">").concat(y, "\u5E74\u7ED3\u4F59</div><div class=\"big\">").concat(money(i - e), "</div><div class=\"summary-grid\"><div><span class=\"label\">\u652F\u51FA</span><b>").concat(yuan(e), "</b></div><div><span class=\"label\">\u6536\u5165</span><b>").concat(yuan(i), "</b></div><div><span class=\"label\">\u7B14\u6570</span><b>").concat(summaryList.length, "</b></div></div></div><div class=\"card\"><div class=\"seg bill-seg\"><button class=\"").concat(billMode === 'year' ? 'on' : '', "\" onclick=\"setBillMode('year')\">\u5E74\u8D26\u5355</button><button class=\"").concat(billMode === 'month' ? 'on' : '', "\" onclick=\"setBillMode('month')\">\u6708\u8D26\u5355</button><button class=\"").concat(billMode === 'week' ? 'on' : '', "\" onclick=\"setBillMode('week')\">\u5468\u8D26\u5355</button><button class=\"").concat(billMode === 'day' ? 'on' : '', "\" onclick=\"setBillMode('day')\">\u65E5\u8D26\u5355</button></div>").concat(billTable(), "</div>"); }
function setBillMode(m) { billMode = m; saveAll(); renderBill(); }
function weekNo(dateStr) { var d = new Date(dateStr + 'T00:00:00'); var start = new Date(d.getFullYear(), 0, 1); var diff = Math.floor((d - start) / 86400000); return Math.floor((diff + start.getDay()) / 7) + 1; }
function billTable() { var rows = [], y = billYear(); if (billMode === 'year') {
    var l = yearEntries(y);
    if (l.length)
        rows = [[y + '年', l]];
}
else if (billMode === 'month') {
    for (var m = 1; m <= 12; m++) {
        var key = y + '-' + String(m).padStart(2, '0');
        var l = monthEntries(key);
        if (l.length)
            rows.push([m + '月', l]);
    }
}
else if (billMode === 'week') {
    var groups_1 = {};
    yearEntries(y).forEach(function (e) { var w = weekNo(e.date); (groups_1[w] || (groups_1[w] = [])).push(e); });
    rows = Object.keys(groups_1).map(Number).sort(function (a, b) { return a - b; }).map(function (w) { return ['第' + w + '周', groups_1[w]]; });
}
else {
    var groups_2 = {};
    yearEntries(y).forEach(function (e) { var key = e.date; (groups_2[key] || (groups_2[key] = [])).push(e); });
    rows = Object.keys(groups_2).sort(function (a, b) { return b.localeCompare(a); }).map(function (k) { return [k.slice(5).replace('-', '/'), groups_2[k]]; });
} billDetailRows = rows; if (!rows.length)
    return '<div class="empty">暂无账单</div>'; return "<table class=\"bill-table bill-table-compact\"><thead><tr><th>\u65E5\u671F</th><th>\u652F\u51FA</th><th>\u6536\u5165</th><th>\u7ED3\u4F59</th><th class=\"bill-arrow-col\"></th></tr></thead><tbody>".concat(rows.map(function (_a, idx) {
    var name = _a[0], l = _a[1];
    var i = inc(l), e = exp(l);
    return "<tr onclick=\"openBillDetail(".concat(idx, ")\"><td>").concat(name, "<small>\u5171 ").concat(l.length, " \u7B14</small></td><td>").concat(plain(e), "</td><td>").concat(plain(i), "</td><td>").concat(plain(i - e), "</td><td class=\"bill-arrow-col\">\u203A</td></tr>");
}).join(''), "</tbody></table>"); }
function openBillDetail(idx) { var row = billDetailRows && billDetailRows[idx]; if (!row) {
    toast('未找到详情');
    return;
} var name = row[0], list = (row[1] || []).slice().sort(function (a, b) { return (b.date + b.time).localeCompare(a.date + a.time); }), i = inc(list), e = exp(list); $('billDetailTitle').textContent = name + '详情'; $('billDetailSummary').innerHTML = "<div><span>\u652F\u51FA</span><b>".concat(yuan(e), "</b></div><div><span>\u6536\u5165</span><b>").concat(yuan(i), "</b></div><div><span>\u7ED3\u4F59</span><b>").concat(money(i - e), "</b></div>"); $('billDetailList').innerHTML = list.length ? list.map(rowHtmlReadonly).join('') : '<div class="empty">暂无明细</div>'; $('billDetailPanel').classList.add('show'); }
function renderMine() { var av = avatar.startsWith('data:image') ? "style=\"background-image:url(".concat(avatar, ")\"") : ''; $('mine').innerHTML = "<div class=\"top\"><div><div class=\"title\">\u6211\u7684</div><div class=\"sub\">\u672C\u5730\u6570\u636E\u4E0E\u8BBE\u7F6E</div></div></div><div class=\"card profile\"><div class=\"avatar\" ".concat(av, " onclick=\"editAvatar()\">").concat(avatar.startsWith('data:image') ? '' : avatar, "</div><div><b style=\"font-size:18px\">").concat(nick, "</b><div class=\"sub\">\u70B9\u51FB\u5934\u50CF\u66F4\u6362 \u00B7 \u672C\u5730\u4E2A\u4EBA\u4FE1\u606F</div></div><button class=\"btn\" style=\"margin-left:auto\" onclick=\"editNick()\">\u7F16\u8F91</button></div><div class=\"card\"><b>\u6570\u636E\u7BA1\u7406</b>").concat(setting('💾', '备份数据', '复制 JSON 备份', 'backup()')).concat(setting('📥', '恢复数据', '支持合并恢复 / 替换恢复', 'restorePrompt()')).concat(setting('🧹', '清空数据', '清空所有账单记录', 'clearData()', true), "</div><div class=\"card\"><b>\u8BBE\u7F6E</b>").concat(setting('🎯', '预算设置', '当前预算 ' + yuan(budget), 'openBudget()')).concat(setting('🎨', '主题皮肤', '当前：' + themeName(currentTheme), 'openThemePanel()')).concat(setting('🏷️', '分类管理', '新增 / 编辑 / 删除分类', 'openCats()')).concat(setting('⏰', '提醒设置', reminder.enabled ? '每天 ' + reminder.time : '未开启', 'openReminder()')).concat(setting('🪟', '记账悬浮窗', floatingWindowDesc(), 'toggleFloatWindow()')).concat(setting('ℹ️', '关于应用', '版本与说明', 'openAbout()')).concat(setting('📝', '意见反馈', '保存到本地', 'feedback()'), "</div>"); }
function setting(ic, t, d, fn, danger) {
    if (danger === void 0) { danger = false; }
    return "<div class=\"setting\" role=\"button\" tabindex=\"0\" data-action=\"".concat(fn, "\"><div class=\"setting-left\"><div class=\"icon\">").concat(ic, "</div><div><b style=\"").concat(danger ? 'color:var(--danger)' : '', "\">").concat(t, "</b><div class=\"sub\">").concat(d, "</div></div></div><span class=\"sub\">\u203A</span></div>");
}
function editNick() {
    return __awaiter(this, void 0, void 0, function () { var n; return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, appPrompt('修改昵称', nick, { placeholder: '请输入昵称' })];
            case 1:
                n = _a.sent();
                if (n && n.trim()) {
                    nick = n.trim();
                    saveAll();
                    renderMine();
                    toast('昵称已更新');
                }
                return [2 /*return*/];
        }
    }); });
}
function editAvatar() { $('avatarInput').value = ''; $('avatarInput').click(); }
function handleAvatarFile(ev) { var f = ev.target.files && ev.target.files[0]; if (!f)
    return; var r = new FileReader(); r.onload = function () { avatar = r.result; saveAll(); renderMine(); toast('头像已更新'); }; r.readAsDataURL(f); }
function openBudget() { $('budgetInput').value = budget; $('budgetPanel').classList.add('show'); }
function saveBudget() { var v = parseFloat($('budgetInput').value); if (isNaN(v) || v < 0) {
    toast('请输入有效预算');
    return;
} budget = v; saveAll(); closePanel('budgetPanel'); render(); toast('预算已保存'); }
function openCats() { manageType = 'expense'; $('catPanel').classList.add('show'); renderCatsList(); }
function setManageType(t) { manageType = t; renderCatsList(); }
function manageList() { return manageType === 'expense' ? cats : incomeCats; }
function renderCatsList() { $('catManageExpense').classList.toggle('on', manageType === 'expense'); $('catManageIncome').classList.toggle('on', manageType === 'income'); var list = manageList(), html = '<div class="cat-section-tip">前 8 个会显示在记账首页，按住 ☰ 可拖动排序</div>'; html += list.map(function (c, i) { return "<div class=\"cat-manage-row ".concat(i < 8 ? 'home-visible' : '', "\" data-cat-index=\"").concat(i, "\"><button class=\"drag-handle\" title=\"\u62D6\u52A8\u6392\u5E8F\" onpointerdown=\"startCatDrag(event,").concat(i, ")\">\u2630</button><span class=\"icon\">").concat(c[1], "</span><b>").concat(c[0], "</b><button class=\"small\" onclick=\"editManagedCat(").concat(i, ")\">\u7F16\u8F91</button><button class=\"small\" onclick=\"delManagedCat(").concat(i, ")\">\u5220\u9664</button></div>"); }).join(''); $('catManageList').innerHTML = html; }
var catDrag = null;
function catRows() { return __spreadArray([], document.querySelectorAll('#catManageList .cat-manage-row'), true); }
function startCatDrag(ev, i) { if (!ev)
    return; ev.preventDefault(); ev.stopPropagation(); var row = ev.target && ev.target.closest && ev.target.closest('.cat-manage-row'); var listBox = $('catManageList'); if (!row || !listBox)
    return; var rect = row.getBoundingClientRect(); var placeholder = document.createElement('div'); placeholder.className = 'cat-drag-placeholder'; placeholder.style.height = rect.height + 'px'; listBox.insertBefore(placeholder, row); row.classList.add('dragging'); row.style.left = rect.left + 'px'; row.style.top = rect.top + 'px'; row.style.width = rect.width + 'px'; row.style.height = rect.height + 'px'; catDrag = { type: manageType, from: i, row: row, placeholder: placeholder, offsetY: (ev.clientY || 0) - rect.top, moved: false, scrollBox: row.closest('.sheet-box') }; document.body.classList.add('cat-dragging'); try {
    ev.target.setPointerCapture && ev.target.setPointerCapture(ev.pointerId);
}
catch (e) { } window.addEventListener('pointermove', moveCatDrag, { passive: false }); window.addEventListener('pointerup', endCatDrag, { passive: false }); window.addEventListener('pointercancel', endCatDrag, { passive: false }); }
function moveCatDrag(ev) { if (!catDrag || catDrag.type !== manageType)
    return; if (ev) {
    ev.preventDefault();
    ev.stopPropagation();
} var y = ev.clientY || 0; catDrag.row.style.top = (y - catDrag.offsetY) + 'px'; catDrag.moved = true; var box = catDrag.scrollBox; if (box) {
    var br = box.getBoundingClientRect();
    if (y < br.top + 58)
        box.scrollTop -= 10;
    else if (y > br.bottom - 58)
        box.scrollTop += 10;
} var listBox = $('catManageList'); var rows = catRows().filter(function (r) { return r !== catDrag.row; }); var inserted = false; for (var _i = 0, rows_1 = rows; _i < rows_1.length; _i++) {
    var r = rows_1[_i];
    var rect = r.getBoundingClientRect();
    if (y < rect.top + rect.height / 2) {
        listBox.insertBefore(catDrag.placeholder, r);
        inserted = true;
        break;
    }
} if (!inserted)
    listBox.appendChild(catDrag.placeholder); }
function endCatDrag(ev) { if (ev) {
    ev.preventDefault();
    ev.stopPropagation();
} window.removeEventListener('pointermove', moveCatDrag); window.removeEventListener('pointerup', endCatDrag); window.removeEventListener('pointercancel', endCatDrag); document.body.classList.remove('cat-dragging'); if (!catDrag)
    return; var list = manageList(), ph = catDrag.placeholder, row = catDrag.row, from = catDrag.from, moved = catDrag.moved; var order = __spreadArray([], $('catManageList').children, true).filter(function (el) { return el === ph || el.classList.contains('cat-manage-row') && el !== row; }); var to = order.indexOf(ph); if (to < 0)
    to = from; if (ph && ph.parentNode)
    ph.parentNode.removeChild(ph); row.classList.remove('dragging'); row.removeAttribute('style'); catDrag = null; if (moved && to !== from) {
    var item = list.splice(from, 1)[0];
    list.splice(to, 0, item);
    saveAll();
    renderCatsList();
    render();
    var flash_1 = document.querySelector("#catManageList .cat-manage-row[data-cat-index=\"".concat(to, "\"]"));
    if (flash_1) {
        flash_1.classList.add('drop-flash');
        setTimeout(function () { return flash_1 && flash_1.classList && flash_1.classList.remove('drop-flash'); }, 480);
    }
    toast('分类顺序已保存');
}
else {
    renderCatsList();
} }
function addManagedCat() {
    return __awaiter(this, void 0, void 0, function () { var name, icon; return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, appPrompt('分类名称', '', { placeholder: '例如：餐饮' })];
            case 1:
                name = _a.sent();
                if (!name || !name.trim())
                    return [2 /*return*/];
                return [4 /*yield*/, appPrompt('分类图标/emoji', '📝', { placeholder: '例如：📝' })];
            case 2:
                icon = _a.sent();
                icon = icon || '📝';
                manageList().push([name.trim(), icon.trim() || '📝']);
                saveAll();
                renderCatsList();
                render();
                toast('已添加');
                return [2 /*return*/];
        }
    }); });
}
function editManagedCat(i) {
    return __awaiter(this, void 0, void 0, function () { var list, c, name, icon; return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                list = manageList(), c = list[i];
                return [4 /*yield*/, appPrompt('分类名称', c[0], { placeholder: '请输入分类名称' })];
            case 1:
                name = _a.sent();
                if (!name || !name.trim())
                    return [2 /*return*/];
                return [4 /*yield*/, appPrompt('分类图标/emoji', c[1], { placeholder: '例如：📝' })];
            case 2:
                icon = _a.sent();
                icon = icon || c[1];
                list[i] = [name.trim(), icon.trim() || c[1]];
                saveAll();
                renderCatsList();
                render();
                toast('已修改');
                return [2 /*return*/];
        }
    }); });
}
function delManagedCat(i) {
    return __awaiter(this, void 0, void 0, function () { var list; return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                list = manageList();
                if (list.length <= 1) {
                    toast('至少保留一个分类');
                    return [2 /*return*/];
                }
                return [4 /*yield*/, appConfirm('确认删除', '删除这个分类？', { danger: true, okText: '删除' })];
            case 1:
                if (_a.sent()) {
                    list.splice(i, 1);
                    saveAll();
                    renderCatsList();
                    render();
                    toast('已删除');
                }
                return [2 /*return*/];
        }
    }); });
}
function openThemePanel() { renderThemeList(); $('themePanel').classList.add('show'); }
function renderThemeList() { var box = $('themeList'); if (!box)
    return; box.innerHTML = Object.keys(THEME_LABELS).map(function (k) { var p = THEME_PREVIEW[k]; return '<button type="button" class="theme-option theme-card ' + (k === currentTheme ? 'on' : '') + '" data-theme="' + k + '"><div class="theme-swatch" style="background:linear-gradient(135deg,' + p[0] + ',' + p[1] + ');"><i></i><i></i><i></i></div><div class="theme-info"><b>' + themeName(k) + '</b><span>' + (k === currentTheme ? '当前使用' : '点击切换') + '</span></div><div class="theme-preview"><span style="background:' + p[0] + '"></span><span style="background:' + p[1] + '"></span><span style="background:' + p[2] + '"></span></div><em>' + (k === currentTheme ? '✓' : ' ') + '</em></button>'; }).join(''); }
function pickTheme(k) { applyTheme(k); saveAll(); renderThemeList(); if (currentPage === 'mine')
    renderMine(); toast('已切换为' + themeName(k)); }
function runSimpleAction(action) {
    action = String(action || '').replace(/\s/g, '');
    var name = action.replace(/\(.*\)$/, '');
    if (name && typeof window[name] === 'function') {
        try { window[name](); } catch (err) { try { console.error('Action error:', name, err); } catch(e) {} toast('操作失败，请查看日志'); }
    }
}
document.addEventListener('click', function(e) {
    var themeBtn = closestSafe(e.target, '.theme-option[data-theme]');
    if (themeBtn) { e.preventDefault(); e.stopPropagation(); pickTheme(themeBtn.getAttribute('data-theme')); return; }
    var settingBtn = closestSafe(e.target, '.setting[data-action]');
    if (settingBtn) { e.preventDefault(); e.stopPropagation(); runSimpleAction(settingBtn.getAttribute('data-action')); return; }
}, false);
document.addEventListener('keyup', function(e) {
    if (e.keyCode !== 13 && e.keyCode !== 32) return;
    var settingBtn = closestSafe(e.target, '.setting[data-action]');
    if (settingBtn) { e.preventDefault(); runSimpleAction(settingBtn.getAttribute('data-action')); }
}, false);
function floatingWindowDesc() { try {
    if (window.AndroidBridge && AndroidBridge.getFloatingWindowState) {
        var s = AndroidBridge.getFloatingWindowState();
        if (s === 'on')
            return '已开启 · 点击小圆球快速记账';
        if (s === 'need_permission')
            return '未授权 · 需允许显示在其他应用上层';
        return '未开启 · 可在其他应用快速记账';
    }
}
catch (e) { } return '仅安卓 App 支持'; }
function toggleFloatWindow() { try {
    if (!(window.AndroidBridge && AndroidBridge.toggleFloatingWindow)) {
        toast('当前环境不支持悬浮窗');
        return;
    }
    var r = AndroidBridge.toggleFloatingWindow();
    if (r === 'enabled')
        toast('悬浮窗已开启，点击小圆球可快速记账');
    else if (r === 'disabled')
        toast('悬浮窗已关闭');
    else if (r === 'need_permission')
        toast('请允许“秒记账”显示在其他应用上层，授权后返回应用');
    else
        toast('悬浮窗状态已更新');
    setTimeout(function () { if (currentPage === 'mine')
        renderMine(); }, 500);
}
catch (e) {
    toast('悬浮窗开启失败，请检查系统权限');
} }
function refreshFloatingStatus() { if (currentPage === 'mine')
    renderMine(); }
function openAddFromFloating() { try {
    document.querySelectorAll('.panel.show,.sheet.show').forEach(function (x) { return x.classList.remove('show'); });
    go('home');
    setTimeout(function () { return openAdd(false); }, 120);
}
catch (e) {
    try {
        openAdd(false);
    }
    catch (_) { }
} }
function openReminder() { var parts = (reminder.time || '21:00').split(':'); reminderHour = parts[0] || '21'; reminderMinute = parts[1] || '00'; $('reminderSwitch').classList.toggle('on', !!reminder.enabled); renderTimeWheels(); $('reminderPanel').classList.add('show'); updateReminderPanelState(); setTimeout(function () { centerWheelValue('hourWheel', reminderHour); centerWheelValue('minuteWheel', reminderMinute); attachReminderWheel('hourWheel', 'hour'); attachReminderWheel('minuteWheel', 'minute'); updateReminderWheelState('hourWheel', 'hour'); updateReminderWheelState('minuteWheel', 'minute'); }, 80); }
function renderTimeWheels() { if ($('reminderTimeDisplay'))
    $('reminderTimeDisplay').textContent = reminderHour + ':' + reminderMinute; var hs = '', ms = ''; for (var h = 0; h < 24; h++) {
    var v = String(h).padStart(2, '0');
    hs += "<button class=\"time-item ".concat(v === reminderHour ? 'on' : '', "\" data-value=\"").concat(v, "\" onclick=\"setReminderHour('").concat(v, "')\">").concat(v, "</button>");
} for (var m = 0; m < 60; m++) {
    var v = String(m).padStart(2, '0');
    ms += "<button class=\"time-item ".concat(v === reminderMinute ? 'on' : '', "\" data-value=\"").concat(v, "\" onclick=\"setReminderMinute('").concat(v, "')\">").concat(v, "</button>");
} $('hourWheel').innerHTML = hs; $('minuteWheel').innerHTML = ms; }
function centerWheelValue(id, value) { var wheel = $(id); var el = wheel && wheel.querySelector(".time-item[data-value=\"".concat(value, "\"]")); if (!wheel || !el)
    return; wheel.scrollTop = el.offsetTop - (wheel.clientHeight - el.offsetHeight) / 2; }
function nearestWheelItem(wheel) { var center = wheel.scrollTop + wheel.clientHeight / 2; var items = __spreadArray([], wheel.querySelectorAll('.time-item'), true); var best = items[0], dist = Infinity; items.forEach(function (it) { var c = it.offsetTop + it.offsetHeight / 2, d = Math.abs(c - center); if (d < dist) {
    dist = d;
    best = it;
} }); return best; }
function updateReminderWheelState(id, type, doSnap) {
    if (doSnap === void 0) { doSnap = false; }
    var wheel = $(id);
    if (!wheel)
        return;
    var item = nearestWheelItem(wheel);
    if (!item)
        return;
    var val = item.dataset.value;
    if (type === 'hour')
        reminderHour = val;
    else
        reminderMinute = val;
    if ($('reminderTimeDisplay'))
        $('reminderTimeDisplay').textContent = reminderHour + ':' + reminderMinute;
    __spreadArray([], wheel.querySelectorAll('.time-item'), true).forEach(function (it) { it.classList.toggle('on', it === item); var diff = Math.abs((it.offsetTop + it.offsetHeight / 2) - (wheel.scrollTop + wheel.clientHeight / 2)); it.classList.toggle('near', diff < 70 && it !== item); });
    if (doSnap) {
        wheel.scrollTo({ top: item.offsetTop - (wheel.clientHeight - item.offsetHeight) / 2, behavior: 'smooth' });
    }
}
function attachReminderWheel(id, type) { var wheel = $(id); if (!wheel || wheel.dataset.snapReady)
    return; wheel.dataset.snapReady = '1'; var timer = null; wheel.addEventListener('scroll', function () { updateReminderWheelState(id, type, false); clearTimeout(timer); timer = setTimeout(function () { return updateReminderWheelState(id, type, true); }, 120); }, { passive: true }); }
function setReminderHour(v) { reminderHour = v; if ($('reminderTimeDisplay'))
    $('reminderTimeDisplay').textContent = reminderHour + ':' + reminderMinute; centerWheelValue('hourWheel', v); setTimeout(function () { return updateReminderWheelState('hourWheel', 'hour', true); }, 80); }
function setReminderMinute(v) { reminderMinute = v; if ($('reminderTimeDisplay'))
    $('reminderTimeDisplay').textContent = reminderHour + ':' + reminderMinute; centerWheelValue('minuteWheel', v); setTimeout(function () { return updateReminderWheelState('minuteWheel', 'minute', true); }, 80); }
function updateReminderPanelState() { var box = $('reminderPanel') && $('reminderPanel').querySelector('.panel-box'); if (box)
    box.classList.toggle('reminder-off', !$('reminderSwitch').classList.contains('on')); }
function toggleReminderSwitch() { $('reminderSwitch').classList.toggle('on'); updateReminderPanelState(); }
function saveReminder() { reminder = { enabled: $('reminderSwitch').classList.contains('on'), time: reminderHour + ':' + reminderMinute }; saveAll(); scheduleReminder(); closePanel('reminderPanel'); renderMine(); toast(reminder.enabled ? '提醒已开启' : '提醒已关闭'); }
function scheduleReminder() { try {
    if (window.AndroidBridge) {
        if (reminder.enabled && AndroidBridge.scheduleDailyReminder)
            AndroidBridge.scheduleDailyReminder(reminder.time);
        if (!reminder.enabled && AndroidBridge.cancelDailyReminder)
            AndroidBridge.cancelDailyReminder();
    }
}
catch (e) { } }
function openAbout() { $('aboutPanel').classList.add('show'); }
function feedback() {
    return __awaiter(this, void 0, void 0, function () { var v, arr; return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, appPrompt('意见反馈', '', { multiline: true, placeholder: '写下你的建议或遇到的问题…' })];
            case 1:
                v = _a.sent();
                if (v && v.trim()) {
                    arr = readJSON('mjz_feedback', []);
                    arr.push({ time: new Date().toISOString(), text: v.trim() });
                    localStorage.mjz_feedback = JSON.stringify(arr);
                    if (window.AndroidBridge && AndroidBridge.saveFeedback)
                        AndroidBridge.saveFeedback(v.trim());
                    toast('感谢反馈，已保存');
                }
                return [2 /*return*/];
        }
    }); });
}
function makeBackup() { return JSON.stringify({ version: '5.9', exportedAt: new Date().toISOString(), entries: entries, cats: cats, incomeCats: incomeCats, budget: budget, nick: nick, avatar: avatar, reminder: reminder, theme: currentTheme }, null, 2); }
function backup() { $('textTitle').textContent = '备份数据'; $('textBox').value = makeBackup(); $('backupActions').style.display = 'flex'; $('restoreActions').style.display = 'none'; $('exportPath').style.display = 'none'; $('textPanel').classList.add('show'); }
function restorePrompt() { $('textTitle').textContent = '恢复数据'; $('textBox').value = ''; $('backupActions').style.display = 'none'; $('restoreActions').style.display = 'flex'; $('exportPath').style.display = 'none'; $('textPanel').classList.add('show'); }
function copyText() { var v = $('textBox').value; navigator.clipboard && navigator.clipboard.writeText(v); $('textBox').select(); document.execCommand('copy'); toast('已复制'); }
function exportFileDirect() { var data = makeBackup(); var name = '秒记账备份_' + todayStr() + '.json'; if (window.AndroidBridge && AndroidBridge.exportBackupFile) {
    var p = AndroidBridge.exportBackupFile(name, data);
    toast(p ? '已导出到下载目录' : '导出失败');
    return;
} downloadText(name, data); }
function exportFile() { var data = $('textBox').value || makeBackup(); var name = '秒记账备份_' + todayStr() + '.json'; if (window.AndroidBridge && AndroidBridge.exportBackupFile) {
    var p = AndroidBridge.exportBackupFile(name, data);
    $('exportPath').textContent = p ? '已导出：' + p : '导出失败';
    $('exportPath').style.display = 'block';
    toast(p ? '已导出' : '导出失败');
    return;
} downloadText(name, data); }
function downloadText(name, data) { var blob = new Blob([data], { type: 'application/json' }), a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(function () { return URL.revokeObjectURL(a.href); }, 500); }
function chooseRestoreFile() { $('restoreFile').value = ''; $('restoreFile').click(); }
function backupEntryCount(o) { return o && Array.isArray(o.entries) ? o.entries.length : 0; }
function showRestoreInfo(fileName, count) { var local = entries.length, msg = "\u5DF2\u8BFB\u53D6".concat(fileName ? '：' + fileName : '', "\uFF0C\u5907\u4EFD ").concat(count, " \u6761\uFF0C\u5F53\u524D\u672C\u5730 ").concat(local, " \u6761\u3002\u8BF7\u9009\u62E9\u5408\u5E76\u6062\u590D\u6216\u66FF\u6362\u6062\u590D\u3002"); $('exportPath').textContent = msg; $('exportPath').style.display = 'block'; toast("\u5DF2\u8BFB\u53D6\u5907\u4EFD ".concat(count, " \u6761\uFF0C\u672C\u5730 ").concat(local, " \u6761")); }
function handleRestoreFile(ev) { var f = ev.target.files && ev.target.files[0]; if (!f)
    return; var r = new FileReader(); r.onload = function () { var txt = String(r.result || ''); $('textBox').value = txt; try {
    var o = JSON.parse(txt);
    if (!Array.isArray(o.entries)) {
        toast('未找到账单数据，请确认备份文件包含 entries 字段');
        return;
    }
    showRestoreInfo(f.name, backupEntryCount(o));
}
catch (e) {
    toast('文件不是有效备份，请确认选择的是秒记账导出的 JSON 文件');
} }; r.readAsText(f, 'utf-8'); }
function normEntry(e) { return { amount: Number(e.amount) || 0, date: e.date || '', time: e.time || '', name: e.name || '其他', icon: e.icon || '…', note: e.note || '' }; }
function ekey(e) { var x = normEntry(e); return [x.date, x.time, x.amount, x.name, x.icon, x.note].join('|'); }
function restoreBackup(mode) {
    return __awaiter(this, void 0, void 0, function () { var txt, o, fileCount, beforeCount, ok, set_1, added_1, skip_1, afterCount, e_1; return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                txt = $('textBox').value.trim();
                if (!txt) {
                    toast('请先粘贴或导入备份文件');
                    return [2 /*return*/];
                }
                _a.label = 1;
            case 1:
                _a.trys.push([1, 4, , 5]);
                o = JSON.parse(txt);
                if (!Array.isArray(o.entries)) {
                    toast('未找到账单数据，请确认备份文件包含 entries 字段');
                    return [2 /*return*/];
                }
                fileCount = o.entries.length, beforeCount = entries.length;
                if (!(mode === 'replace')) return [3 /*break*/, 3];
                return [4 /*yield*/, appConfirm('确认替换恢复', "\u66FF\u6362\u6062\u590D\u4F1A\u6E05\u7A7A\u5F53\u524D\u672C\u5730\u6570\u636E\u3002\n\n\u5F53\u524D\u672C\u5730\uFF1A".concat(beforeCount, " \u6761\n\u5907\u4EFD\u8D26\u5355\uFF1A").concat(fileCount, " \u6761\n\n\u786E\u8BA4\u7EE7\u7EED\uFF1F"), { danger: true, okText: '继续' })];
            case 2:
                ok = _a.sent();
                if (!ok)
                    return [2 /*return*/];
                _a.label = 3;
            case 3:
                if (mode === 'merge') {
                    set_1 = new Set(entries.map(ekey)), added_1 = 0, skip_1 = 0;
                    o.entries.map(normEntry).forEach(function (e) { var k = ekey(e); if (set_1.has(k))
                        skip_1++;
                    else {
                        entries.unshift(e);
                        set_1.add(k);
                        added_1++;
                    } });
                    mergeCatList(cats, o.cats);
                    mergeCatList(incomeCats, o.incomeCats);
                    afterCount = entries.length;
                    toast("\u5408\u5E76\u5B8C\u6210\uFF1A\u539F\u6709 ".concat(beforeCount, " \u6761\uFF0C\u65B0\u589E ").concat(added_1, " \u6761\uFF0C\u8DF3\u8FC7 ").concat(skip_1, " \u6761\uFF0C\u5F53\u524D\u5171 ").concat(afterCount, " \u6761"));
                }
                else {
                    entries = o.entries.map(normEntry);
                    if (Array.isArray(o.cats) && o.cats.length)
                        cats = o.cats;
                    if (Array.isArray(o.incomeCats) && o.incomeCats.length)
                        incomeCats = o.incomeCats;
                    budget = isNaN(parseFloat(o.budget)) ? budget : parseFloat(o.budget);
                    nick = o.nick || nick;
                    avatar = o.avatar || avatar;
                    reminder = o.reminder || reminder;
                    if (o.theme)
                        applyTheme(o.theme);
                    toast("\u66FF\u6362\u5B8C\u6210\uFF1A\u5DF2\u6062\u590D ".concat(entries.length, " \u6761\u8D26\u5355"));
                }
                saveAll();
                closePanel('textPanel');
                render();
                return [3 /*break*/, 5];
            case 4:
                e_1 = _a.sent();
                toast('文件不是有效备份，请确认选择的是秒记账导出的 JSON 文件');
                return [3 /*break*/, 5];
            case 5: return [2 /*return*/];
        }
    }); });
}
function mergeCatList(target, src) { if (!Array.isArray(src))
    return; var s = new Set(target.map(function (c) { return c[0] + '|' + c[1]; })); src.forEach(function (c) { if (Array.isArray(c) && c.length >= 2 && !s.has(c[0] + '|' + c[1])) {
    target.push([c[0], c[1]]);
    s.add(c[0] + '|' + c[1]);
} }); }
function clearData() {
    return __awaiter(this, void 0, void 0, function () { var ok; return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, appConfirm('确认清空', "\u6E05\u7A7A\u540E\u65E0\u6CD5\u6062\u590D\u3002\n\n\u5F53\u524D\u8D26\u5355\uFF1A".concat(entries.length, " \u6761\n\u786E\u8BA4\u6E05\u7A7A\u6240\u6709\u8D26\u5355\u8BB0\u5F55\uFF1F"), { danger: true, okText: '清空' })];
            case 1:
                ok = _a.sent();
                if (ok) {
                    entries = [];
                    saveAll();
                    render();
                    toast('已清空');
                }
                return [2 /*return*/];
        }
    }); });
}
render();

