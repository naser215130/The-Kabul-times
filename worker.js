// ============================================================
// THE KABUL TIMES - Cloudflare Worker v6 COMPLETE
// ============================================================

const BOT_TOKEN        = "8750856215:AAGlNYbYZnCJ_en0Nd4CtGZncPtjOK05UdI";
const CHANNEL_ID       = "-1002244395740";
const CHANNEL_USERNAME = "kabul_times_af";
const TELEGRAM_API     = "https://api.telegram.org/bot" + BOT_TOKEN;
const AFG_OFFSET       = 4.5 * 60 * 60 * 1000;
const AFGHAN_MONTHS    = ["حمل","ثور","جوزا","سرطان","اسد","سنبله","میزان","عقرب","قوس","جدی","دلو","حوت"];

const LOGO_DARK  = "https://i.ibb.co/C5Vg8fMM/IMG.png";
const LOGO_LIGHT = "https://i.ibb.co/DDwcPCxX/IMG.png";

// ── Extended Category Keywords (60+ per category) ──
const CATEGORY_KEYWORDS = {
  "فوری":      ["فوری","عاجل","breaking","حمله","انفجار","حادثه بزرگ","جنگ","واکنش","هشدار","کشته","بمباران","زلزله","اورژانسی","آتش","تیراندازی","انتحاری","خشونت","بحران","ضربه","انهدام","سقوط","قربانی","زخمی","ترور","اختطاف","گروگان","حمله مسلحانه","درگیری","کشتار","فاجعه","مصیبت","حادثه"],
  "افغانستان": ["افغانستان","کابل","طالبان","دولت","حکومت","ولایت","هرات","قندهار","بلخ","ننگرهار","پکتیا","لوگر","غزنی","جلال آباد","بامیان","فاریاب","تخار","کندز","بدخشان","زابل","ارزگان","نیمروز","فراه","هلمند","دایکندی","پنجشیر","کاپیسا","پروان","وردک","خوست","پکتیکا","نورستان","کنرها","لغمان","سمنگان","سرپل","جوزجان","بغلان","امیر المؤمنین","وزارت","اداره","ملا هبت الله","شیرخان بندر","تورخم","اسلام قلعه","آمو"],
  "سیاسی":    ["سیاسی","سیاست","وزیر","رئیس جمهور","پارلمان","انتخابات","حزب","دیپلماسی","سازمان ملل","امریکا","ایران","پاکستان","روسیه","چین","اتحادیه اروپا","ناتو","پنتاگون","وزارت خارجه","کنگره","سنا","معاهده","توافق","قرارداد","نشست","اجلاس","سفیر","کنسولگری","سفارت","گفتگو","مذاکره","تحریم","قطعنامه","اعتراض","اعلامیه","بیانیه","موضع","دیدار","ملاقات","مصاحبه","صدراعظم","کابینه"],
  "اقتصادی":  ["اقتصاد","اقتصادی","بازار","قیمت","پول","دلار","افغانی","بانک","تجارت","واردات","صادرات","بودجه","سرمایه","تورم","گمرک","مالیات","سرمایه‌گذاری","شرکت","کمپنی","اشتغال","بیکاری","فقر","درآمد","معاش","بانک مرکزی","نرخ ارز","بازار سرمایه","بورس","عرضه","تقاضا","بازرگانی","اقتصاد ملی","محصول","تولید","صنعت","معدن","نفت","گاز","برق","انرژی","زراعت","کشاورزی","آرد","گندم","کمک مالی"],
  "ورزشی":    ["ورزش","ورزشی","فوتبال","کرکت","المپیک","مسابقه","تیم","بازیکن","قهرمان","لیگ","والیبال","بسکتبال","تنیس","کشتی","بوکس","دو","شنا","ژیمناستیک","دوچرخه‌سواری","اسکی","اتلتیک","جام جهانی","تورنمنت","رقابت","پیروزی","شکست","نتیجه","گل","امتیاز","ورزشگاه","مربی","فدراسیون","آسیا","جهانی","ملی","ستاره","افغان","بین المللی"],
  "مهاجران":  ["مهاجر","مهاجران","پناهنده","پناهجو","اخراج","بازگشت","اروپا","ترکیه","یونان","دیپورت","ویزه","اقامت","پناهندگی","گذرنامه","مرز","قاچاق","موج","کمپ","پناهگاه","سازمان بین‌المللی مهاجرت","UNHCR","بازگشت داوطلبانه","کمک به مهاجران","پاکستان مهاجر","ایران مهاجر","آلمان","انگلستان","کانادا","استرالیا","هلند","ناروی"],
  "تکنولوژی": ["تکنولوژی","فناوری","اینترنت","موبایل","دیجیتال","هوش مصنوعی","کمپیوتر","نرم افزار","سایبر","فضایی","ماهواره","روبات","اتوماسیون","برنامه‌نویسی","اپلیکیشن","شبکه","وایرلس","بلاکچین","رمزارز","بیت‌کوین","هک","امنیت دیجیتال","داده","کلاود","سرور","پلتفرم","سوشیال میدیا","یوتیوب","گوگل","مایکروسافت","اپل","تسلا","فضا","مریخ","ناسا"],
  "علمی":     ["علم","تحقیق","دانشگاه","آموزش","تعلیم","مکتب","دانش","کشف","پزشکی","صحت","بیماری","واکسین","درمان","داروخانه","بیمارستان","دکتر","محقق","آزمایشگاه","اختراع","نوآوری","فیزیک","شیمی","زیست","ریاضی","نجوم","زمین‌شناسی","کلیما","محیط زیست","آب","هوا","تغییر اقلیم","تعلیم و تربیه","سواد","باشه"],
  "فرهنگی":  ["فرهنگ","هنر","موسیقی","ادبیات","شعر","فلم","سینما","نمایشگاه","رمضان","عید","نوروز","جشن","مراسم","آیین","سنت","قوم","مردم","تاریخ","میراث","باستان","کتاب","نویسنده","شاعر","نقاشی","خطاطی","رادیو","تلویزیون","جشنواره","موزیم","معماری","طراحی","مد","لباس"],
  "خاورمیانه":["اسرائیل","فلسطین","غزه","لبنان","سوریه","عراق","یمن","اردن","مصر","عربستان","خاورمیانه","بیروت","دمشق","بغداد","صنعا","قاهره","ریاض","تهران","حماس","حزب الله","انصارالله","حوثی","صهیونیست","رفح","موصل","کربلا","نجف","تل آویو","قدس","اورشلیم","سرباز اسرائیل","بمب","موشک","طوفان الاقصی"],
  "جهان":     ["جهان","بین‌المللی","اروپا","امریکا","آسیا","آفریقا","فرانسه","آلمان","انگلستان","روسیه","چین","هند","برزیل","ژاپن","کره","اتحادیه اروپا","سازمان ملل","ناتو","G7","G20","گروه هشت","جی هشت","بحران","جنگ جهانی","تحریم","دیپلماسی بین المللی"],
};

const ME_KEYS  = ["اسرائیل","فلسطین","غزه","لبنان","سوریه","عراق","یمن","اردن","مصر","عربستان","خاورمیانه","بیروت","دمشق","بغداد","صنعا","قاهره","ریاض","تهران"];
const AFG_KEYS = ["افغانستان","کابل","طالبان","هرات","قندهار","بلخ","ننگرهار","پکتیا","لوگر","غزنی","بامیان","فاریاب","تخار","کندز","بدخشان","زابل","ارزگان","نیمروز","فراه","هلمند","جلال آباد"];
const BREAKING_KEYS = ["فوری","عاجل","حمله","انفجار","حادثه","جنگ","کشته","بمباران","زلزله","breaking","ترور","انتحاری","تیراندازی","آتش","سقوط","بحران","فاجعه"];

function getLabel(text, brk) {
  if (!brk) return null;
  if (AFG_KEYS.some(w => text.includes(w))) return null;
  if (ME_KEYS.some(w => text.includes(w))) return "فوری | منطقه";
  return "فوری | جهان";
}

// ── Afghan Calendar ──
function gToJD(y,m,d){if(m<=2){y--;m+=12;}const A=Math.floor(y/100);const B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5;}
function sToJD(y,m,d){const E=1948320.5;const c=Math.floor((y-474)/2820);const r=((y-474)%2820)+474;return d+(m<=7?(m-1)*31:(m-1)*30+6)+Math.floor((r*682-110)/2816)+(r-1)*365+c*1029983+E-1;}
function jdToS(jd){const E=1948320.5;const j=Math.floor(jd)-E;const cyc=Math.floor(j/1029983);const rem=j%1029983;let yc;if(rem===1029982){yc=2820;}else{const a1=Math.floor(rem/366);const a2=rem%366;yc=Math.floor((2134*a1+2816*a2+2815)/1028522)+a1+1;}let yr=yc+2820*cyc+474;if(yr<=0)yr--;const yd=jd-sToJD(yr,1,1)+1;const mo=yd<=186?Math.ceil(yd/31):Math.ceil((yd-6)/30);const dy=jd-sToJD(yr,mo,1)+1;return{year:yr,month:mo,day:dy};}
function fmtDate(iso){
  const d=new Date(iso);const a=new Date(d.getTime()+AFG_OFFSET);
  const s=jdToS(gToJD(a.getUTCFullYear(),a.getUTCMonth()+1,a.getUTCDate()));
  return s.day+" "+AFGHAN_MONTHS[s.month-1]+" "+s.year+" - "+String(a.getUTCHours()).padStart(2,"0")+":"+String(a.getUTCMinutes()).padStart(2,"0");
}

// ── Text Cleaner ──
function cleanText(t){
  if(!t) return "";
  // Remove URLs
  t=t.replace(/https?:\/\/[^\s\u200c\u0600-\u06FF]*/gi,"");
  t=t.replace(/t\.me\/[^\s\u200c]*/gi,"");
  // Remove mentions and hashtags
  t=t.replace(/@[\w\d_\u0600-\u06FF]+/g,"");
  t=t.replace(/#[\w\d_\u0600-\u06FF]+/g,"");
  // Remove emojis
  t=t.replace(/[\u{1F000}-\u{1FFFF}]/gu,"");
  t=t.replace(/[\u{2600}-\u{27BF}]/gu,"");
  t=t.replace(/[\u{1F300}-\u{1F9FF}]/gu,"");
  t=t.replace(/[\u{2B00}-\u{2BFF}]/gu,"");
  t=t.replace(/[\u{2300}-\u{23FF}]/gu,"");
  t=t.replace(/[\u{FE00}-\u{FEFF}]/gu,"");
  t=t.replace(/[\u{1F1E0}-\u{1F1FF}]/gu,"");
  t=t.replace(/[\uD83C][\uDDE0-\uDDFF][\uD83C][\uDDE0-\uDDFF]/g,"");
  t=t.replace(/[\uD83C][\uDDE0-\uDDFF]/g,"");
  t=t.replace(/\uFE0F/g,"");
  t=t.replace(/\u20E3/g,"");
  // Remove HTML
  t=t.replace(/<[^>]*>/g,"");
  // Remove invisible chars
  t=t.replace(/[\u200b-\u200f\u00ad\u034f]/g,"");
  // Remove special chars used as separators
  t=t.replace(/[|«»\[\]{}]/g,"");
  // Remove lines that are only punctuation
  t=t.replace(/^\s*[:\.،؛\-─—]+\s*$/gm,"");
  // Clean up whitespace
  t=t.replace(/\n{3,}/g,"\n\n");
  t=t.replace(/[ \t]{2,}/g," ");
  t=t.split("\n").filter(l=>l.trim().length>1).join("\n");
  return t.trim();
}

function detectCat(t){
  if(!t) return "عمومی";
  for(const [cat,kws] of Object.entries(CATEGORY_KEYWORDS)){
    for(const kw of kws){if(t.includes(kw))return cat;}
  }
  return "عمومی";
}
function isBreaking(t){return t?BREAKING_KEYS.some(w=>t.includes(w)):false;}
function isMajor(t){return t?["فوری","عاجل","حمله","انفجار","جنگ","کشته شدن","بمباران","حادثه بزرگ","ترور","انتحاری"].some(w=>t.includes(w)):false;}

// ── KV Storage ──
async function savePost(env, post){
  const k = "post:" + post.id;
  if(await env.KV.get(k)) return false;
  await env.KV.put(k, JSON.stringify(post), {expirationTtl: 14*24*3600}); // 14 days
  const raw = await env.KV.get("index");
  const idx = raw ? JSON.parse(raw) : [];
  idx.unshift(post.id);
  // Keep up to 1000 posts in index
  if(idx.length > 1000){
    // Remove oldest posts from KV too
    const toDelete = idx.slice(900);
    for(const oldId of toDelete){
      await env.KV.delete("post:" + oldId);
    }
  }
  await env.KV.put("index", JSON.stringify(idx.slice(0,900)));
  return true;
}

async function getPosts(env, limit=80, cat=null){
  const raw = await env.KV.get("index");
  if(!raw) return [];
  const idx = JSON.parse(raw);
  const out = [];
  for(const id of idx){
    if(out.length >= limit) break;
    const r = await env.KV.get("post:" + id);
    if(!r) continue;
    const p = JSON.parse(r);
    if(cat && cat !== "all" && p.category !== cat) continue;
    out.push(p);
  }
  return out;
}

async function getPost(env, id){
  const r = await env.KV.get("post:" + id);
  return r ? JSON.parse(r) : null;
}

async function deletePost(env, id){
  await env.KV.delete("post:" + id);
  const raw = await env.KV.get("index");
  if(!raw) return;
  const idx = JSON.parse(raw).filter(x => x !== id);
  await env.KV.put("index", JSON.stringify(idx));
}

async function pinPost(env, id){
  await env.KV.put("pinned", id);
}

async function getPinned(env){
  return await env.KV.get("pinned");
}

// ── Analytics ──
async function trackVisit(env, ip, ua){
  try {
    const now = new Date();
    const dayKey = "visits:" + now.toISOString().slice(0,10);
    const raw = await env.KV.get(dayKey);
    const data = raw ? JSON.parse(raw) : {count:0, ips:[]};
    data.count++;
    if(ip && !data.ips.includes(ip)) data.ips.push(ip);
    if(data.ips.length > 500) data.ips = data.ips.slice(-500);
    await env.KV.put(dayKey, JSON.stringify(data), {expirationTtl: 400*24*3600});
  } catch(e){}
}

async function getAnalytics(env){
  const now = new Date();
  const result = {today:0, week:0, month:0, year:0, days:[]};
  for(let i=0; i<365; i++){
    const d = new Date(now.getTime() - i*86400000);
    const key = "visits:" + d.toISOString().slice(0,10);
    const raw = await env.KV.get(key);
    if(raw){
      const data = JSON.parse(raw);
      const count = data.count || 0;
      if(i===0) result.today = count;
      if(i<7) result.week += count;
      if(i<30) result.month += count;
      result.year += count;
      if(i<30) result.days.push({date: d.toISOString().slice(0,10), count, ips: (data.ips||[]).length});
    }
  }
  return result;
}

// ── Social Links KV ──
async function getSocialLinks(env){
  const raw = await env.KV.get("social_links");
  return raw ? JSON.parse(raw) : {twitter:true, tiktok:true, facebook:true};
}

async function setSocialLinks(env, links){
  await env.KV.put("social_links", JSON.stringify(links));
}

// ── Webhook Handler ──
async function handleUpdate(update, env){
  const msg = update.channel_post || update.message;
  if(!msg) return;
  if(msg.chat?.id?.toString() !== CHANNEL_ID) return;

  const raw = msg.caption || msg.text || "";
  const text = cleanText(raw);

  let photoId = null, isVid = false, vidFileId = null;
  if(msg.photo?.length > 0) photoId = msg.photo[msg.photo.length-1].file_id;
  else if(msg.video){
    isVid = true; vidFileId = msg.video.file_id;
    if(msg.video.thumb?.file_id) photoId = msg.video.thumb.file_id;
    else if(msg.video.thumbnail?.file_id) photoId = msg.video.thumbnail.file_id;
  }

  if(!text && !photoId && !isVid) return;

  const mid = msg.message_id;
  const ts = new Date(msg.date * 1000).toISOString();
  const cat = detectCat(text);
  const brk = isBreaking(text);
  const maj = isMajor(text);
  const rl = getLabel(text, brk);
  const lines = text.split("\n").filter(l => l.trim());
  const headline = lines[0] || "";
  const detail = lines.slice(1).join("\n") || "";

  const post = {
    id: mid.toString(), text, headline, detail,
    hasText: text.trim().length > 0,
    photoFileId: photoId, isVideo: isVid, videoFileId: vidFileId,
    telegramUrl: "https://t.me/" + CHANNEL_USERNAME + "/" + mid,
    category: cat, breaking: brk, major: maj, regionLabel: rl,
    timestamp: ts, dateStr: fmtDate(ts)
  };
  await savePost(env, post);
}

// ── Media Proxy ──
async function mediaProxy(fileId, env){
  try {
    const r = await fetch(TELEGRAM_API + "/getFile?file_id=" + fileId);
    const d = await r.json();
    if(!d.ok) return new Response("Not found", {status:404});
    const ir = await fetch("https://api.telegram.org/file/bot" + BOT_TOKEN + "/" + d.result.file_path);
    if(!ir.ok) return new Response("Error", {status:502});
    const ct = ir.headers.get("Content-Type") || "application/octet-stream";
    const isStream = ct.startsWith("video");
    return new Response(ir.body, {headers:{
      "Content-Type": ct,
      "Cache-Control": isStream ? "public,max-age=3600" : "public,max-age=86400",
      "Access-Control-Allow-Origin": "*",
      "Accept-Ranges": "bytes"
    }});
  } catch(e){ return new Response("Error", {status:500}); }
}

// ── Auth ──
const ADMIN_USER = "naser";
const ADMIN_PASS = "215130";

async function checkAuth(request){
  const auth = request.headers.get("Authorization") || "";
  if(!auth.startsWith("Basic ")) return false;
  const [u, p] = atob(auth.slice(6)).split(":");
  return u === ADMIN_USER && p === ADMIN_PASS;
}

// ── Helpers ──
function json(d, s=200){
  return new Response(JSON.stringify(d), {
    status: s,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "no-cache"
    }
  });
}

// ── API Handler ──
async function handleAPI(url, request, env){
  const p = url.pathname;

  // CORS preflight
  if(request.method === "OPTIONS"){
    return new Response(null, {headers:{
      "Access-Control-Allow-Origin":"*",
      "Access-Control-Allow-Methods":"GET,POST,DELETE,OPTIONS",
      "Access-Control-Allow-Headers":"Authorization,Content-Type"
    }});
  }

  // Public APIs
  if(p === "/api/posts") return json(await getPosts(env, parseInt(url.searchParams.get("limit")||"80"), url.searchParams.get("category")||"all"));
  if(p === "/api/breaking") return json((await getPosts(env,150)).filter(x=>x.breaking).slice(0,30));
  if(p === "/api/major") return json((await getPosts(env,150)).filter(x=>x.major).slice(0,15));
  if(p === "/api/text-only") return json((await getPosts(env,150)).filter(x=>x.hasText && !x.photoFileId && !x.isVideo).slice(0,40));
  if(p === "/api/pinned"){ const pid=await getPinned(env); return pid ? json(await getPost(env,pid)) : json(null); }
  if(p.startsWith("/api/post/")){
    const post = await getPost(env, p.replace("/api/post/",""));
    return post ? json(post) : json({error:"Not found"},404);
  }
  if(p === "/api/social") return json(await getSocialLinks(env));
  if(p.startsWith("/img/")) return mediaProxy(p.replace("/img/",""), env);
  if(p.startsWith("/vid/")) return mediaProxy(p.replace("/vid/",""), env);

  // Admin APIs (require auth)
  if(p.startsWith("/api/admin/")){
    if(!await checkAuth(request)) return new Response("Unauthorized", {status:401, headers:{"WWW-Authenticate":"Basic"}});
    if(p === "/api/admin/analytics") return json(await getAnalytics(env));
    if(p === "/api/admin/delete" && request.method==="DELETE"){
      const id = url.searchParams.get("id");
      if(id){ await deletePost(env,id); return json({ok:true}); }
    }
    if(p === "/api/admin/pin" && request.method==="POST"){
      const id = url.searchParams.get("id");
      if(id){ await pinPost(env,id); return json({ok:true}); }
    }
    if(p === "/api/admin/social" && request.method==="POST"){
      const body = await request.json();
      await setSocialLinks(env, body);
      return json({ok:true});
    }
    if(p === "/api/admin/edit" && request.method==="POST"){
      const body = await request.json();
      const post = await getPost(env, body.id);
      if(!post) return json({error:"Not found"},404);
      const updated = {...post, headline: body.headline||post.headline, detail: body.detail||post.detail, text: (body.headline||post.headline)+"\n"+(body.detail||post.detail)};
      await env.KV.put("post:"+body.id, JSON.stringify(updated), {expirationTtl:14*24*3600});
      return json({ok:true});
    }
  }

  return json({error:"Not found"}, 404);
}

// ── HTML Page ──
function getHTML(){
  return `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0,maximum-scale=1.0">
<meta name="theme-color" content="#920101">
<title>کابل تایمز | The Kabul Times</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>
:root{
  --red:#920101;--red2:rgba(146,1,1,0.1);--red3:rgba(146,1,1,0.25);
  --ink:#111;--bg:#f7f5f2;--card:#fff;
  --g1:#f0eeeb;--g2:#e0ddd9;--g3:#ccc;--g4:#aaa;--g5:#888;--g6:#555;
  --blue:#1565C0;--blue2:rgba(21,101,192,0.1);
  --sh:0 1px 8px rgba(0,0,0,0.06);
  --sh2:0 4px 24px rgba(0,0,0,0.1);
  --tr:.2s cubic-bezier(.4,0,.2,1);
  --font:'Vazirmatn',sans-serif;
}
[data-theme=dark]{
  --ink:#e8e6e3;--bg:#0e0e0e;--card:#181818;
  --g1:#1a1a1a;--g2:#262626;--g3:#333;--g4:#555;--g5:#777;--g6:#999;
  --sh:0 1px 8px rgba(0,0,0,0.3);
  --sh2:0 4px 24px rgba(0,0,0,0.5);
}
*{margin:0;padding:0;box-sizing:border-box;}
html{scroll-behavior:smooth;}
body{font-family:var(--font);background:var(--bg);color:var(--ink);direction:rtl;min-height:100vh;display:flex;flex-direction:column;transition:background .3s,color .3s;overflow-x:hidden;}

/* LOADER */
#loader{position:fixed;inset:0;z-index:9999;background:var(--bg);display:flex;align-items:center;justify-content:center;flex-direction:column;gap:18px;transition:opacity .5s,visibility .5s;}
#loader.hide{opacity:0;visibility:hidden;pointer-events:none;}
#loader .logo-img{width:220px;height:auto;object-fit:contain;animation:lPulse 1.5s ease-in-out infinite;}
@keyframes lPulse{0%,100%{opacity:.7;transform:scale(.97);}50%{opacity:1;transform:scale(1);}}
.spin{width:38px;height:38px;border:3px solid var(--g2);border-top-color:var(--red);border-radius:50%;animation:spin .7s linear infinite;}
@keyframes spin{to{transform:rotate(360deg);}}
.load-msg{font-size:0.75rem;color:var(--g5);font-weight:500;letter-spacing:.5px;}

/* HEADER */
#hdr{background:var(--red);position:sticky;top:0;z-index:200;box-shadow:0 2px 20px rgba(146,1,1,0.4);}
.hi{display:flex;align-items:center;justify-content:space-between;padding:0 12px;height:62px;max-width:1300px;margin:0 auto;gap:8px;}
.hbtn{background:none;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:8px;border-radius:8px;transition:background var(--tr);flex-shrink:0;}
.hbtn:hover{background:rgba(255,255,255,.15);}
.hbtn svg,.hbtn img{display:block;}
.logo-wrap{flex:1;display:flex;justify-content:center;cursor:pointer;}
.logo-wrap img{height:44px;width:auto;object-fit:contain;max-width:190px;}

/* CLOCKS STRIP */
#clocks{background:rgba(0,0,0,.25);border-top:1px solid rgba(255,255,255,.1);overflow:hidden;height:32px;display:flex;align-items:center;}
.clocks-inner{display:flex;align-items:center;justify-content:center;gap:0;width:100%;max-width:1300px;margin:0 auto;padding:0 12px;}
.clock-item{display:flex;align-items:center;gap:5px;padding:0 12px;border-left:1px solid rgba(255,255,255,.15);white-space:nowrap;}
.clock-item:last-child{border-left:none;}
.clock-city{color:rgba(255,255,255,.7);font-size:0.6rem;font-weight:600;}
.clock-time{color:#fff;font-size:0.68rem;font-weight:700;font-variant-numeric:tabular-nums;min-width:58px;display:inline-block;text-align:center;}

/* NAV DROPDOWN */
#navPanel{position:fixed;top:0;right:0;bottom:0;width:280px;background:var(--card);z-index:300;trans
