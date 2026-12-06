(()=>{"use strict";var e={},t={};function n(a){var r=t[a];if(void 0!==r)return r.exports;var i=t[a]={exports:{}};return e[a](i,i.exports,n),i.exports}n.m=e,n.r=e=>{"u">typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},n.rv=()=>"1.7.12",n.ruid="bundler=rspack@1.7.12";let a=["Perfect","Good","Middle","Bad","Wrong","Miss"],r={Perfect:1,Good:.95,Middle:.9,Bad:.75,Wrong:0,Miss:0};function i(e,t){if(t<=0)return"Perfect";let n=e/t;return n<=1/3?"Perfect":n<=2/3?"Good":n<=4/3?"Middle":"Bad"}function s(e){let t="Perfect";return e.forEach(e=>{a.indexOf(e)>a.indexOf(t)&&(t=e)}),t}function l(e,t){return"φ"===e?"t-gold":"V"===e?"Good"===t?"t-hd":"Middle"===t?"t-ez":"t-white":"S"===e&&"Middle"===t?"t-ez":"t-white"}function o(e){return Math.floor(100*e+1e-9)/100}function c(e){let t=Math.max(0,Math.round(e/1e3)),n=Math.floor(t/60);return`${String(n).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}let d={profile:"phirecy.profile.v1",assets:"phirecy.assets.v1",checkin:"phirecy.checkin.v1",records:"phirecy.records.v1",rks:"phirecy.rks.v1",best:"phirecy.best.v1"};function u(e,t){try{let n=localStorage.getItem(e);if(!n)return t;let a=JSON.parse(n);return a&&"object"==typeof a?a:t}catch{return t}}function p(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function f(e,t=0){return"number"==typeof e&&Number.isFinite(e)?e:t}function m(e){let t=String(e.getMonth()+1).padStart(2,"0"),n=String(e.getDate()).padStart(2,"0");return`${e.getFullYear()}-${t}-${n}`}function h(){return m(new Date)}function v(e){let t=e.split("-").map(Number);return 3!==t.length||t.some(e=>!Number.isFinite(e))?null:new Date(t[0],t[1]-1,t[2])}function b(e,t){let n=new Date(e.getFullYear(),e.getMonth(),e.getDate());return n.setDate(n.getDate()+t),n}function g(){let e=u(d.profile,{});if("string"==typeof e.uid&&e.uid)return{uid:e.uid,nickname:"string"==typeof e.nickname&&e.nickname?e.nickname:"本地用户",joinedAt:"string"==typeof e.joinedAt?e.joinedAt:new Date().toISOString(),approved:!0===e.approved};let t={uid:`p${Date.now().toString(36)}`,nickname:"本地用户",joinedAt:new Date().toISOString(),approved:!1};return p(d.profile,t),t}function $(e=g()){return Array.from(e.nickname)[0]||"ME"}function y(){let e=u(d.assets,{});return{battery:o(f(e.battery)),miaocoin:Math.max(0,Math.floor(f(e.miaocoin)))}}function w(){let e=u(d.checkin,{}),t=Array.isArray(e.days)?e.days.filter(e=>"string"==typeof e):[];return{streak:Math.max(0,Math.floor(f(e.streak))),totalDays:Math.max(0,Math.floor(f(e.totalDays,t.length))),lastDay:"string"==typeof e.lastDay?e.lastDay:"",days:t}}function x(){let e=w(),t=e.lastDay?v(e.lastDay):null;if(!t)return e;let n=new Date,a=y(),r=!1;for(let i=b(t,1);m(i)<m(n);i=b(i,1)){let t=m(i);if(0===e.streak){e.lastDay=t,r=!0;continue}if(a.battery>=1)a.battery=o(a.battery-1),e.lastDay=t,r=!0;else{e.streak=0,e.lastDay=t,r=!0;break}}return r&&(e.days.length&&(e.days=e.days.filter(e=>(v(e)?.getTime()||0)>=b(n,-62).getTime())),p(d.assets,a),p(d.checkin,e)),e}function k(){let e=x(),t=h();if(e.lastDay===t)return{newDay:!1,streak:e.streak,totalDays:e.totalDays};let n=e.lastDay?v(e.lastDay):null,a=m(b(new Date,-1));return e.streak=n&&e.lastDay===a?e.streak+1:1,e.totalDays+=1,e.lastDay=t,e.days.includes(t)||e.days.push(t),e.days=e.days.filter(e=>(v(e)?.getTime()||0)>=b(new Date,-62).getTime()),p(d.checkin,e),{newDay:!0,streak:e.streak,totalDays:e.totalDays}}function E(){let e=u(d.rks,{});return Array.isArray(e.values)?e.values.filter(e=>"number"==typeof e&&Number.isFinite(e)):[]}function S(){return function(e,t=20){return o(e.slice().sort((e,t)=>t-e).slice(0,t).reduce((e,t)=>e+t,0)/20)}(E())}function M(){let e=u(d.records,{});return(Array.isArray(e.list)?e.list:[]).filter(e=>!!e&&"object"==typeof e&&"string"==typeof e.t)}function L(e){p(d.records,{list:e.slice(0,100)})}function j(){let e=u(d.best,{}),t={};return Object.entries(e||{}).forEach(([e,n])=>{n&&"object"==typeof n&&"number"==typeof n.score&&(t[e]=n)}),t}function A(e,t){return t&&"na"!==t?`${e}:${t}`:e}function I(e,t){let n=j(),a=A(e,t);return n[a]?n[a]:t&&"na"!==t?null:n[e]||null}function T(){let e=y(),t=`电池 ${e.battery.toFixed(2)} \xb7 miaocoin ${e.miaocoin}`;document.querySelectorAll(".rks").forEach(e=>{e.textContent=E().length?`rks ${S().toFixed(2)}`:"rks —",e.title=t});let n=$();document.querySelectorAll(".avatar").forEach(e=>{e.textContent=n,e.title="个人中心"})}function H(e,t,n,a){var r,i;let s,l,c,u;try{s=JSON.parse(e)}catch{throw Error("远端 profile.json 不是有效 JSON")}if(!s||"object"!=typeof s)throw Error("远端 profile.json 结构无效");let m=s,h=g();if("string"!=typeof m.uid||!m.uid)throw Error("远端 profile.json 缺少 uid");if(m.uid!==h.uid)throw Error(`远端账户 ${m.uid} 与本机 ${h.uid} 不一致，已中止同步`);let $="string"==typeof m.nickname&&m.nickname?m.nickname:h.nickname;p(d.profile,{uid:h.uid,nickname:"remote"===a?$:h.nickname,joinedAt:"string"==typeof m.joinedAt?m.joinedAt:h.joinedAt,approved:!0===m.approved||h.approved});let x=m.assets&&"object"==typeof m.assets?m.assets:null;if(x){let e=y();p(d.assets,{battery:o(Math.max(e.battery,f(x.battery))),miaocoin:Math.max(e.miaocoin,Math.floor(f(x.miaocoin)))})}let k=m.checkin&&"object"==typeof m.checkin?m.checkin:null;if(k){let e=w(),t=Array.from(new Set([...e.days,...Array.isArray(k.days)?k.days.filter(e=>"string"==typeof e):[]])).sort(),n="string"==typeof k.lastDay&&k.lastDay>e.lastDay?k.lastDay:e.lastDay;p(d.checkin,{streak:Math.max(e.streak,Math.floor(f(k.streak))),totalDays:Math.max(e.totalDays,Math.floor(f(k.totalDays))),lastDay:n,days:t.filter(e=>(v(e)?.getTime()||0)>=b(new Date,-62).getTime())})}let S=M().length,j=(r=M(),l=[],t.split(/\r?\n/).forEach(e=>{let t=e.trim();if(t)try{let e=JSON.parse(t);e&&"object"==typeof e&&"string"==typeof e.t&&l.push(e)}catch{}}),i=l,c=new Set,u=[],[...r,...i].forEach(e=>{if(!e||"string"!=typeof e.t)return;let t=`${e.t}|${e.kind}|${e.mode}`;c.has(t)||(c.add(t),u.push(e))}),u.sort((e,t)=>e.t<t.t?1:e.t>t.t?-1:0),u.slice(0,100));L(j);let A=Array.from(new Set([...E(),...function(e){try{let t=JSON.parse(e||"{}");if(!t||"object"!=typeof t)return[];let n=t.values;return Array.isArray(n)?n.filter(e=>"number"==typeof e&&Number.isFinite(e)):[]}catch{return[]}}(n)])).sort((e,t)=>t-e).slice(0,200);p(d.rks,{values:A}),T();let I=Math.max(0,j.length-S);return`档案${"remote"===a?"采用远端昵称":"保留本机昵称"} \xb7 记录 ${j.length} 条（新增 ${I}）\xb7 rks 池 ${A.length} 条`}let q="phirecy.sync.v1",N={owner:"",repo:"",branch:"",taskBranch:"main",token:"",strategy:"remote"};function B(){try{let e=localStorage.getItem(q);if(!e)return{...N};let t=JSON.parse(e);if(!t||"object"!=typeof t)return{...N};let n=(e,t)=>"string"==typeof e?e.trim():t;return{owner:n(t.owner,N.owner),repo:n(t.repo,N.repo),branch:n(t.branch,N.branch),taskBranch:n(t.taskBranch,N.taskBranch),token:n(t.token,N.token),strategy:"local"===t.strategy?"local":"remote"}}catch{return{...N}}}function C(e){var t={...B(),...e};try{localStorage.setItem(q,JSON.stringify(t))}catch{}return t}function D(e){return`user/${e}`}function R(e){return!!(e.owner&&e.repo)}function O(e){return!!(e.owner&&e.repo&&e.token)}function P(e){return`${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}`}function z(e){return e.split("/").map(encodeURIComponent).join("/")}function U(e){return e.split("/").map(encodeURIComponent).join("/")}function F(e){if(!e.trim())throw Error("分支为空");if(/^(main|master)$/i.test(e.trim()))throw Error("拒绝写入主分支：请用 user/<uid> 或 manager 分支，再由 PR 合入 main")}async function Z(e,t,n={}){let a={Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28",...n.headers};return e.token&&(a.Authorization=`Bearer ${e.token}`),fetch(`https://api.github.com${t}`,{...n,headers:a})}async function W(e,t){let n="";try{let t=await e.json();if(t&&"object"==typeof t){let e=t.message;"string"==typeof e&&(n=`：${e}`)}}catch{}let a=401===e.status||403===e.status?"（检查 token 权限是否含 Contents 读写）":"";return Error(`${t}失败（HTTP ${e.status}）${n}${a}`)}function V(e){let t=new TextEncoder().encode(e),n="";for(let e=0;e<t.length;e+=32768)n+=String.fromCharCode(...t.subarray(e,e+32768));return btoa(n)}async function J(e,t,n){let a,r,i=await Z(e,`/repos/${P(e)}/contents/${U(t)}?ref=${encodeURIComponent(n)}`);if(404===i.status)return null;if(!i.ok)throw await W(i,`读取 ${t}`);let s=await i.json();return s&&"object"==typeof s&&"string"==typeof s.content?{text:"base64"===s.encoding?(a=atob(s.content.replace(/\s/g,"")),r=Uint8Array.from(a,e=>e.charCodeAt(0)),new TextDecoder().decode(r)):s.content,sha:"string"==typeof s.sha?s.sha:""}:null}async function G(e,t,n,a,r){if(!e.token)throw Error("需要 token 才能写入");F(n);let i=await J(e,t,n),s={message:r,content:V(a),branch:n};i?.sha&&(s.sha=i.sha);let l=await Z(e,`/repos/${P(e)}/contents/${U(t)}`,{method:"PUT",body:JSON.stringify(s)});if(!l.ok)throw await W(l,`写入 ${t}`);let o=await l.json(),c=o&&"object"==typeof o?o.content?.sha:void 0;return"string"==typeof c?c:""}async function _(e,t){let n=await Z(e,`/repos/${P(e)}/git/ref/heads/${z(t)}`);if(404===n.status)return null;if(!n.ok)throw await W(n,"读取分支");let a=await n.json(),r=a&&"object"==typeof a?a.object?.sha:void 0;if("string"!=typeof r)throw Error("分支引用缺少 commit sha");let i=await Z(e,`/repos/${P(e)}/git/commits/${r}`);if(!i.ok)throw await W(i,"读取远端提交");let s=await i.json(),l=s&&"object"==typeof s?s.tree?.sha:void 0;if("string"!=typeof l)throw Error("远端提交缺少 tree sha");return{commit:r,tree:l}}async function Q(e,t){if(!e.token)throw Error("需要 token 才能创建分支");if(F(t),await _(e,t))return"exists";let n=await Z(e,`/repos/${P(e)}`);if(!n.ok)throw await W(n,"读取仓库信息");let a=await n.json(),r=a&&"object"==typeof a?a.default_branch:void 0;if("string"!=typeof r||!r)throw Error("仓库缺少默认分支");let i=await _(e,r);if(!i)throw Error(`默认分支 ${r} 不存在`);let s=await Z(e,`/repos/${P(e)}/git/refs`,{method:"POST",body:JSON.stringify({ref:`refs/heads/${t}`,sha:i.commit})});if(!s.ok)throw await W(s,`创建分支 ${t}`);return"created"}async function K(e,t,n,a){if(!e.token)throw Error("需要 token 才能写入");F(t),await Q(e,t);let r=await _(e,t);if(!r)throw Error(`分支 ${t} 不存在`);let i=[];for(let t of n){let n=await Z(e,`/repos/${P(e)}/git/blobs`,{method:"POST",body:JSON.stringify({content:V(t.text),encoding:"base64"})});if(!n.ok)throw await W(n,`写入 ${t.path}`);let a=await n.json(),r=a&&"object"==typeof a?a.sha:void 0;if("string"!=typeof r)throw Error(`写入 ${t.path} 后未返回 sha`);i.push({path:t.path,mode:"100644",type:"blob",sha:r})}let s=await Z(e,`/repos/${P(e)}/git/trees`,{method:"POST",body:JSON.stringify({base_tree:r.tree,tree:i})});if(!s.ok)throw await W(s,"创建 tree");let l=await s.json(),o=l&&"object"==typeof l?l.sha:void 0;if("string"!=typeof o)throw Error("创建 tree 后未返回 sha");let c=await Z(e,`/repos/${P(e)}/git/commits`,{method:"POST",body:JSON.stringify({message:a,tree:o,parents:[r.commit]})});if(!c.ok)throw await W(c,"创建提交");let d=await c.json(),u=d&&"object"==typeof d?d.sha:void 0;if("string"!=typeof u)throw Error("创建提交后未返回 sha");let p=await Z(e,`/repos/${P(e)}/git/refs/heads/${z(t)}`,{method:"PATCH",body:JSON.stringify({sha:u,force:!1})});if(!p.ok)throw await W(p,"更新分支");return u}function X(e){if(!O(e))throw Error("请先在同步设置里填写 owner / repo / token")}async function Y(){let e=B();X(e);let t=g().uid,n=e.branch||D(t),a=`user/${t}`,r=await J(e,`${a}/profile.json`,n);if(!r)throw Error(`远端 ${n} 还没有 ${a}/profile.json，请先推送一次`);let i=await J(e,`${a}/records.jsonl`,n),s=await J(e,`${a}/rks.json`,n);return H(r.text,i?.text||"",s?.text||"",e.strategy)}async function ee(){let e,t,n=B();X(n);let a=g().uid,r=n.branch||D(a);F(r);let i=`user/${a}`,s="",l=await J(n,`${i}/profile.json`,r);if(l){let e=await J(n,`${i}/records.jsonl`,r),t=await J(n,`${i}/rks.json`,r);s=H(l.text,e?.text||"",t?.text||"","local")}let o=(e=g(),t=M(),{uid:e.uid,profile:`${JSON.stringify({schema:"1.0",uid:e.uid,nickname:e.nickname,joinedAt:e.joinedAt,approved:e.approved,lastSync:new Date().toISOString(),assets:y(),checkin:w()},null,2)}
`,records:t.length?`${t.map(e=>JSON.stringify(e)).join("\n")}
`:"",rks:`${JSON.stringify({schema:"1.0",values:E()},null,2)}
`}),c=await K(n,r,[{path:`${i}/profile.json`,text:o.profile},{path:`${i}/records.jsonl`,text:o.records},{path:`${i}/rks.json`,text:o.rks}],`sync(${a}): 档案 / 记录 / rks`);return`已推送到 ${r} \xb7 提交 ${c.slice(0,7)}${s?` \xb7 推送前合并：${s}`:""}`}function et(e,t=0){return"number"==typeof e&&Number.isFinite(e)?e:t}function en(e){let t={tasks:[],links:[]};return e&&"object"==typeof e&&(Array.isArray(e.tasks)&&e.tasks.forEach(e=>{if(!e||"object"!=typeof e||"string"!=typeof e.id||!e.id||"string"!=typeof e.title||!e.title)return;let n=e.reward&&"object"==typeof e.reward?e.reward:{};t.tasks.push({id:e.id,title:e.title,desc:"string"==typeof e.desc?e.desc:"",target:"string"==typeof e.target?e.target:"",kind:"added"===e.kind||"modified"===e.kind?e.kind:"either",reward:{battery:Math.max(0,et(n.battery)),coin:Math.max(0,Math.floor(et(n.coin)))},status:"closed"===e.status?"closed":"open",due:"string"==typeof e.due?e.due:""})}),Array.isArray(e.links)&&e.links.forEach(e=>{!e||"object"!=typeof e||"string"==typeof e.name&&"string"==typeof e.url&&e.url&&t.links.push({name:e.name,url:e.url})})),t}function ea(e,t,n){let a=n.split("/").map(encodeURIComponent).join("/");return`https://raw.githubusercontent.com/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}/${z(t)}/${a}?t=${Date.now()}`}async function er(){let e=B();if(R(e))try{let t=await fetch(ea(e,e.taskBranch||"main","tasks/tasks.json"),{cache:"no-store"});if(t.ok)return{file:en(await t.json()),source:`GitHub \xb7 ${e.owner}/${e.repo}@${e.taskBranch||"main"}`}}catch{}let t=await fetch(new URL("tasks/tasks.json",document.baseURI),{cache:"no-cache"});if(!t.ok)throw Error(`tasks/tasks.json 读取失败（HTTP ${t.status}）`);return{file:en(await t.json()),source:"本地 tasks/tasks.json"}}async function ei(){let e=B(),t=e=>{if(!e||"object"!=typeof e)return{};let t=e.files;return t&&"object"==typeof t?Object.fromEntries(Object.entries(t).filter(([,e])=>"string"==typeof e&&!!e)):{}};if(R(e))try{let n=await fetch(ea(e,e.taskBranch||"main","sync/manifest.json"),{cache:"no-store"});if(n.ok)return{files:t(await n.json()),source:`GitHub \xb7 ${e.owner}/${e.repo}`}}catch{}try{let e=await fetch(new URL("sync/manifest.json",document.baseURI),{cache:"no-cache"});if(e.ok)return{files:t(await e.json()),source:"本地 sync/manifest.json"}}catch{}return{files:{},source:"无基线"}}async function es(e,t){let n=B();X(n);let a=n.branch||D(e);F(a);let r=`user/${e}/submissions/${t.taskId}.json`;return await Q(n,a),await G(n,r,a,`${JSON.stringify(t,null,2)}
`,`task(${t.taskId}): 提交证据 ${e}`),r}async function el(e,t){let n=B();if(!O(n))return null;let a=n.branch||D(e),r=await J(n,`user/${e}/submissions/${t}.json`,a);return r?function(e){try{let t=JSON.parse(e);if(!t||"object"!=typeof t||"string"!=typeof t.taskId||"string"!=typeof t.t)return null;let n=Array.isArray(t.files)?t.files.flatMap(e=>{if(!e||"object"!=typeof e||"string"!=typeof e.path||"string"!=typeof e.sha256)return[];let t="added"===e.change||"modified"===e.change?e.change:"unchanged";return[{path:e.path,sha256:e.sha256,change:t}]}):[],a=t.reward&&"object"==typeof t.reward?t.reward:null;return{taskId:t.taskId,uid:"string"==typeof t.uid?t.uid:"",t:t.t,files:n,note:"string"==typeof t.note?t.note:"",status:"approved"===t.status||"rejected"===t.status?t.status:"pending",reward:a?{battery:Math.max(0,et(a.battery)),coin:Math.max(0,Math.floor(et(a.coin)))}:void 0,reviewedAt:"string"==typeof t.reviewedAt?t.reviewedAt:void 0,reviewNote:"string"==typeof t.reviewNote?t.reviewNote:""}}catch{return null}}(r.text):null}let eo="phirecy.account.v1";function ec(){try{let e=localStorage.getItem(eo);if(!e)return{uid:"",approved:!0,disabled:!1,at:"",source:"本地"};let t=JSON.parse(e);return{uid:"string"==typeof t.uid?t.uid:"",approved:!1!==t.approved,disabled:!0===t.disabled,at:"string"==typeof t.at?t.at:"",source:"string"==typeof t.source?t.source:"缓存"}}catch{return{uid:"",approved:!0,disabled:!1,at:"",source:"本地"}}}function ed(){let e=ec();return e.disabled||!e.approved}async function eu(){let e=B(),t=g().uid;if(!R(e)||!t)return ec();let n=e.branch||D(t);try{let a=await fetch(ea(e,n,`user/${t}/profile.json`),{cache:"no-store"});if(!a.ok)return ec();let r=await a.json(),i={uid:t,approved:!0===r.approved,disabled:!0===r.disabled,at:new Date().toISOString(),source:`${e.owner}/${e.repo}@${n}`};try{localStorage.setItem(eo,JSON.stringify(i))}catch{}return i}catch{return ec()}}let ep="phirecy.ui-prefs.v1",ef={indicator:!0,footer:!0};function em(){try{let e=localStorage.getItem(ep);if(!e)return{...ef};let t=JSON.parse(e);return{indicator:!1!==t.indicator,footer:!1!==t.footer}}catch{return{...ef}}}function eh(e){let t={...em(),...e};try{localStorage.setItem(ep,JSON.stringify(t))}catch{}return ev(t),t}function ev(e=em()){document.body.classList.toggle("no-indicator",!e.indicator),document.body.classList.toggle("no-footer",!e.footer)}function eb(e){return Math.floor(Math.random()*e)}function eg(e){return e[eb(e.length)]}function e$(e){let t=e.slice();for(let e=t.length-1;e>0;e--){let n=eb(e+1);[t[e],t[n]]=[t[n],t[e]]}return t}function ey(e){return Array.from(new Set(e))}function ew(e){let t=[];return e.forEach(e=>{t.push(e.pinyin),e.wrong.forEach(e=>t.push(e))}),ey(t)}function ex(e,t,n,a=3){let r=ey(t.filter(t=>t&&t!==e)).slice(0,a),i=e$(n.filter(t=>t!==e&&!r.includes(t)));for(;r.length<a&&i.length;)r.push(i.pop());return r.slice(0,a)}function ek(e){let t=[];return e.forEach(e=>{t.push(e.correct),e.wrong.forEach(e=>t.push(e))}),ey(t)}function eE(e){return"string"==typeof e?e:""}function eS(e){return Array.isArray(e)?e.filter(e=>"string"==typeof e):[]}function eM(e){let t=[];return(Array.isArray(e)?e:[]).forEach(e=>{e&&"object"==typeof e&&"string"==typeof e.prompt&&"string"==typeof e.correct&&t.push({word:e.prompt,source:eS(e.tags)[0]||"",context:eE(e.context),correct:e.correct,wrong:eS(e.wrong)})}),t}function eL(e,t){let n=[];return(Array.isArray(e)?e:[]).forEach(e=>{e&&"object"==typeof e&&("string"!=typeof e.prompt||"string"!=typeof e.correct||eE(e.qtype)===t&&n.push({qtype:t,prompt:e.prompt,correct:e.correct,also:eS(e.also),wrong:eS(e.wrong),source:eE(e.source),explain:eE(e.explain)}))}),n}function ej(e){return String(e||"").replace(/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g,"(($1)/($2))").replace(/\\sqrt\s*\{([^{}]*)\}/g,"√($1)").replace(/\\times/g,"*").replace(/\\cdot/g,"*").replace(/\\div/g,"/").replace(/sqrt\s*\(/gi,"√(").replace(/cbrt\s*\(/gi,"∛(").replace(/root\s*\(\s*3\s*,/gi,"∛(").replace(/[{}]/g,e=>"{"===e?"(":")")}function eA(e){let t=ej(e).replace(/(\d+(?:\.\d+)?)[eE]([+-]?\d+)/g,"($1*10^($2))").replace(/[×∗]/g,"*").replace(/[÷]/g,"/").replace(/[−–—]/g,"-").replace(/[（]/g,"(").replace(/[）]/g,")").replace(/\s+/g,"");if(!t)return null;let n=0,a=()=>{let e=r();for(;;)if("+"===t[n])n++,e+=r();else{if("-"!==t[n])return e;n++,e-=r()}},r=()=>{let e=i();for(;;)if("*"===t[n])n++,e*=i();else if("/"===t[n])n++,e/=i();else{if(!("√"===t[n]||"∛"===t[n]||"("===t[n]||/[0-9.]/.test(t[n]||"")))return e;e*=i()}},i=()=>{if("-"===t[n])return n++,-i();if("+"===t[n])return n++,i();let e=s();return"^"===t[n]?(n++,Math.pow(e,i())):e},s=()=>{let e=l();for(;;)if("\xb2"===t[n])n++,e*=e;else{if("\xb3"!==t[n])return e;n++,e=e*e*e}},l=()=>{if("√"===t[n])return n++,Math.sqrt(l());if("∛"===t[n])return n++,Math.cbrt(l());if("("===t[n]){n++;let e=a();if(")"!==t[n])throw Error("括号不匹配");return n++,e}let e=/^\d+(\.\d+)?/.exec(t.slice(n))||/^\.\d+/.exec(t.slice(n));if(!e)throw Error("无法解析");return n+=e[0].length,parseFloat(e[0])};try{let e=a();if(n!==t.length||!Number.isFinite(e))return null;return e}catch{return null}}function eI(e,t){let n=eA(e);return null!=n&&Math.abs(n-t)<=Math.max(1e-6,1e-6*Math.abs(t))}function eT(e){return e.replace(/[\s，。、；：？！“”‘’（）《》〈〉·—…,.;:?!"'()\[\]{}<>]/g,"")}function eH(e,t){return e+eb(t-e+1)}function eq(e){return e<0?`(${e})`:String(e)}function eN(e){for(let t=Math.floor(Math.sqrt(e));t>=2;t--)if(e%(t*t)==0){let n=e/(t*t);return 1===n?String(t):`${t}√${n}`}return`√${e}`}function eB(e,t){t<0&&(e=-e,t=-t);let n=function e(t,n){return 0===n?Math.abs(t):e(n,t%n)}(e,t)||1;return(e/=n,1==(t/=n))?String(e):`${e}/${t}`}let eC={EZ:20,HD:100,IN:1e3,AT:100};function eD(e,t){for(let n=0;n<20;n++){let n=t(e);if(null==n.answerValue||Math.abs(n.answerValue)<=eC[e]+1e-9)return n}let n="AT"===e?"IN":"IN"===e?"HD":"EZ";return console.warn(`[Phirecy] ${e} 档数量级断言连续 20 次未通过，已降档为 ${n}`),t(n)}function eR(e){let{m:t,e:n}=function(e){if(!e)return{m:0,e:0};let t=Math.abs(e),n=Math.floor(Math.log10(t)),a=Number((t/Math.pow(10,n)).toPrecision(6));return a>=10&&(a=Number((a/10).toPrecision(6)),n+=1),{m:(e<0?-1:1)*a,e:n}}(e);return`${t}\xd710^${n<0?`−${Math.abs(n)}`:n}`}function eO(e,t){return`${e}\xd710^${t<0?`−${Math.abs(t)}`:String(t)}`}function eP(e){let t="可用 8e3、8\xd710^3、8*10^3 或 8000；结果尾数 1≤|m|<10",n=[1.2,1.5,2,2.5,3,3.5,4,4.5,5,6],a=[2,2.5,3,4,5],r=()=>"AT"===e?eH(-5,5):eH(1,5),i=eC[e];for(let e=0;e<40;e++){let e=eb(3),s="",l=0;if(0===e){let e=eg(n),t=eg(a),i=r(),o=r();s=`${eO(e,i)} \xd7 ${eO(t,o)}`,l=e*t*Math.pow(10,i+o)}else if(1===e){let e=eg(n.filter(e=>e<=8)),t=eg(a.filter(t=>t*e<10)),i=Number((e*t).toPrecision(6)),o=r(),c=r();s=`(${eO(i,o)}) \xf7 (${eO(t,c)})`,l=i/t*Math.pow(10,o-c)}else{let e=eg(n),t=eg(n),a=r();s=`${eO(e,a)} + ${eO(t,a)}`,l=(e+t)*Math.pow(10,a)}if(Math.abs(l)<=i)return{kind:"input",prompt:s,hint:t,n:1,answerValue:l,answerText:eR(l),reveal:`= ${eR(l)}`}}let s="AT"===e?-1:0,l=6*Math.pow(10,s);return{kind:"input",prompt:`${eO(2,s)} \xd7 ${eO(3,s)}`,hint:t,n:1,answerValue:l,answerText:eR(l),reveal:`= ${eR(l)}`}}function ez(e){let t="填数值：整数、最简分数；也可用 √ 形式或等值小数";if("EZ"===e){let e=eb(6),n="",a=0;if(0===e){let e=eH(-9,9),t=eH(-9,9);n=`${eq(e)} + ${eq(t)}`,a=e+t}else if(1===e){let e=eH(-9,9),t=eH(-9,9);n=`${eq(e)} − ${eq(t)}`,a=e-t}else if(2===e){let e=eH(-4,4),t=eH(-4,4);n=`${eq(e)} \xd7 ${eq(t)}`,a=e*t}else if(3===e){let e=eH(-4,4);n=`${eq(e)}\xb2`,a=e*e}else if(4===e){let e=eH(1,5);n=`√${e*e}`,a=e}else{let e=eH(1,3);n=`∛${e*e*e}`,a=e}return{kind:"input",prompt:n,hint:t,n:1,answerValue:a,answerText:String(a),reveal:`= ${a}`}}if("HD"===e){let e=eb(4),n="",a=0,r="";if(0===e){let e=eH(2,9),t=eH(-30,30);n=`${eq(t)} \xf7 ${e}`,a=t/e,r=eB(t,e)}else if(1===e){let e=eH(2,99),t=Math.sqrt(e);n=`√${e}`,a=t,r=Number.isInteger(t)?String(t):eN(e)}else if(2===e){let e=eH(-9,9),t=eH(2,9);n=`${eq(e)} \xd7 ${t}`,r=String(a=e*t)}else{let e=eH(-9,9),t=eH(2,9),i=eH(-9,9);n=`${eq(e)} + ${t} \xd7 ${eq(i)}`,r=String(a=e+t*i)}return{kind:"input",prompt:n,hint:t,n:1,answerValue:a,answerText:r,reveal:`= ${r}`}}if("IN"===e){if(18>eb(100))return eP(e);let n=eb(5),a="",r=0,i="";if(0===n){let e=eH(-6,6);a=`${eq(e)}\xb3`,i=String(r=e**3)}else if(1===n){let e=eH(2,9),t=eH(-5,5);a=`${e}^0 + ${eq(t)}`,i=String(r=1+t)}else if(2===n){let[e,t,n]=eg([["sin30\xb0",.5,"1/2"],["cos60\xb0",.5,"1/2"],["tan45\xb0",1,"1"],["sin45\xb0",Math.SQRT1_2,"√2/2"],["cos45\xb0",Math.SQRT1_2,"√2/2"]]),s=eH(2,4);a=`${s} \xd7 ${e}`,r=s*t,i=n.includes("√")?`${s}√2/2`:"1"===n?String(s):eB(s,2)}else if(3===n){let e=eH(2,15),t=eH(2,15);a=`${e}\xb2 − ${t}\xb2`,i=String(r=e*e-t*t)}else{let e=eH(4,12),t=eH(4,12);a=`√${e*e*t*t}`,i=String(r=e*t)}return{kind:"input",prompt:a,hint:t,n:1,answerValue:r,answerText:i,reveal:`= ${i}`}}if(18>eb(100))return eP(e);let n="",a=0,r="";if(0===eb(2)){let e=eH(2,5),i=eH(1,3);return{kind:"input",prompt:n=`${e}^(−${i})`,hint:t,n:1,answerValue:a=1/Math.pow(e,i),answerText:r=eB(1,Math.pow(e,i)),reveal:`= ${r}`}}let i=eH(2,40),s=eH(2,40),l=i+s,o=i*s;return{kind:"input",prompt:n=`√(${l} + 2√${o})`,hint:t,n:1,answerValue:a=Math.sqrt(i)+Math.sqrt(s),answerText:r=`${eN(i)} + ${eN(s)}`,reveal:`= ${r}`}}function eU(e){return e.replace(/^\s*\d+\s*[.．、]\s*/,"").trim()}function eF(e){return e.replace(/（[^）]*）|\([^)]*\)/g,"").trim()}function eZ(e,t){let n=ey(e.flatMap(e=>[e.correct,...e.wrong])),a=e$(e).slice(0,4);if(a.length<4)throw Error(`${t}题库不足 4 条`);let r=1===eb(2),i=eb(4),s=new Set,l=a.map((e,t)=>{let a=e.correct;(t===i?r:!r)&&(a=ex(e.correct,e.wrong,n,3).filter(e=>!s.has(e))[0]||e.wrong[0]||"释义有误"),t!==i&&s.add(a);let l=`《${e.source||"未注篇目"}》${e.context?`「${e.context}」`:""}`;return`${l}${e.word}：${a}`});return{kind:"single",prompt:`下列四项${t}解释中，选出${r?"有误":"正确"}的一项`,hint:`四项均注篇目与出处句；只有一项${r?"有误":"正确"}`,n:4,choices:l,answerIndex:i,reveal:`${a[i].word}：${a[i].correct}`}}function eW(e,t){let n=eU(e.prompt);if(n.includes("作者")){let a=e.tags[0]?`《${e.tags[0]}》`:n.replace(/的作者.*$/,""),r=t?eF(e.wrong[0]||"无名氏"):eF(e.correct);return`${a}的作者是${r}`}return`${n}：${t?e.wrong[0]||"说法有误":e.correct}`}function eV(e){let t="",n=0,a="";if("EZ"===e){let e=eb(4);if(0===e){let e=eH(-8,8),a=eH(-3,3),r=eH(2,4);t=`${eq(e)} + ${eq(a)} \xd7 ${r}`,n=e+a*r}else if(1===e){let e=eH(-3,3),a=eH(-3,3),r=eH(2,3);t=`(${eq(e)} + ${eq(a)}) \xd7 ${r}`,n=(e+a)*r}else if(2===e){let e=eH(2,9),a=eH(-5,5),r=eH(-12,12);t=`${eq(r)} − ${eq(e*a)} \xf7 ${e}`,n=r-a}else{let e=eH(2,9),a=eH(-6,6),r=eH(-10,10);t=`(${eq(r)} + ${eq(e*a-r)}) \xf7 ${e}`,n=a}a=String(n)}else if("HD"===e){let e=eb(4);if(0===e){let e=eH(-9,9),a=eH(-9,9),r=eH(-19,19),i=eH(2,9);t=`${eq(e)} \xd7 ${eq(a)} − ${eq(r*i)} \xf7 ${i}`,n=e*a-r}else if(1===e){let e=eH(-9,9),a=eH(-9,9),r=eH(2,4),i=eH(-20,20);t=`(${eq(e)} + ${eq(a)}) \xd7 ${r} − ${eq(i)}`,n=(e+a)*r-i}else if(2===e){let e=eH(-9,9),a=eH(-9,9),r=eH(2,9),i=eH(-9,9);t=`${eq(e)} − ${eq(a)} \xd7 ${r} + ${eq(i)}`,n=e-a*r+i}else{let e=eH(2,9),r=eH(2,9),i=eH(2,9);t=`${eq(e)} \xd7 ${eq(r)} \xf7 ${i}`,n=e*r/i,a=eB(e*r,i)}a||(a=String(n))}else if("IN"===e){let e=eb(5);if(0===e){let e=eH(-12,12),a=eH(-9,9),r=eH(2,9);t=`${eq(e)}\xb2 − ${eq(a)} \xd7 ${r}`,n=e*e-a*r}else if(1===e){let e=eH(2,9),a=eH(-4,4);t=`√${e*e} + ${eq(a)}\xb3`,n=e+a**3}else if(2===e){let e=eH(4,15),r=eH(2,7);t=`(${e})\xb2 \xf7 ${r}`,n=e*e/r,a=eB(e*e,r)}else if(3===e){let e=eH(2,9),a=eH(-5,5),r=eH(2,6);t=`${e}^0 + ${eq(a)} \xd7 ${r}`,n=1+a*r}else{let e=eH(5,15),a=eH(2,12);t=`${e}\xb2 − ${a}\xb2`,n=e*e-a*a}a||(a=String(n))}else{let e=eb(3);if(0===e){let e=eH(2,25),r=eH(2,25),i=eH(-9,9);t=`√(${e+r} + 2√${e*r}) + ${eq(i)}`,n=Math.sqrt(e)+Math.sqrt(r)+i,a=`${eN(e)} + ${eN(r)}${i<0?` − ${Math.abs(i)}`:i>0?` + ${i}`:""}`}else if(1===e){let e=eH(2,5),r=eH(1,3),i=eH(2,6);t=`${e}^(−${r}) \xd7 ${i}`,n=i/Math.pow(e,r),a=eB(i,Math.pow(e,r))}else{let e=eH(5,12),r=eH(1,4),i=eH(-9,9);t=`(${e}\xb2 − ${r}\xb2) \xf7 ${e-r} + ${eq(i)}`,a=String(n=e+r+i)}a||(a=String(n))}return{kind:"input",prompt:t,hint:"填数值：整数、最简分数；也可用 √ 形式或等值小数",n:1,answerValue:n,answerText:a,reveal:`= ${a}`}}function eJ(e,t){let n=1===e?"":-1===e?"−":String(e),a=`${n}x`;return t>0?a+=` + ${t}`:t<0&&(a+=` − ${Math.abs(t)}`),a}function eG(e,t,n){let a="",r=(e,t)=>{if(!e)return;let n=Math.abs(e),r=`${t&&1===n?"":n}${t}`;a?a+=(e<0?" − ":" + ")+r:a=(e<0?"−":"")+r};return r(e,"x\xb2"),r(t,"x"),n&&r(n,""),a||"0"}function e_(e,t){let n=Array(e.length+t.length-1).fill(0);return e.forEach((e,a)=>t.forEach((t,r)=>{n[a+r]+=e*t})),n}function eQ(e){let t=["","","\xb2","\xb3","⁴"],n="";for(let a=e.length-1;a>=0;a--){let r=e[a];if(!r)continue;let i=Math.abs(r),s=0===a?String(i):1===a?`${1===i?"":i}x`:`${1===i?"":i}x${t[a]||`^${a}`}`;n?n+=(r<0?" − ":" + ")+s:n=(r<0?"−":"")+s}return n||"0"}let eK=[2,3,5,6,7,10,11,13,14,15,17,19,21,22,23,26,29,30];function eX(e,t,n){var a,r,i,s,l,o,c,d;if("py1"===e){let e,n,r,i;return e=ew(a=t.py),r=ex((n=eg(a)).pinyin,n.wrong,e,3),i=e$([n.pinyin,...r]),{kind:"single",prompt:`「${n.word}」中「${n.char}」的读音是？`,hint:n.context?`语境：${n.context}`:"四选一",n:1,choices:i,answerIndex:i.indexOf(n.pinyin),reveal:`${n.char} → ${n.pinyin}`}}if("py2"===e){let e,n,a,i;return e=ew(r=t.py),n=e$(r).slice(0,4),a=eb(4),{kind:"single",prompt:"下列四项读音中，选出读音正确的一项",hint:"四项分别来自不同字，只有一项的拼音正确",n:4,choices:i=n.map((t,n)=>{let r=n===a?t.pinyin:ex(t.pinyin,t.wrong,e,1)[0]||t.pinyin;return`${t.char} \xb7 ${r}`}),answerIndex:a,reveal:`正确项：${i[a]}`}}if("py3"===e)return function(e){let t=ew(e),n=e$(e).slice(0,16);if(n.length<16)throw Error("拼音条目不足 16 条，无法生成四组题");let a=[],r=[];for(let e=0;e<4;e++){let i=[],s=0===e?-1:eb(4);for(let a=0;a<4;a++){let r=n[4*e+a],l=s===a?ex(r.pinyin,r.wrong,t,1)[0]||r.wrong[0]:null;i.push(`${r.char} \xb7 ${l||r.pinyin}`)}a.push(i),r.push(0===e)}return{kind:"groups",prompt:"下列四组读音中，选出全部正确的一组",hint:"只有一组的四个读音都正确",n:16,groups:a,answerIndex:0,reveal:"每一组逐项核对；只有一组没有错音"}}(t.py);if("py4"===e)return function(e){let t=ew(e),n=e$(e).slice(0,16);if(n.length<16)throw Error("拼音条目不足 16 条，无法生成十六项多选");let a=5+eb(2),r=new Set(e$([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,a)),i=[],s=[];return n.forEach((e,n)=>{if(r.has(n)){let a=ex(e.pinyin,e.wrong,t,1)[0]||e.wrong[0];i.push(`${e.char} \xb7 ${a}`),s.push(n)}else i.push(`${e.char} \xb7 ${e.pinyin}`)}),{kind:"multi",prompt:"下列 16 项读音中，选出所有读音有误的项",hint:"全部选对才计分；多选或漏选均判错",n:16,items:i,answerSet:s,reveal:`共 ${s.length} 项有误`}}(t.py);if("py5"===e)return function(e){let t=ew(e),n=e$(e).slice(0,16);if(n.length<16)throw Error("拼音条目不足 16 条，无法生成十六项改正");let a=new Set(e$([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,4)),r=[],i=[],s=[];n.forEach((e,n)=>{if(a.has(n)){let n=ex(e.pinyin,e.wrong,t,1)[0]||e.wrong[0];r.push(`${e.char} \xb7 ${n}`),i.push(e.pinyin),s.push(e.pinyin)}else r.push(`${e.char} \xb7 ${e.pinyin}`),i.push(null)});let l=e$(t.filter(e=>!s.includes(e))).slice(0,2);return{kind:"replace",prompt:"下列 16 项读音中，把有误的项改成正确读音",hint:"先点有误的读音，再在下方选替换项；正确的项不用改",n:16,items:r,itemKeys:i,options:e$(ey([...s,...l])),reveal:"共 4 项需要改正"}}(t.py);if("cy1"===e){let e,n,a,r;return e=ek(i=t.idiom),a=ex((n=eg(i)).correct,n.wrong,e,3),r=e$([n.correct,...a]),{kind:"single",prompt:`「${n.word}」的意思是？`,hint:n.context?`提示：${n.context}`:"四选一",n:1,choices:r,answerIndex:r.indexOf(n.correct),reveal:`${n.word}：${n.correct}`}}if("cy2"===e){let e,n,a,r;return e=eg(s=t.idiom),n=s.filter(t=>t.word!==e.word&&t.correct===e.correct),a=[],e$(s).forEach(t=>{a.length>=3||t.word===e.word||t.correct===e.correct||n.some(e=>e.word===t.word)||a.push(t)}),r=e$([e.word,...a.map(e=>e.word)]),{kind:"single",prompt:`与释义「${e.correct}」对应的成语是？`,hint:"反向选择；同义成语已去重",n:1,choices:r,answerIndex:r.indexOf(e.word),reveal:`${e.correct} → ${e.word}`}}if("cy3"===e){let e,n,a,r;return e=ek(l=t.idiom),n=e$(l).slice(0,4),a=eb(4),{kind:"single",prompt:"下列四项中，选出释义有误的一项",hint:"只有一项的释义是错的",n:4,choices:r=n.map((t,n)=>{if(n===a){let n=ex(t.correct,t.wrong,e,1)[0]||t.wrong[0]||"释义有误";return`${t.word}：${n}`}return`${t.word}：${t.correct}`}),answerIndex:a,reveal:`错误项：${r[a]}`}}if("cy4"===e){let e,n,a,r,i,s,l,c;return e=ek(o=t.idiom),n=e$(o).slice(0,4),i=ex((r=n[a=eb(4)]).correct,r.wrong,e,1)[0]||r.wrong[0]||"释义有误",s=n.map((e,t)=>`${e.word}：${t===a?i:e.correct}`),l=n.map((e,t)=>t===a?r.correct:null),c=e$(e.filter(e=>e!==r.correct&&e!==i)).slice(0,2),{kind:"replace",prompt:"下列四项中，把释义有误的一项改正",hint:"先点有误的一项，再在下方选正确释义",n:4,items:s,itemKeys:l,options:e$(ey([r.correct,...c])),reveal:`${r.word} 的正确释义：${r.correct}`}}if("gw1"===e)return function(e){let t=e.filter(e=>eT(e.text).length>0);if(!t.length)throw Error("古诗文数据不足");let n=eg(t),a=eT(n.text);return{kind:"write",prompt:`《${n.title}》\xb7 ${n.author} \xb7 上句：${n.prev}`,hint:"逐字默写下一句；每字一格，标点不计",n:a.length,writeLines:[a],perChar:!0,reveal:`${n.prev}${n.text}`}}(t.poems);if("gw2"===e)return eZ(t.words,"实词");if("gw3"===e)return eZ(t.funcs,"虚词");if("gw4"===e){let e,n;return e=eg(t.lits),n=1===eb(2),{kind:"single",prompt:`判断正误：${eW(e,n)}`,hint:e.context||"文学常识判断",n:1,choices:["正确","错误"],answerIndex:+!!n,reveal:eW(e,!1)}}if("gw5"===e)return function(e){let t=eg(e),n=eU(t.prompt).includes("作者"),a=e=>n?eF(e):e,r=a(t.correct),i=ey(e.map(e=>a(e.correct)).concat(t.wrong.map(a))).filter(e=>e&&e!==r),s=e$([r,...e$(i).slice(0,3)]);if(s.length<4)throw Error("文学常识题库不足");return{kind:"single",prompt:`${eU(t.prompt)}？`,hint:t.context||"四选一",n:4,choices:s,answerIndex:s.indexOf(r),reveal:`${eU(t.prompt)}：${t.correct}`}}(t.lits);if("h1"===e){let e,n,a;return e=ey((c=t.chem).flatMap(e=>[e.correct,...e.wrong])),a=e$([(n=eg(c)).correct,...ex(n.correct,n.wrong,e,3)]),{kind:"single",prompt:n.prompt,hint:n.context||"四选一",n:1,choices:a,answerIndex:a.indexOf(n.correct),reveal:`${n.prompt}：${n.correct}`}}if("h2"===e)return function(e){let t=ey(e.flatMap(e=>[e.correct,...e.wrong])),n=e$(e).slice(0,4);if(n.length<4)throw Error("化学题库不足 4 条");let a=eb(4),r=ex(n[a].correct,n[a].wrong,t,1)[0]||n[a].wrong[0]||"表述有误";return{kind:"single",prompt:"下列四项化学表述中，选出有误的一项",hint:"只有一项表述错误",n:4,choices:n.map((e,t)=>`${e.prompt}：${t===a?r:e.correct}`),answerIndex:a,reveal:`错误项应为：${n[a].correct}`}}(t.chem);if("h3"===e)return function(e,t="HD"){let n="EZ"===t?e.filter(e=>e.z<=20):e,a=n.length>=4?n:e;if(a.length<4)throw Error("元素题库不足 4 条");let r=eg(a),i=e=>`${e.symbol} \xb7 ${e.name}`,s=eb(4),l="",o="",c=[];if(0===s)l=`元素符号「${r.symbol}」对应的元素名称是？`,o=r.name,c=a.map(e=>e.name);else if(1===s)l=`元素「${r.name}」的符号是？`,o=r.symbol,c=a.map(e=>e.symbol);else if(2===s)l=`原子序数 Z = ${r.z} 的元素是？`,o=i(r),c=a.map(i);else{let e=r.config&&r.config.length?r.config:null;e?(l=`电子层排布为 ${e.join(", ")}（由内到外）的元素是？`,o=i(r),c=a.filter(e=>e.config&&e.config.length).map(i)):(l=`元素「${r.name}」的符号是？`,o=r.symbol,c=a.map(e=>e.symbol))}let d=e$(ey(c.filter(e=>e&&e!==o))).slice(0,3),u=e$([o,...d]);return{kind:"single",prompt:l,hint:r.category?`类别：${r.category}`:"四选一",n:1,choices:u,answerIndex:u.indexOf(o),reveal:`${i(r)} \xb7 Z=${r.z}${null!=r.period?` \xb7 第 ${r.period} 周期`:""}${r.groupName?` ${r.groupName}`:""}${r.config?.length?` \xb7 电子层 ${r.config.join(", ")}`:""}`}}(t.elements,n);if("tz1"===e){let e,n,a;return e=ey((d=t.tzSingle).flatMap(e=>[e.correct,...e.wrong])),a=e$([(n=eg(d)).correct,...ex(n.correct,n.wrong,e,3)]),{kind:"single",prompt:n.prompt,hint:n.source?`依据：${n.source}`:"四选一",n:1,choices:a,answerIndex:a.indexOf(n.correct),reveal:n.explain||n.correct}}if("tz2"===e){let e,n,a,r;return a=e$([...n=ey([(e=eg(t.tzMulti)).correct,...e.also]),...e.wrong]),r=[],a.forEach((e,t)=>{n.includes(e)&&r.push(t)}),{kind:"multi",prompt:e.prompt,hint:"全部选对才计分；多选或漏选均判错",n:1,items:a,answerSet:r,reveal:e.explain||`正确项共 ${n.length} 项`}}if("tz3"===e){let e,n,a,r,i;return a=Math.max(6,Math.min(20,Math.ceil((n=eT((e=eg(t.passages)).text)).length/3))),r=n.slice(0,a),i=n.slice(a),{kind:"write",prompt:`默写补全 \xb7 ${e.ref}`,hint:`已给出开头：${r}`,n:i.length,writeLines:[i],perChar:!1,reveal:e.text}}if("m1"===e)return eD(n,ez);if("m2"===e)return eD(n,eV);if("m3"===e)return function(e){let t="",n=[],a="";if("EZ"===e){let e=eH(2,9),a=eH(-9,9),r=eH(-20,20);t=`${eJ(e,r)} = ${e*a+r}`,n=[a]}else if("HD"===e){let e=eH(-9,9),a=eH(-9,9);t=`${eG(1,-(e+a),e*a)} = 0`,n=[e,a]}else if("IN"===e){let e=eH(2,4),a=eH(-6,6),r=eH(-6,6);t=`${eG(e,-e*(a+r),e*a*r)} = 0`,n=[a,r]}else{let e=eH(-6,6),a=eg([-7,-5,-3,-1,1,3,5,7]);t=`${eG(2,-(a+2*e),e*a)} = 0`,n=[e,a/2]}return a=1===n.length?`x = ${n[0]}`:n.map(e=>`x = ${eB(2*e,2)}`).join("，"),{kind:"input",prompt:`解方程：${t}`,hint:"填根：形如 x=2；多个根用逗号分隔，分数可写 1/2",n:1,answerRoots:n,answerText:a,reveal:`= ${a}`}}(n);if("m4"===e)return function(e){let t="",n=[],a="";if("EZ"===e){let e=eg([-9,-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8,9]),r=eg([-9,-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8,9]);t=`展开：(${eJ(1,e)})(${eJ(1,r)})`,a=eQ(n=e_([e,1],[r,1]))}else if("HD"===e){let e=eH(-9,9),r=eH(-9,9);t=`因式分解：${eG(1,-(e+r),e*r)}`,n=[e*r,-(e+r),1],a=`(${eJ(1,-e)})(${eJ(1,-r)})`}else if("IN"===e){let e=eH(2,4),r=eH(-9,9),i=eH(2,4),s=eH(-9,9);t=`展开：(${eJ(e,r)})(${eJ(i,s)})`,a=eQ(n=e_([r,e],[s,i]))}else{let e=eH(2,3),r=eH(-6,6),i=eH(-6,6);n=e_([e],e_([-r,1],[-i,1])),t=`因式分解：${eG(n[2],n[1],n[0])}`,a=`(${eJ(e,-e*r)})(${eJ(1,-i)})`}return{kind:"input",prompt:t,hint:"填展开式或分解式；乘法用 *，乘方用 ^，如 (x+2)(x+3) 或 x^2+5x+6",n:1,answerPoly:n,answerText:a,reveal:`= ${a}`}}(n);throw Error(`未接入的测试方式：${e}`)}let eY=new URL("./",document.baseURI),e0=new Map,e1=new Set(["py1","py2","py3","py4","py5","cy1","cy2","cy3","cy4","gw1","gw2","gw3","gw4","gw5","h1","h2","h3","tz1","tz2","m1","m2","m3","m4"]),e2="random",e7=["EZ","HD","IN","AT"],e3=document.getElementById("view"),e4=e=>String(null==e?"":e).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function e6(e){return e instanceof Error?e.message:String(e)}function e5(e){let t=0;for(let n of e)"("===n||"（"===n?t++:(")"===n||"）"===n)&&(t=Math.max(0,t-1));return e+")".repeat(t)}async function e9(e){let t=e instanceof URL?e:new URL(e,eY),n=t.href;if(e0.has(n))return e0.get(n);let a=await fetch(t,{cache:"no-cache"});if(!a.ok)throw Error(`${t.pathname} 读取失败（HTTP ${a.status}）`);let r=await a.json();return e0.set(n,r),r}let e8=null,te=null,tt=null;async function tn(){return e8||(e8=await e9("bank/stdtime.json")),te||(te=await e9("bank/level.json")),tt||(tt=await e9("bank/manifest.json")),e8}function ta(){document.querySelectorAll(".topnav [data-nav]").forEach(e=>{e.classList.toggle("on","exam"===e.dataset.nav)})}let tr=["语文","数学","化学","团章","随机测试"];function ti(e){return e.startsWith("py")?"pinyin":e.startsWith("cy")?"idiom":"gw1"===e||"gw2"===e||"gw3"===e||"gw4"===e||"gw5"===e?"gushiwen":e.startsWith("m")?"trig":"h3"===e?"elements":e.startsWith("h")?"knowledge":"tz3"===e?"overview":e.startsWith("tz")?"data":""}function ts(e,t,n){return"数学"===e&&"trig"===t?"数学运算":n}async function tl(){let e;ta(),document.title="Phirecy \xb7 考测";try{e=await tn()}catch(e){e3.innerHTML=`<section class="page"><div class="warn">数值表读取失败：${e4(e6(e))}</div></section>`;return}let t=Object.entries(e.methods),n=0,a=[],r=[];tr.filter(e=>"随机测试"!==e).forEach(e=>{let n=tt?.subjects.find(t=>t.id===e||t.name===e);(n?.knowledge||[]).forEach(n=>{t.filter(([t,a])=>a.subject===e&&ti(t)===n.id).length>0&&r.push({sub:e,kpId:n.id,label:ts(e,n.id,n.name),href:`#/exam/${encodeURIComponent(e)}/${encodeURIComponent(n.id)}`})})});let i=e=>{let s=tr[n],l=tr[(n-1+tr.length)%tr.length],o=tr[(n+1)%tr.length],c=tt?.subjects.find(e=>e.id===s||e.name===s),d=ed(),u=c?.en||"",p="";"随机测试"===s?(u="RANDOM",p=`<button class="kp" data-go="#/exam/random" ${d?"disabled":""}>
        <span>随机测试</span><b>ALL</b><em>全部学科 \xb7 计入 rks 与奖励</em></button>`):p=(c?.knowledge||[]).map(e=>({kp:e,n:t.filter(([t,n])=>n.subject===s&&ti(t)===e.id).length})).filter(e=>e.n>0).map(({kp:e,n:t})=>{let n=ts(s,e.id,e.name),a=`<span>${e4(n)}</span><b>${e4(e.en||e.id.toUpperCase())}</b><em>${t} 个方式</em>`;return`<button class="kp" data-go="#/exam/${encodeURIComponent(s)}/${encodeURIComponent(e.id)}" ${d?"disabled":""}>${a}</button>`}).join("")||'<div class="empty">该学科暂无考测方式</div>',e3.innerHTML=`<section class="page">
      ${ed()?'<div class="warn">账户未通过审批或已被禁用：当前只允许练习，考测入口已置灰。</div>':""}
      <div class="pick">
        <div class="rail">
          <button class="back" data-go="#/" aria-label="返回主页">‹</button>
          <button class="dice" id="examDice" aria-label="本页随机">🎲</button>
        </div>
        <button class="side-label" data-side="${e4(l)}">${e4(l)}</button>
        <div class="pick-main">
          <div class="subject">
            <div class="subject-cn">${e4(s)}</div>
            <div class="subject-en">${e4(u)}</div>
          </div>
          <div class="vline"></div>
          <div class="kp-grid">${p}</div>
        </div>
        <button class="side-label" data-side="${e4(o)}">${e4(o)}</button>
      </div>
      <div class="foot-hint">
        <span id="examDiceHint">骰子：在本页随机一个知识点</span>
        <span>\xb7</span><span>正常随机不会进入下一级页面，也不会自动开始测试</span>
        <span>\xb7</span><span>10 秒内连点 10 次 → 随机测试</span>
      </div>
    </section>`;let f=e3.querySelector(".pick-main");f&&e&&(f.classList.remove("dir-left","dir-right"),f.offsetWidth,f.classList.add(`dir-${e}`)),e3.querySelectorAll("[data-side]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.side||"",a=tr.indexOf(t);if(a<0||a===n)return;let r=a===(n+1)%tr.length?"right":"left";n=a,i(r)}));let m=document.getElementById("examDice");m?.addEventListener("click",()=>{let e=performance.now();for(;a.length&&e-a[0]>1e4;)a.shift();if(a.push(e),a.length>=10){a.length=0,location.hash="#/exam/random";return}if(!r.length)return;let t=r[Math.floor(Math.random()*r.length)],s=tr.indexOf(t.sub);if(s<0)return;if(s!==n){let e=s>n?"right":"left";n=s,i(e)}let l=e3.querySelector(`.kp[data-go="${t.href}"]`);if(!l)return;e3.querySelectorAll(".kp").forEach(e=>e.classList.remove("picked")),l.classList.add("picked");let o=document.getElementById("examDiceHint");o&&(o.textContent=`已随机：${t.sub} \xb7 ${t.label}（再点换一个；10 秒内连点 10 次 → 随机测试）`)})};i(null)}let to={h3:{EZ:"前 20 号元素",HD:"全元素"}};function tc(e){return!!te?.dual?.[e]}function td(e){let t=te?.dual?.[e];return t?Object.keys(t):[]}function tu(e,t){return te?.dual?.[e]?.[t]}function tp(e){let t=te?.fixed[e];return null==t||t<=5?"EZ":t<=10?"HD":t<=15?"IN":"AT"}async function tf(e,t){ta(),document.title="Phirecy \xb7 考测 \xb7 语文 \xb7 古诗文";let n=[];try{n=await tk()}catch{n=[]}let a={gw1:"默写",gw2:"实词",gw3:"虚词",gw4:"常识判断",gw5:"常识四选一"},r=t.filter(([e])=>e1.has(e)),i=n[0]?.id||"",s=r[0]?.[0]||"gw1",l=()=>{let t=n.find(e=>e.id===i),o=[];n.forEach(e=>{let t=e.folder||"",n=o.find(e=>e.name===t);n||(n={name:t,list:[]},o.push(n)),n.list.push(e)});let c=I(s,null);e3.innerHTML=`<section class="page">
      <div class="sel">
        <div class="sel-list">
          <div class="sel-head">
            <button class="back" data-go="#/exam" aria-label="返回学科">‹</button>
            <b>语文 \xb7 古诗文</b>
            <span class="spacer"></span>
            <button class="dice" id="poemDice" aria-label="随机篇目">🎲</button>
          </div>
          ${n.length?o.map(e=>`
            ${e.name?`<div class="tagline">${e4(e.name)}</div>`:""}
            ${e.list.map(e=>`
              <button class="mrow ${e.id===i?"on":""}" data-poem="${e4(e.id)}">
                <span>${e4(e.title)}<small class="bestline">${e4(e.author||"佚名")}</small></span>
                <i class="badge t-white">篇</i>
              </button>`).join("")}`).join(""):'<div class="empty">暂无古诗文篇目。</div>'}
        </div>
        <div class="sel-detail">
          <h3>${e4(t?.title||"古诗文")}</h3>
          <p>${e4(t?.author||"选择篇目后开始")}</p>
          <div class="math-only">
            <div class="tagline">模式（以难度级展示）</div>
            <div class="levelstrip modes">${r.map(([t])=>`
              <button class="lv ${tp(t).toLowerCase()} ${s===t?"on":""}" data-gwmode="${t}">${e4(a[t]||e.methods[t].name)}<small>定数 ${te?.fixed[t]??"—"}</small></button>`).join("")}</div>
          </div>
          <p class="bestline">${c?`最佳成绩：${e4(c.grade)} \xb7 ${Math.floor(c.score).toLocaleString("zh-CN")}（${c.count??"—"} 题）`:"最佳成绩：暂无记录"}</p>
          <div class="actions" style="justify-content:center;margin-top:16px">
            <button class="btn" data-start ${t?"":"disabled"}>开始</button>
            <a class="btn ghost" href="#/exam">返回学科</a>
          </div>
        </div>
      </div>
      <div class="foot-hint"><span>先选篇目，再选模式（默写 / 实词 / 虚词 / 常识）</span><span>\xb7</span><span>默写一轮只考所选篇目</span></div>
    </section>`,e3.querySelectorAll("[data-poem]").forEach(e=>e.addEventListener("click",()=>{i=e.dataset.poem||i,l()})),e3.querySelectorAll("[data-gwmode]").forEach(e=>e.addEventListener("click",()=>{s=e.dataset.gwmode||s,l()})),document.getElementById("poemDice")?.addEventListener("click",()=>{n.length&&(i=n[Math.floor(Math.random()*n.length)].id,l())}),e3.querySelector("[data-start]")?.addEventListener("click",()=>{i&&(location.hash=`#/exam/play/${s}/na/1/${encodeURIComponent(i)}`)})};l()}async function tm(e,t=""){let n;ta();try{n=await tn()}catch(e){e3.innerHTML=`<section class="page"><div class="warn">数值表读取失败：${e4(e6(e))}</div></section>`;return}let a=Object.entries(n.methods).filter(([,t])=>t.subject===e);if(!a.length){location.hash="#/exam";return}let r=(t?a.filter(([e])=>ti(e)===t):a).filter(([e])=>"tz3"!==e),i=tt?.subjects.find(t=>t.id===e)?.knowledge.find(e=>e.id===t)?.name||"",s=t?ts(e,t,i):"";if(document.title=`Phirecy \xb7 考测 \xb7 ${e}${s?" \xb7 "+s:""}`,!r.length){e3.innerHTML=`<section class="page"><div class="empty">「${e4(s||t)}」暂无考测方式。</div>
      <div style="margin-top:12px"><button class="back" data-go="#/exam">‹</button></div></section>`;return}if("gushiwen"===t)return void await tf(n,r);let l=r.find(([e])=>e1.has(e)),o={mode:l?l[0]:r[0][0],level:"EZ",count:0},c=e=>n.methods[e];o.count=c(o.mode).N0;let d=[];if(r.some(([e])=>"gw1"===e))try{d=await tk()}catch{d=[]}let u=d[0]?.id||"",p=[],f=()=>{var t;let n,a,i,l,m,h,v,b,g,$,y=c(o.mode),w=e=>"数学"===c(e).subject||tc(e)?o.level:tp(e);tc(o.mode)&&!td(o.mode).includes(o.level)&&(o.level=td(o.mode)[0]||"EZ");let x="gw1"===o.mode?{poems:d,poemId:u}:void 0;e3.innerHTML=`<section class="page">
      <div class="sel">
        <div class="sel-list">
          <div class="sel-head">
            <button class="back" data-go="#/exam" aria-label="返回学科">‹</button>
            <b>${e4(e)}${s?` \xb7 ${e4(s)}`:""}</b>
            <span class="spacer"></span>
            <button class="dice" id="subDice" aria-label="本页随机">🎲</button>
          </div>
          ${r.map(([e,t])=>{let n="数学"===t.subject||tc(e)?o.level:null,a=I(e,n),r=a?`<small class="bestline">最佳 ${e4(a.grade)} \xb7 ${Math.floor(a.score).toLocaleString("zh-CN")}</small>`:"";return`<button class="mrow ${o.mode===e?"on":""}" data-mode="${e}" ${e1.has(e)?"":"disabled"}>
              <span>${e4(t.name)}${r}</span>
              ${e1.has(e)?`<i class="badge t-${w(e).toLowerCase()}">${w(e)}</i>`:'<span class="grade-none">M3</span>'}
            </button>`}).join("")}
        </div>
        ${t=o.mode,n="数学"===y.subject,a=tc(t),i="gw1"===t,m=(l=y.t0)*(null==y.n?1:y.n)*o.count,h=a&&!td(t).includes(o.level)?td(t)[0]:o.level,v=n?`<div class="math-only">
        <div class="tagline">难度（数学）：四档任选，每档一个固定定数 <button class="lv-help" data-help="math" aria-label="难度说明">?</button></div>
        <div class="levelstrip">${e7.map(e=>{let n=te?.math[t]?.[e];return`<button class="lv ${e.toLowerCase()} ${o.level===e?"on":""}" data-level="${e}">${e}<small>${null==n?"—":n}</small></button>`}).join("")}</div>
      </div>`:a?`<div class="math-only">
        <div class="tagline">难度（元素）：两档任选 <button class="lv-help" data-help="element" aria-label="难度说明">?</button></div>
        <div class="levelstrip dual">${td(t).map(e=>`
          <button class="lv ${e.toLowerCase()} ${h===e?"on":""}" data-level="${e}">${e4(to[t]?.[e]||e)}<small>${e} \xb7 ${tu(t,e)??"—"}</small></button>`).join("")}</div>
      </div>`:`<div class="math-only">
        <div class="tagline">难度：固定一项，不可切换</div>
        <div class="levelstrip one"><div class="lv ${tp(t).toLowerCase()} on">${tp(t)}<small>${te?.fixed[t]??"—"}</small></div></div>
      </div>`,b=i&&x?`<div class="math-only">
        <div class="tagline">篇目（一轮只考所选篇目，不跨篇抽句）</div>
        <select class="input" id="poemSel">${x.poems.map(e=>`
          <option value="${e4(e.id)}" ${e.id===x.poemId?"selected":""}>${e4(e.folder?`${e.folder} \xb7 ${e.title}`:e.title)}</option>`).join("")}</select>
      </div>`:"",g=i?'<div class="numline">逐字格：每字一格 \xb7 3 选 1 \xb7 标点跳过</div>':`<div class="numline">题目数：<span class="stepper"><button data-step="-1">−</button><b>${o.count}</b><button data-step="1">+</button></span><span style="color: var(--muted)">（共 ${Math.round(m)} 秒）</span></div>`,`<div class="sel-detail">
    <h3>${e4(y.name)}</h3>
    <p>目标 ≤ ${l} 秒 / 项 \xb7 ${function(e,t){if(tc(e)){var n,a;return`定数 ${tu(e,t)??"—"}（${n=e,a=t,to[n]?.[a]||a}）`}let r=te?.fixed[e];if(null!=r)return`定数 ${r}`;let i=te?.math[e]?.[t];return`定数 ${null==i?"—":i}（${t} 档固定）`}(t,o.level)}</p>
    <p>${e4({py1:"一词四拼音选一，干扰项含近音",py2:"四项读音里只有一项正确",py3:"16 个读音分四组，选出全对的一组",py4:"16 项中选出全部有误的读音，全对才计分",py5:"点有误读音后选替换项，全部改正才计分",cy1:"成语选释义",cy2:"释义选成语，同义成语已去重",cy3:"四项中选出释义有误的一项",cy4:"指出并改正释义有误的一项",gw1:"给上句默写下句，每字一格、标点不计",gw2:"四项实词解释中选出正确或有误的一项",gw3:"四项虚词解释中选出正确或有误的一项",gw4:"文学常识正误判断",gw5:"文学常识四选一",h1:"化学要点四选一，选出正确表述",h2:"四项化学表述中选出有误的一项",h3:"由符号 / 名称 / 原子序数 / 电子排布推断元素",tz1:"团章条文四选一",tz2:"团章多选，全部选对才计分",tz3:"给开头补全团章条文，标点不计",m1:"单次运算，输入数值或最简分数",m2:"多次运算，输入数值或最简分数",m3:"解方程，输入根（多根用逗号分隔）",m4:"整式乘法或因式分解，输入多项式"}[t]||"")}</p>
    <p class="bestline">${($=I(t,n||a?h:null))?`最佳成绩：${e4($.grade)} \xb7 ${Math.floor($.score).toLocaleString("zh-CN")}（${$.count??"—"} 题）`:"最佳成绩：暂无记录"}</p>
    ${g}
    ${v}
    ${b}
    <div class="actions" style="justify-content:center;margin-top:16px">
      <button class="btn" data-start ${e1.has(o.mode)?"":"disabled"}>开始</button>
      <a class="btn ghost" href="#/exam">返回学科</a>
    </div>
  </div>`}
      </div>
      <div class="foot-hint"><span id="subDiceHint">骰子：在本页随机高亮一个方式</span><span>\xb7</span><span>10 秒内连点 10 次 → 随机测试</span><span>\xb7</span><span>gw1 一轮只考所选篇目</span></div>
    </section>`,e3.querySelectorAll("[data-mode]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.mode;t&&e1.has(t)&&(o.mode=t,o.count=c(t).N0,tc(t)&&(o.level=td(t)[0]||"EZ"),f())})),e3.querySelectorAll("[data-level]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.level;t&&(o.level=t,f())})),e3.querySelectorAll("[data-help]").forEach(e=>e.addEventListener("click",()=>(function(e){if(document.querySelector(".modal-mask"))return;let t="element"===e?`<p><b>前 20 号元素（EZ \xb7 定数 4）</b>：题池仅 H–Ca（Z ≤ 20），适合入门。</p>
       <p><b>全元素（HD \xb7 定数 8）</b>：题池为整张元素表，干扰项也来自全表。</p>
       <p>定数用于 rks 换算与难度标注，数值越大表示该档越难。</p>`:`<p><b>定数</b>用于 rks 换算与难度标注，数值越大越难；四档区间：EZ 1–5、HD 6–10、IN 11–15、AT 16–20。</p>
       <p><b>时间档</b>：每题在 <b>1/3</b> 目标时间内完成记 Perfect，<b>2/3</b> 内记 Good，<b>4/3</b> 内记 Middle，超时记 Bad，答错记 Wrong。</p>
       <p>评级按总分：φ ≥ 1,000,000（全 Perfect）、V ≥ 950,000、S ≥ 900,000，依次向下。</p>`,n=document.createElement("div");n.className="modal-mask",n.innerHTML=`<div class="modal">
    <h4>难度级说明</h4>
    ${t}
    <div class="modal-actions"><button class="btn" data-close>知道了</button></div>
  </div>`,document.body.appendChild(n),n.addEventListener("click",e=>{let t=e.target;(t===n||t.closest("[data-close]"))&&n.remove()})})(e.dataset.help||"math"))),e3.querySelectorAll("[data-step]").forEach(e=>e.addEventListener("click",()=>{let t=Number(e.dataset.step);o.count=Math.max(1,Math.min(30,o.count+t)),f()}));let k=document.getElementById("poemSel");k?.addEventListener("change",()=>{u=k.value}),e3.querySelector("[data-start]")?.addEventListener("click",()=>{if(!e1.has(o.mode))return;if(ed())return void alert("账户未通过审批或已被禁用，当前只允许练习。");if("gw1"===o.mode){if(!u)return;location.hash=`#/exam/play/gw1/na/1/${encodeURIComponent(u)}`;return}let e="数学"===c(o.mode).subject||tc(o.mode)?o.level:"na";location.hash=`#/exam/play/${o.mode}/${e}/${o.count}`});let E=document.getElementById("subDice"),S=document.getElementById("subDiceHint");E?.addEventListener("click",()=>{let e=performance.now();for(;p.length&&e-p[0]>1e4;)p.shift();if(p.push(e),p.length>=10){p.length=0,location.hash="#/exam/random";return}let t=Array.from(e3.querySelectorAll(".mrow:not([disabled])"));if(!t.length)return;t.forEach(e=>e.classList.remove("picked"));let n=t[Math.floor(Math.random()*t.length)];n.classList.add("picked"),S&&(S.textContent=`已随机：${n.querySelector("span")?.textContent||""}（再点换一个；10 秒内连点 10 次 → 随机测试）`)})};f()}async function th(){ta(),document.title="Phirecy \xb7 考测 \xb7 随机测试";let e={count:8,cap:"AT"},t=[["EZ","EZ",5],["HD","HD",10],["IN","IN",15],["AT","AT",20]],n=()=>{let a=t.find(([t])=>t===e.cap)||t[3];e3.innerHTML=`<section class="page">
      <div class="sel">
        <div class="sel-list">
          <div class="sel-head">
            <button class="back" data-go="#/exam" aria-label="返回学科">‹</button>
            <b>随机测试</b>
            <span class="spacer"></span>
          </div>
          <button class="mrow on"><span>随机测试</span><span class="grade-none">全部学科</span></button>
          <div class="tagline" style="margin-top:12px">随机池最高档：${e4(e.cap)}（定数 ≤ ${a[2]}）</div>
        </div>
        <div class="sel-detail">
          <h3>随机测试</h3>
          <p>从全部学科按难度上限抽题，逐题结算；单次 L 取抽中各方式定数按题数加权平均。</p>
          <p>计入 rks 与奖励 \xb7 电池 +0.25 \xd7 得分率 \xb7 miaocoin +100 \xd7 得分率</p>
          <div class="numline">题目数：<span class="stepper"><button data-step="-1">−</button><b>${e.count}</b><button data-step="1">+</button></span></div>
          <div class="math-only">
            <div class="tagline">难度上限（随机池最高档）</div>
            <div class="levelstrip">${t.map(([t])=>`<button class="lv ${t.toLowerCase()} ${e.cap===t?"on":""}" data-cap="${t}">${t}<small>≤ ${"EZ"===t?5:"HD"===t?10:"IN"===t?15:20}</small></button>`).join("")}</div>
          </div>
          <div class="actions" style="justify-content:center;margin-top:16px">
            <button class="btn" data-start>开始</button>
            <a class="btn ghost" href="#/exam">返回学科</a>
          </div>
        </div>
      </div>
      <div class="foot-hint"><span>随机测试计入 rks 与奖励</span><span>\xb7</span><span>先经入口页确认题数与难度上限，再开始</span></div>
    </section>`,e3.querySelectorAll("[data-step]").forEach(t=>t.addEventListener("click",()=>{e.count=Math.max(1,Math.min(30,e.count+Number(t.dataset.step))),n()})),e3.querySelectorAll("[data-cap]").forEach(t=>t.addEventListener("click",()=>{let a=t.dataset.cap;a&&(e.cap=a,n())})),e3.querySelector("[data-start]")?.addEventListener("click",()=>{ed()?alert("账户未通过审批或已被禁用，当前只允许练习。"):location.hash=`#/exam/play/random/${e.cap}/${e.count}`})};n()}let tv=null,tb=null,tg=null;function t$(){tb&&(tb(),tb=null)}let ty={Perfect:"t-gold",Good:"t-hd",Middle:"t-ez",Bad:"t-at",Wrong:"t-in",Miss:"t-miss"};function tw(e){return"single"===e.kind&&e.choices&&null!=e.answerIndex?e.choices[e.answerIndex]:"groups"===e.kind&&e.groups&&null!=e.answerIndex?e.groups[e.answerIndex].join("；"):"multi"===e.kind&&e.answerSet?e.answerSet.map(t=>e.items?.[t]||"").join("；")||"无":"replace"===e.kind?(e.itemKeys||[]).some(e=>e)?"见解析":"全部正确":"write"===e.kind?(e.writeLines||[]).join("；"):e.answerText||""}function tx(e,t){let n=tt?.subjects.find(t=>t.id===e),a=n?.knowledge.find(e=>e.id===t);return a&&"string"==typeof a.data?a.data:null}async function tk(){tt||await tn();let e=tx("语文","gushiwen");if(!e)return[];let t=await e9(e),n=[];return(Array.isArray(t)?t:[]).forEach(e=>{e&&"object"==typeof e&&"string"==typeof e.id&&"string"==typeof e.title&&"string"==typeof e.file&&n.push({id:e.id,title:e.title,author:"string"==typeof e.author?e.author:"",file:e.file,folder:"string"==typeof e.folder?e.folder:void 0})}),n}async function tE(e){let t=tx("语文","gushiwen");if(!t)throw Error("清单缺少古诗文数据");let n=new URL("./",new URL(t,eY)),a=await e9(new URL(e.file,n)),r=a&&"object"==typeof a?a.lines:null,i=[];return(Array.isArray(r)?r:[]).forEach(e=>{if(e&&"object"==typeof e){let t=e.text;"string"==typeof t&&t.trim()&&i.push(t)}}),i}async function tS(e){var t;let n,a=await e9(e),r=new URL("./",new URL(e,eY));return t=(await Promise.all(a.map(async e=>{try{return{title:e.title,author:e.author,data:await e9(new URL(e.file,r))}}catch{return null}}))).filter(e=>null!=e),n=[],t.forEach(e=>{let t=e.data;if(!t||"object"!=typeof t)return;let a=t.lines;if(!Array.isArray(a))return;let r=a.map(e=>e&&"object"==typeof e?eE(e.text):"").filter(e=>e.length>0);for(let t=1;t<r.length;t++)n.push({title:e.title,author:e.author,prev:r[t-1],text:r[t]})}),n}async function tM(e){var t,n,a,r,i,s;tt||await tn();let l={py:[],idiom:[],words:[],funcs:[],lits:[],chem:[],elements:[],tzSingle:[],tzMulti:[],passages:[],poems:[]},o=e===e2,c=t=>o||t.some(t=>e.startsWith(t));if(c(["py"])){let e,n=tx("语文","pinyin");if(!n)throw Error("清单缺少拼音数据");if(t=await e9(n),e=[],(Array.isArray(t)?t:[]).forEach(t=>{if(!t||"object"!=typeof t)return;let n="string"==typeof t.word?t.word:"",a="string"==typeof t.context?t.context:"";Array.isArray(t.targets)&&t.targets.forEach(t=>{if(!t||"object"!=typeof t||"string"!=typeof t.char||"string"!=typeof t.pinyin)return;let r=Array.isArray(t.wrong)?t.wrong.filter(e=>"string"==typeof e):[];e.push({word:n,context:a,char:t.char,pinyin:t.pinyin,wrong:r})})}),l.py=e,l.py.length<16)throw Error("拼音题库不足 16 条")}if(c(["cy"])){let e,t=tx("语文","idiom");if(!t)throw Error("清单缺少成语数据");if(n=await e9(t),e=[],(Array.isArray(n)?n:[]).forEach(t=>{if(!t||"object"!=typeof t||"string"!=typeof t.prompt||"string"!=typeof t.correct)return;let n=Array.isArray(t.wrong)?t.wrong.filter(e=>"string"==typeof e):[];e.push({word:t.prompt,correct:t.correct,wrong:n,context:"string"==typeof t.context?t.context:""})}),l.idiom=e,l.idiom.length<8)throw Error("成语题库不足 8 条")}if(c(["gw1"])){let e=tx("语文","gushiwen");if(!e)throw Error("清单缺少古诗文数据");if(l.poems=await tS(e),!l.poems.length)throw Error("古诗文题库为空")}if(c(["gw2"])){let e=tx("语文","content-words");if(!e)throw Error("清单缺少实词数据");if(l.words=eM(await e9(e)),l.words.length<4)throw Error("实词题库不足 4 条")}if(c(["gw3"])){let e=tx("语文","function-words");if(!e)throw Error("清单缺少虚词数据");if(l.funcs=eM(await e9(e)),l.funcs.length<4)throw Error("虚词题库不足 4 条")}if(c(["gw4","gw5"])){let e,t=tx("语文","literature");if(!t)throw Error("清单缺少文学常识数据");if(a=await e9(t),e=[],(Array.isArray(a)?a:[]).forEach(t=>{t&&"object"==typeof t&&"string"==typeof t.prompt&&"string"==typeof t.correct&&e.push({prompt:t.prompt,subject:eE(t.subject),context:eE(t.context),tags:eS(t.tags),correct:t.correct,wrong:eS(t.wrong)})}),l.lits=e,l.lits.length<4)throw Error("文学常识题库不足 4 条")}if(c(["h"])){let e,t=tx("化学","knowledge");if(!t)throw Error("清单缺少化学要点数据");if(r=await e9(t),e=[],(Array.isArray(r)?r:[]).forEach(t=>{t&&"object"==typeof t&&"string"==typeof t.prompt&&"string"==typeof t.correct&&e.push({prompt:t.prompt,context:eE(t.context),correct:t.correct,wrong:eS(t.wrong)})}),l.chem=e,l.chem.length<4)throw Error("化学题库不足 4 条")}if(c(["h3"])){let e,t=tx("化学","elements");if(!t)throw Error("清单缺少元素表数据");if(i=await e9(t),e=[],(Array.isArray(i)?i:[]).forEach(t=>{!t||"object"!=typeof t||Number.isInteger(t.z)&&"string"==typeof t.symbol&&"string"==typeof t.name&&e.push({z:t.z,symbol:t.symbol,name:t.name,config:Array.isArray(t.config)?t.config.filter(e=>"number"==typeof e):void 0,outer:"number"==typeof t.outer?t.outer:void 0,period:"number"==typeof t.period||"string"==typeof t.period?t.period:void 0,groupName:"string"==typeof t.groupName?t.groupName:void 0,category:"string"==typeof t.category?t.category:void 0})}),l.elements=e,l.elements.length<4)throw Error("元素题库不足 4 条")}if(c(["tz1","tz2"])){let e=tx("团章","data");if(!e)throw Error("清单缺少团章条文数据");let t=await e9(e);if(l.tzSingle=eL(t,"single"),l.tzMulti=eL(t,"multi"),!l.tzSingle.length||!l.tzMulti.length)throw Error("团章题库不完整")}if(c(["tz3"])){let e,t,n=tx("团章","overview");if(!n)throw Error("清单缺少团章总览数据");if(s=await e9(n),e=[],(Array.isArray(t=s&&"object"==typeof s?s.sections:null)?t:[]).forEach(t=>{if(!t||"object"!=typeof t)return;let n=t.items;(Array.isArray(n)?n:[]).forEach(t=>{if(!t||"object"!=typeof t)return;let n=eE(t.ex),a=/^([^：]{1,16})：([\s\S]+)$/.exec(n),r=a?a[1]:eE(t.ref),i=a?a[2]:n;eT(i).length>=20&&e.push({ref:r,text:i})})}),l.passages=e,!l.passages.length)throw Error("团章默写素材为空")}return l}async function tL(e,t,n,a=""){let l,u;if(ed()){e3.innerHTML='<section class="page"><div class="warn">账户未通过审批或已被禁用，当前只允许练习。</div><a class="btn" href="#/practice">去练习</a></section>';return}t$(),ta();let f=e===e2,m="gw1"===e,v=Math.max(1,Math.min(30,Number(n)||(f?8:1))),b=e7.includes(t)?t:null;try{l=await tn()}catch(e){e3.innerHTML=`<section class="page"><div class="warn">数值表读取失败：${e4(e6(e))}</div></section>`;return}let g=f?{subject:"综合",group:"随机",name:"随机测试",n:1,nRule:"items",t0:1,N0:8,judge:"mixed"}:l.methods[e];if(!g||!f&&!e1.has(e)){e3.innerHTML='<section class="page"><div class="warn">该测试方式尚未接入。</div><a class="btn" href="#/exam">返回</a></section>';return}document.title=`Phirecy \xb7 考测 \xb7 ${g.name}`,e3.innerHTML='<section class="page"><div class="empty">正在生成题目…</div></section>',await tj();let $=b?te?.dual?.[e]?.[b]??te?.math[e]?.[b]??0:te?.fixed[e]??te?.dual?.[e]?.EZ??0;try{if(m){if(!a)throw Error("未选择篇目：请先在次选择页选一篇");let e=(await tk()).find(e=>e.id===a);if(!e)throw Error("找不到所选篇目");let t=await tE(e),n=function(e,t,n){let a=n.map(e=>e.trim()).filter(e=>eT(e).length>0);if(!a.length)throw Error("该篇没有可默写的句子");let r=[],i=0;for(let e of a){if(r.length>=6)break;let t=eT(e).length;if(r.length&&i+t>48)break;r.push(e),i+=t}let s=ey(r.flatMap(e=>Array.from(eT(e)))),l=Array.from("之乎者也而以其为于不有无人天地山水风月日云花"),o=r.map(e=>Array.from(e).filter(e=>""!==e.trim()&&(""===e.trim()||""!==eT(e))).map(e=>{let t=e$(s.filter(t=>t!==e)).slice(0,2);for(;t.length<2;){let n=eg(l.filter(n=>n!==e&&!t.includes(n)));if(!n)break;t.push(n)}return{ch:e,opts:e$([e,...t])}}));return{kind:"write",prompt:`《${e}》\xb7 ${t||"佚名"} \xb7 逐字默写`,hint:"每字一格 3 选 1；1/2/3 选字 \xb7 Backspace 退格 \xb7 ←/→ 换句 \xb7 Enter 提交",n:o.reduce((e,t)=>e+t.length,0),writeLines:r.map(e=>eT(e)),charGrid:o,rawLines:r,perChar:!0,reveal:r.join("")}}(e.title,e.author,t);n.t0=g.t0,n.levelValue=$,u=[n]}else{let t=await tM(e);if(f){let e="EZ"===b?5:"HD"===b?10:"IN"===b?15:20,n=Object.entries(l.methods).filter(([e])=>e1.has(e)&&"gw1"!==e).flatMap(([t,n])=>{if("数学"===n.subject){let a=e7.filter(n=>(te?.math[t]?.[n]??0)<=e);if(!a.length)return[];let r=a[a.length-1],i=4.5*Math.max(1,a.length-1);return a.map(e=>({mode:t,meta:n,level:e,levelValue:te?.math[t]?.[e]??0,weight:e===r?i:1}))}return[{mode:t,meta:n,level:"EZ",levelValue:te?.fixed[t]??te?.dual?.[t]?.EZ??0}]}).filter(t=>t.levelValue<=e);u=function(e,t,n){let a=[],r=0;for(;a.length<n;){if(r++>40*n)throw Error("随机题目生成失败");let i=function(e){if(1===e.length)return e[0];let t=0;if(e.forEach(e=>{t+=Math.max(0,e.weight??1)}),t<=0)return eg(e);let n=Math.random()*t;for(let t of e)if((n-=Math.max(0,t.weight??1))<0)return t;return e[e.length-1]}(e);try{let e=eX(i.mode,t,i.level);e.t0=i.meta.t0,e.levelValue=i.levelValue,a.push(e)}catch{}}return a}(n.length?n:Object.entries(l.methods).filter(([e])=>e1.has(e)).map(([e,t])=>({mode:e,meta:t,level:"EZ",levelValue:te?.fixed[e]??te?.dual?.[e]?.EZ??0})),t,v)}else u=function(e,t,n,a,r,i){let s=[];for(let l=0;l<a;l++){let a=eX(e,n,r);a.t0=t.t0,a.levelValue=i,s.push(a)}if(s.length!==a)throw Error("题量生成失败");return s}(e,g,t,v,b||"EZ",$)}}catch(e){e3.innerHTML=`<section class="page"><div class="warn">题目生成失败：${e4(e6(e))}</div><a class="btn" href="#/exam">返回</a></section>`;return}if(!location.hash.startsWith("#/exam/play")&&!location.hash.startsWith("#/exam/random"))return;let w=u.reduce((e,t)=>e+t.n,0),x=function(e){let t=e.reduce((e,t)=>e+t,0)||1,n=e.map(e=>1e6*e/t),a=n.map(e=>Math.floor(e)),r=1e6-a.reduce((e,t)=>e+t,0),i=n.map((e,t)=>({i:t,f:e-Math.floor(e)})).sort((e,t)=>t.f-e.f);for(let e=0;r>0&&i.length;e++,r--)a[i[e%i.length].i]+=1;return a}(u.map(e=>e.n)),I=e=>(e.t0??g.t0)*e.n*1e3,H=u.reduce((e,t)=>e+I(t),0),q=0,N=0,B=0,C=0,D=[],R=[],O=!1,P=!1,z=null,U=null,F=0,Z=performance.now(),W=0,V=performance.now(),J=!1,G=()=>F+(J?0:performance.now()-Z),_=()=>W+(J?0:performance.now()-V),Q=()=>{if(J)return;let e=performance.now();F+=e-Z,W+=e-V,J=!0},K=()=>{J&&(Z=performance.now(),V=performance.now(),J=!1)};tg={pause:Q,resume:K,active:()=>!P};let X=null,Y=!1,ee=window.visualViewport,et=()=>{ee&&(document.documentElement.style.setProperty("--vvh",`${ee.height}px`),X&&(X.style.maxHeight=`${Math.max(180,ee.height-96)}px`))},en=()=>{X&&(X.remove(),X=null),document.body.classList.remove("dock-open"),Y&&(ee?.removeEventListener("resize",et),Y=!1)},ea=e=>(en(),(X=document.createElement("div")).className="qdock",X.innerHTML=`<div class="qdock-inner">${e}</div>`,document.body.appendChild(X),document.body.classList.add("dock-open"),ee&&(ee.addEventListener("resize",et),Y=!0),et(),X);e3.innerHTML=`<section class="page">
    <div class="exam-frame t-gold" id="examFrame">
      <div class="bars">
        <div class="brow"><span class="btime" id="tTotal">00:00 / 00:00</span><div class="bar"><div class="fill" id="fTotal" style="width:0%"></div></div></div>
        <div class="brow"><span class="btime" id="tQ">00:00 / 00:00</span><div class="bar">
          <div class="fill" id="fQ" style="width:0%"></div>
          <div class="tick good" style="left:25%"></div><div class="tick middle" style="left:50%"></div><div class="tick bad" style="left:100%"></div>
        </div></div>
      </div>
      <div id="qArea"></div>
      <div class="qfoot"><span id="qNo">1 / ${u.length}</span><span id="lastTier">上题评分：—</span><span class="dots" id="dots"></span></div>
    </div>
    <div class="foot-hint"><span>总时间到会强制提交，未答记 Miss</span><span>\xb7</span><span>倒计时按 performance.now() 差值</span></div>
  </section>`;let er=document.getElementById("examFrame"),ei=document.getElementById("qArea"),es=document.getElementById("dots"),el=document.getElementById("tTotal"),eo=document.getElementById("tQ"),ec=document.getElementById("fTotal"),eu=document.getElementById("fQ"),ep=()=>{es.innerHTML=u.map((e,t)=>`<i class="${t<q?"done":t===q?"now":""}"></i>`).join("")},ef="",eh=()=>{let e=u[q],t=O||P||!e?null:i(_()/1e3,I(e)/1e3),n=t?[...D,t]:D,a=n.length?s(n):"Perfect",r=`exam-frame ${em().indicator?ty["Wrong"===a||"Miss"===a?"Bad":a]:"t-white"}`;r!==ef&&(er.className=r,ef=r)},ev=0,eb=()=>{if(P)return;let e=G(),t=_();el.textContent=`${c(e)} / ${c(H)}`,eo.textContent=`${c(t)} / ${c(I(u[q]))}`,ec.style.width=`${Math.min(100,e/H*100)}%`;let n=I(u[q]);(eu.style.width=`${Math.min(100,t/(4*n/3)*100)}%`,eh(),e>=H)?ew():ev=requestAnimationFrame(eb)},ew=()=>{var t,n;let a,r,i,l,c,m,v,x,I;if(P)return;for(P=!0,tg=null,en(),cancelAnimationFrame(ev);D.length<u.length;){let e=u[D.length];D.push("Miss"),R.push({prompt:e.prompt,answer:tw(e),reveal:e.reveal,tier:"Miss"})}let q=Math.min(G(),H),O=s(D),z=(t=N)>=1e6-1e-6?"φ":t>=95e4?"V":t>=9e5?"S":t>=8e5?"A":t>=7e5?"B":t>=6e5?"C":t>=5e5?"D":t>=4e5?"E":"F",U=f?u.reduce((e,t)=>e+(t.levelValue??0)*t.n,0)/w:$,F=o(U*((window.__rksQ||{})[z]??0));p(d.rks,{values:[...E(),F].slice(-200)});let Z=(a=Math.max(0,Math.min(1,(n={mode:e,name:g.name,subject:g.subject,level:b,count:u.length,correct:C,score:N,total:H,grade:z,worst:O,rksSingle:F}).score/1e6)),r=o(.25*a),i=Math.floor(100*a),(l=y()).battery=o(l.battery+r),l.miaocoin+=i,p(d.assets,l),c=k(),(m=M()).unshift({t:new Date().toISOString(),day:h(),kind:"exam",subject:n.subject,mode:n.mode,name:n.name,level:n.level??null,count:n.count,correct:n.correct,score:n.score,total:n.total,grade:n.grade,worst:n.worst,rate:a,battery:r,coin:i,rks:n.rksSingle}),L(m),v=j(),(I=v[x=A(n.mode,n.level)])&&!(n.score>I.score)||(v[x]={score:n.score,grade:n.grade,t:new Date().toISOString(),level:n.level??null,count:n.count},p(d.best,v)),T(),{battery:r,coin:i,streak:c.streak,checkedIn:c.newDay});tv={mode:e,name:g.name,subject:g.subject,level:b,levelValue:U,count:u.length,score:N,tiers:D,details:R,done:B,correct:C,elapsed:q,total:H,grade:z,worst:O,rksSingle:F,rksTotal:S(),rewardBattery:Z.battery,rewardCoin:Z.coin,checkinStreak:Z.streak,newCheckin:Z.checkedIn},T(),location.hash="#/exam/result"},ex=e=>{if(O||P)return;O=!0,en(),U&&(U(),U=null);let t=_(),n=u[q],a=e?i(t/1e3,I(n)/1e3):"Wrong";D.push(a),N=Math.min(1e6,N+Math.round(x[q]*r[a])),B++,e&&C++,R.push({prompt:n.prompt,answer:tw(n),reveal:n.reveal,tier:a}),Q(),document.getElementById("lastTier").textContent=`上题评分：${a.toUpperCase()}`,eh(),ep(),ei.innerHTML=`<div class="judge">
      <span class="big ${ty[a]}">${a.toUpperCase()}</span>
      <span class="tag">结算停留 1 s \xb7 总时间暂停</span>
      <div class="judge-ans">正确答案：${e4(tw(n)||"—")}</div>
    </div>`;let s=window.setTimeout(()=>{window.clearTimeout(s),ek()},1e3),l=()=>{window.clearTimeout(s),z&&(ei.removeEventListener("click",z),z=null),ek()};z=l,window.setTimeout(()=>{O&&z===l&&ei.addEventListener("click",l)},0)},ek=()=>{if(!P){if(z&&(ei.removeEventListener("click",z),z=null),q++,O=!1,q>=u.length)return void ew();W=0,V=performance.now(),K(),ep(),eh(),eE()}},eE=()=>{U&&(U(),U=null),en();let e=u[q];document.getElementById("qNo").textContent=`${q+1} / ${u.length}`;let t=`<div class="q">${e4(e.prompt)}</div><div class="qhint">${e4(e.hint)}</div>`;if("single"===e.kind&&e.choices)t+=`<div class="choices">${e.choices.map((e,t)=>`
        <button class="choice" data-choice="${t}"><b>${"ABCD"[t]||t+1}</b><span>${e4(e)}</span></button>`).join("")}</div>`;else if("groups"===e.kind&&e.groups)t+=`<div class="group-choice">${e.groups.map((e,t)=>`
        <button class="group-card" data-choice="${t}">
          <em>${"ABCD"[t]}</em>
          ${e.map(e=>`<span>${e4(e)}</span>`).join("")}
        </button>`).join("")}</div>`;else if("multi"===e.kind&&e.items)t+=`<div class="multi-grid">${e.items.map((e,t)=>`
        <button class="multi-item" data-multi="${t}"><i>${t+1}</i><span>${e4(e)}</span></button>`).join("")}</div>
        <div class="actions" style="justify-content:center"><button class="btn" id="submitMulti">提交</button></div>`;else if("replace"===e.kind&&e.items&&e.options)t+=`<div class="multi-grid">${e.items.map((e,t)=>`
        <button class="multi-item" data-rep="${t}"><i>${t+1}</i><span>${e4(e)}</span></button>`).join("")}</div>
        <div class="rep-options">${e.options.map(e=>`<button class="choice wide" data-opt="${e4(e)}"><span>${e4(e)}</span></button>`).join("")}</div>
        <div class="actions" style="justify-content:center"><button class="btn" id="submitRep">提交</button></div>`;else if("write"===e.kind&&e.charGrid&&e.rawLines)t+='<div class="recite"><div class="recite-body" id="reciteBody"></div></div>';else if("write"===e.kind){let n=(e.writeLines||[])[0]||"";e.perChar&&(t+=`<div class="write-grid">${Array.from(n).map((e,t)=>`
          <input class="cell" data-cell="${t}" maxlength="1" autocomplete="off" aria-label="第 ${t+1} 字" />`).join("")}</div>`)}else t+='<div class="math-hint">可输入 <b>√</b> 或 <b>sqrt()</b>；括号自动补齐，下方小键盘辅助输入</div>';if(ei.innerHTML=t,"write"===e.kind&&e.charGrid&&e.rawLines?ea(`
        <div class="recite-opts" id="reciteOpts"></div>
        <div class="recite-tools">
          <button class="btn btn-ghost" id="rcHint">提示</button>
          <button class="btn btn-ghost" id="rcLine">重背本句</button>
          <button class="btn btn-ghost" id="rcAll">重背全篇</button>
          <button class="btn" id="rcSubmit">提交</button>
        </div>`):"write"!==e.kind||e.perChar?"write"===e.kind&&e.perChar?ea('<div class="actions" style="justify-content:center"><button class="btn" id="submitWrite">提交</button></div>'):"single"!==e.kind&&"groups"!==e.kind&&"multi"!==e.kind&&"replace"!==e.kind&&ea(`
        <div class="mp-preview" id="mpPreview"><span class="mp-empty">输入算式</span></div>
        <div class="mp-line">
          <input class="mp-input" id="ansInput" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="如 1/2、√2、x^2+5x+6">
          <button class="go" id="ansGo" aria-label="提交">›</button>
        </div>
        <div class="mp-keys" id="mpKeys">
          ${["7","8","9","\xf7","√","(",")","4","5","6","\xd7","^","x","\xb2","1","2","3","-","/","=","+","0",".","e","⌫","清空"].map(e=>`<button type="button" data-k="${e4(e)}">${e4(e)}</button>`).join("")}
        </div>`):ea(`
        <div class="write-whole"><textarea id="writeInput" rows="3" placeholder="默写整段，标点不计" autocomplete="off"></textarea></div>
        <div class="actions" style="justify-content:center"><button class="btn" id="submitWrite">提交</button></div>`),"single"===e.kind||"groups"===e.kind)return void ei.querySelectorAll("[data-choice]").forEach(t=>t.addEventListener("click",()=>{O||(t.classList.add("picked"),ex(Number(t.dataset.choice)===e.answerIndex))}));if("multi"===e.kind){let t=new Set;ei.querySelectorAll("[data-multi]").forEach(e=>e.addEventListener("click",()=>{if(O)return;let n=Number(e.dataset.multi);t.has(n)?t.delete(n):t.add(n),e.classList.toggle("on",t.has(n))})),ei.querySelector("#submitMulti")?.addEventListener("click",()=>{O||ex((e.answerSet||[]).slice().sort((e,t)=>e-t).join(",")===Array.from(t).sort((e,t)=>e-t).join(","))});return}if("replace"===e.kind){let t=-1,n=new Map,a=ei.querySelectorAll("[data-rep]"),r=()=>{a.forEach(a=>{let r=Number(a.dataset.rep);a.classList.toggle("picked",r===t),a.classList.toggle("on",n.has(r));let i=a.querySelector("span");i&&(i.textContent=`${(e.items||[])[r]}${n.has(r)?` → ${n.get(r)}`:""}`)})};a.forEach(e=>e.addEventListener("click",()=>{O||(t=Number(e.dataset.rep),r())})),ei.querySelectorAll("[data-opt]").forEach(e=>e.addEventListener("click",()=>{if(O)return;let a=e.dataset.opt||"";t<0||(n.set(t,a),t=-1,r())})),ei.querySelector("#submitRep")?.addEventListener("click",()=>{O||ex((e.itemKeys||[]).every((e,t)=>null==e?!n.has(t):n.get(t)===e))});return}if("write"===e.kind&&e.charGrid&&e.rawLines){let t=e.charGrid,n=e.rawLines,a=t.map(e=>e.map(()=>"")),r={line:0,cell:0},i=!1,s=ei.querySelector("#reciteBody"),l=document.querySelector("#reciteOpts"),o=()=>t[r.line]?.[r.cell]||null,c=()=>{s&&(s.innerHTML=n.map((e,t)=>{let n=0,i=Array.from(e).map(e=>{if(""===e.trim()||""===eT(e))return`<span class="punct">${e.trim()?e4(e):"&nbsp;"}</span>`;let i=n++,s=a[t][i]||"",l=r.line===t&&r.cell===i?" on":"";return`<button class="rcell${s?" filled":""}${l}" data-l="${t}" data-c="${i}">${s?e4(s):"　"}</button>`}).join("");return`<div class="recite-line${r.line===t?" cur":""}">${i}</div>`}).join(""));let e=o();l&&(l.innerHTML=e?e.opts.map((e,t)=>`<button class="choice" data-opt="${t}"><b>${t+1}</b><span>${e4(e)}</span></button>`).join(""):"")},d=e=>{O||i||(a[r.line][r.cell]=e,r.cell+1<t[r.line].length?r.cell++:r.line+1<t.length&&(r.line++,r.cell=0),c())},u=(e,n)=>{if(O||i)return;let a=Math.max(0,Math.min(t.length-1,r.line+e)),s=Math.max(0,Math.min(t[a].length-1,r.cell+n));r={line:a,cell:s},c()},p=()=>{O||i||(i=!0,ex(a.every((t,n)=>t.join("")===(e.writeLines||[])[n])))};s?.addEventListener("click",e=>{let t=e.target,n=t?.closest(".rcell");!n||O||i||(r={line:Number(n.dataset.l),cell:Number(n.dataset.c)},c())}),l?.addEventListener("click",e=>{let t=e.target,n=t?.closest("[data-opt]"),a=o();if(!n||!a||O||i)return;let r=a.opts[Number(n.dataset.opt)];r&&d(r)}),document.querySelector("#rcHint")?.addEventListener("click",()=>{if(O||i)return;let e=o();e&&(a[r.line][r.cell]=e.ch,c())}),document.querySelector("#rcLine")?.addEventListener("click",()=>{O||i||(a[r.line]=t[r.line].map(()=>""),r.cell=0,c())}),document.querySelector("#rcAll")?.addEventListener("click",()=>{O||i||(t.forEach((e,t)=>{a[t]=e.map(()=>"")}),r={line:0,cell:0},c())}),document.querySelector("#rcSubmit")?.addEventListener("click",p);let f=e=>{if(!O&&!i)if("1"===e.key||"2"===e.key||"3"===e.key){let t=o()?.opts[Number(e.key)-1];t&&(e.preventDefault(),d(t))}else"Backspace"===e.key?(e.preventDefault(),(()=>{if(!O&&!i){if(a[r.line][r.cell]){a[r.line][r.cell]="",c();return}r.cell>0?r.cell--:r.line>0&&(r.line--,r.cell=t[r.line].length-1),a[r.line][r.cell]="",c()}})()):"Enter"===e.key?(e.preventDefault(),p()):"ArrowLeft"===e.key?(e.preventDefault(),u(0,-1)):"ArrowRight"===e.key?(e.preventDefault(),u(0,1)):"ArrowUp"===e.key?(e.preventDefault(),u(-1,0)):"ArrowDown"===e.key&&(e.preventDefault(),u(1,0))};document.addEventListener("keydown",f),U=()=>{document.removeEventListener("keydown",f)},c();return}if("write"===e.kind){let t=(e.writeLines||[])[0]||"";if(e.perChar){let e=Array.from(ei.querySelectorAll("[data-cell]")),n=()=>{O||ex(e.map(e=>e.value).join("")===t)};e.forEach((t,a)=>{t.addEventListener("input",()=>{let n=t.value.slice(-1);t.value=n,n&&a+1<e.length&&e[a+1].focus()}),t.addEventListener("keydown",r=>{"Backspace"===r.key&&!t.value&&a>0&&e[a-1].focus(),"Enter"===r.key&&n()})}),document.querySelector("#submitWrite")?.addEventListener("click",n),e[0]?.focus()}else{let e=document.querySelector("#writeInput"),n=()=>{O||ex(eT(e?.value||"")===t)};document.querySelector("#submitWrite")?.addEventListener("click",n),e?.addEventListener("keydown",e=>{"Enter"===e.key&&(e.ctrlKey||e.metaKey)&&n()}),e?.focus()}return}let n=document.querySelector("#ansInput"),a=document.querySelector("#mpPreview"),r=()=>{if(!a)return;let e=(n?.value||"").trim();a.innerHTML=e?function(e){let t=ej(e).replace(/\s+/g,"");if(!t)return"";let n=0,a=()=>{let e=r();for(;;)if("+"===t[n])n++,e+="<mo>+</mo>"+r();else if("-"===t[n])n++,e+="<mo>−</mo>"+r();else break;return`<mrow>${e}</mrow>`},r=()=>{let e=i();for(;;)if("*"===t[n])n++,e+="<mo>\xd7</mo>"+i();else if("/"===t[n])n++,e=`<mfrac>${e}${i()}</mfrac>`;else if("√"===t[n]||"∛"===t[n]||"("===t[n]||"x"===t[n]||"X"===t[n]||/[0-9.]/.test(t[n]||""))e+=i();else break;return e},i=()=>{if("-"===t[n])return n++,`<mo>−</mo>${i()}`;if("+"===t[n])return n++,i();let e=s();for(;;)if("\xb2"===t[n])n++,e=`<msup>${e}<mn>2</mn></msup>`;else if("\xb3"===t[n])n++,e=`<msup>${e}<mn>3</mn></msup>`;else break;return"^"===t[n]?(n++,`<msup>${e}${i()}</msup>`):e},s=()=>{if("√"===t[n])return n++,`<msqrt>${s()}</msqrt>`;if("∛"===t[n])return n++,`<mroot>${s()}<mn>3</mn></mroot>`;if("("===t[n]){n++;let e=a();if(")"!==t[n])throw Error("math");return n++,`<mrow><mo>(</mo>${e}<mo>)</mo></mrow>`}if("x"===t[n]||"X"===t[n])return n++,"<mi>x</mi>";let e=/^\d+(?:\.\d+)?/.exec(t.slice(n));if(e)return n+=e[0].length,`<mn>${e[0]}</mn>`;throw Error("math")};try{let e=a();if(n!==t.length)throw Error("math");return`<math display="inline">${e}</math>`}catch{return`<span class="mp-raw">${e4(e)}</span>`}}(e5(e)):'<span class="mp-empty">输入算式</span>'},i=()=>{if(!O){var t;ex((t=e5(n?.value||""),e.answerRoots?function(e,t){let n=e.replace(/[xXyY]\s*=/g,"").split(/[,，;；、\s]+/).filter(Boolean);if(n.length!==t.length)return!1;let a=[];for(let e of n){let t=eA(e);if(null==t)return!1;a.push(t)}let r=a.slice().sort((e,t)=>e-t),i=t.slice().sort((e,t)=>e-t);return r.every((e,t)=>1e-6>Math.abs(e-i[t]))}(t,e.answerRoots):e.answerPoly?function(e,t){let n=function(e){let t=ej(e).replace(/[×∗]/g,"*").replace(/[（]/g,"(").replace(/[）]/g,")").replace(/[−–—]/g,"-").replace(/\s+/g,"").replace(/X/g,"x").replace(/x²/g,"x^2").replace(/x³/g,"x^3");if(!t)return null;let n=0,a=e=>/[0-9x(]/.test(e),r=(e,t,n=1)=>{let a=Math.max(e.length,t.length),r=Array(a).fill(0);for(let i=0;i<a;i++)r[i]=(e[i]||0)+n*(t[i]||0);return r},i=(e,t)=>{let n=Array(e.length+t.length-1).fill(0);return e.forEach((e,a)=>t.forEach((t,r)=>{n[a+r]+=e*t})),n},s=()=>{let e=l();for(;;)if("+"===t[n])n++,e=r(e,l(),1);else{if("-"!==t[n])return e;n++,e=r(e,l(),-1)}},l=()=>{let e=o();for(;;)if("*"===t[n])n++,e=i(e,o());else if("/"===t[n]){n++;let t=o(),a=t[0]||0;if(t.length>1||!a)throw Error("分母须为非零常数");e=e.map(e=>e/a)}else{if(!a(t[n]||""))return e;e=i(e,o())}},o=()=>{let e;if("-"===t[n])return n++,o().map(e=>-e);if("+"===t[n])return n++,o();if("("===t[n]){if(n++,e=s(),")"!==t[n])throw Error("括号不匹配");n++}else{let a=/^\d+(\.\d+)?/.exec(t.slice(n));if(a)n+=a[0].length,e=[parseFloat(a[0])];else if("x"===t[n]){let a=1;if("^"===t[++n]){n++;let e=/^\d+/.exec(t.slice(n));if(!e)throw Error("指数缺失");n+=e[0].length,a=parseInt(e[0],10)}let r=Array(a+1).fill(0);r[a]=1,e=r}else throw Error("无法解析")}if("^"===t[n]){n++;let a=/^\d+/.exec(t.slice(n));if(!a)throw Error("指数缺失");n+=a[0].length,e=((e,t)=>{let n=[1];for(let a=0;a<t;a++)n=i(n,e);return n})(e,parseInt(a[0],10))}return e};try{let e=s();if(n!==t.length)return null;let a=e.slice();for(;a.length>1&&1e-9>Math.abs(a[a.length-1]);)a.pop();return a}catch{return null}}(e);if(!n)return!1;let a=Math.max(n.length,t.length);for(let e=0;e<a;e++)if(Math.abs((n[e]||0)-(t[e]||0))>1e-6)return!1;return!0}(t,e.answerPoly):null!=e.answerValue&&eI(t,e.answerValue)))}};document.querySelector("#ansGo")?.addEventListener("click",i),n?.addEventListener("input",r),n?.addEventListener("keydown",e=>{"Enter"===e.key&&i()});let s=document.querySelector("#mpKeys");s?.addEventListener("click",e=>{if(O||!n)return;let t=e.target?.closest("[data-k]");if(!t)return;let a=t.dataset.k||"",i=n.selectionStart??n.value.length,s=n.selectionEnd??i;if("⌫"===a)i===s&&i>0?(n.value=n.value.slice(0,i-1)+n.value.slice(i),n.selectionStart=n.selectionEnd=i-1):(n.value=n.value.slice(0,i)+n.value.slice(s),n.selectionStart=n.selectionEnd=i);else if("清空"===a)n.value="",n.selectionStart=n.selectionEnd=0;else{let e="\xf7"===a?"/":"\xd7"===a?"*":a;n.value=n.value.slice(0,i)+e+n.value.slice(s),n.selectionStart=n.selectionEnd=i+e.length}n.focus(),r()}),n?.focus(),r()};ep(),eh(),eE(),ev=requestAnimationFrame(eb),tb=()=>{P=!0,tg=null,en(),cancelAnimationFrame(ev),U&&(U(),U=null)}}async function tj(){try{let e=await e9("bank/rks.json");window.__rksQ=e.q||{}}catch{}}let tA="phirecy.theme.v1",tI={auto:"跟随系统",light:"浅色",dark:"深色"};function tT(){try{let e=localStorage.getItem(tA);return"light"===e||"dark"===e?e:"auto"}catch{return"auto"}}function tH(e=tT()){let t=document.documentElement;"auto"===e?t.removeAttribute("data-theme"):t.dataset.theme=e;let n=document.querySelector('meta[name="theme-color"]');n&&n.setAttribute("content","dark"===e||"light"!==e&&"function"==typeof matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"#0B1416":"#F4FAFA"),document.querySelectorAll("[data-theme-toggle]").forEach(t=>{t.textContent="auto"===e?"◐":"light"===e?"☀":"☾",t.title=`外观：${tI[e]}（点击切换）`,t.setAttribute("aria-label",`外观：${tI[e]}，点击切换`)}),document.querySelectorAll("[data-theme-mode]").forEach(t=>{t.classList.toggle("on",t.dataset.themeMode===e)})}function tq(e){try{localStorage.setItem(tA,e)}catch{}tH(e)}let tN=document.getElementById("view"),tB=e=>String(null==e?"":e).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),tC=!1,tD=!1,tR=!1,tO=!1,tP=!1,tz=[];function tU(e){var t,n;let a=`${e.subject} \xb7 ${e.name}`,r="number"==typeof e.score?Math.floor(e.score).toLocaleString("zh-CN"):"—",i="exam"===e.kind&&"number"==typeof e.battery?`<span class="rr">+${e.battery.toFixed(2)} 电池 \xb7 +${e.coin||0} miaocoin</span>`:'<span class="rr">练习打卡</span>';return`<div class="rec">
    <span class="rt">${function(e){let t=new Date(e);if(Number.isNaN(t.getTime()))return"--";let n=e=>String(e).padStart(2,"0");return`${n(t.getMonth()+1)}-${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}`}(e.t)}</span>
    <span class="rn">${tB(a)}${i}</span>
    <b class="rg ${"exam"===e.kind?(t=e.grade,n=e.worst,!t?"t-white":l(t,n||"Perfect")):""}">${"exam"===e.kind?tB(e.grade||"—"):"练习"}</b>
    <span class="rs">${r}</span>
  </div>`}let tF=[["auto","跟随系统"],["light","浅色"],["dark","深色"]],tZ=document.getElementById("view"),tW="phirecy.taskstate.v1",tV=["一","二","三","四","五","六","日"],tJ=e=>String(null==e?"":e).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),tG=null,t_="",tQ="",tK=!1,tX="",tY={},t0=null,t1=null,t2="";function t7(){try{let e=localStorage.getItem(tW),t=e?JSON.parse(e):{};return t&&"object"==typeof t&&!Array.isArray(t)?t:{}}catch{return{}}}function t3(e){try{localStorage.setItem(tW,JSON.stringify(e))}catch{}}async function t4(e){if(!crypto?.subtle)throw Error("当前环境不支持 SHA-256：请用 https 或 localhost 打开");let t=await e.arrayBuffer();return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",t))).map(e=>e.toString(16).padStart(2,"0")).join("")}async function t6(e,t){if(!t1)return;let n=[],a=0;try{for(let r of Array.from(e).slice(0,20)){let e=r.webkitRelativePath||r.name,i=function(e,t){let n=e.split("/").filter(Boolean),a=[n.join("/")];for(let e=1;e<Math.min(n.length,4);e++)a.push(n.slice(e).join("/"));let r=t.trim().replace(/^\/+|\/+$/g,"");for(let e of a)if((!r||e===r||e.startsWith(`${r}/`))&&(r||e in tY))return e;return r?null:a[a.length-1]||null}(e.replace(/\\/g,"/").replace(/^\.?\//,""),t.target);if(!i){a++;continue}let s=await t4(r),l=tY[i],o=l?l===s?"unchanged":"modified":"added";if("added"===t.kind&&"added"!==o||"modified"===t.kind&&"modified"!==o){a++;continue}n.push({path:i,sha256:s,change:o})}t1.files=n,t1.message=n.length?`识别 ${n.length} 个文件${a?`，跳过 ${a} 个不匹配`:""}`:`没有匹配目标 ${t.target||"（不限）"} 的新增 / 修改文件`}catch(e){t1.files=[],t1.message=e instanceof Error?e.message:String(e)}t9()}function t5(e){var t;let n=(t=e.id,t7()[t]||null),a=n?.status==="approved"?{text:"已通过",cls:"ok"}:n?.status==="rejected"?{text:"已驳回",cls:"bad"}:n?.status==="pending"?{text:"审核中",cls:"wait"}:"closed"===e.status?{text:"已关闭",cls:"off"}:{text:"可提交",cls:"open"},r="open"===e.status&&(!n||"rejected"===n.status),i=`奖励 ${e.reward.battery.toFixed(2)} 电池 \xb7 ${e.reward.coin} miaocoin`;return`<div class="taskitem ${"closed"===e.status?"closed":""}">
    <div class="tasktop"><b>${tJ(e.title)}</b><span class="tasktag ${a.cls}">${a.text}</span></div>
    ${e.desc?`<p class="taskdesc">${tJ(e.desc)}</p>`:""}
    <div class="taskmeta">
      <span>目标：${tJ(e.target||"不限路径")}</span>
      <span>${tJ(i)}</span>
      ${e.due?`<span>截止：${tJ(e.due)}</span>`:""}
    </div>
    ${n?.status==="approved"&&n.reward?`<div class="taskdone">已发放 +${n.reward.battery.toFixed(2)} 电池 \xb7 +${Math.floor(n.reward.coin)} miaocoin</div>`:""}
    ${n?.status==="pending"?`<div class="taskdone">已提交 ${tJ(n.t.slice(0,16).replace("T"," "))}，等待 Manager 审核</div>`:""}
    <div class="actions">
      ${r?`<button class="btn ${n?.status==="rejected"?"":"btn-ghost"}" data-evidence="${tJ(e.id)}">${n?.status==="rejected"?"重新提交证据":"提交证据"}</button>`:""}
    </div>
    ${t0===e.id?function(){let e=t1;if(!e)return"";let t=e.files.filter(e=>"unchanged"!==e.change).length,n=t>0&&!e.busy;return`<div class="evidence">
    <label class="filepick"><span>选择 RENOTE 文件（可多选，或选择整个 RENOTE 文件夹）</span>
      <input type="file" id="evFiles" multiple ${e.busy?"disabled":""}>
    </label>
    ${e.files.length?`<div class="evlist">${e.files.map(e=>`<div class="evrow">
      <span class="evtag ${e.change}">${"added"===e.change?"新增":"modified"===e.change?"修改":"未变"}</span>
      <span class="evpath">${tJ(e.path)}</span>
      <code>${e.sha256.slice(0,10)}</code>
    </div>`).join("")}</div>`:""}
    ${e.message?`<div class="evmsg ${t?"":"warnline"}">${tJ(e.message)}</div>`:""}
    <textarea class="evnote" id="evNote" placeholder="补充说明（可选）：改了哪几节、依据哪次任务" ${e.busy?"disabled":""}>${tJ(e.note)}</textarea>
    <div class="actions">
      <button class="btn" id="evSubmit" ${n?"":"disabled"}>${e.busy?"提交中…":"提交审核"}</button>
      <button class="btn btn-ghost" id="evCancel" ${e.busy?"disabled":""}>取消</button>
    </div>
    <p class="muted">基线：${tJ(tX)}。新增 = 基线中没有该路径；修改 = 基线 hash 不同。token 缺失时无法提交。</p>
  </div>`}():""}
  </div>`}function t9(){let e,t,n,a=x(),r=new Set(a.days),i=(t=((e=new Date).getDay()+6)%7,n=b(e,-t),Array.from({length:7},(e,t)=>m(b(n,t)))),s=i[0===new Date().getDay()?6:new Date().getDay()-1],l=S(),o=B(),c=O(o)?`${o.owner}/${o.repo}`:R(o)?`${o.owner}/${o.repo} \xb7 缺 token`:"未连接 GitHub",d=tK&&!tG?'<div class="empty">正在读取任务…</div>':tQ?`<div class="warn">任务读取失败：${tJ(tQ)}</div><div class="actions"><button class="btn" id="taskRetry">重试</button></div>`:tG&&tG.tasks.length?tG.tasks.map(t5).join(""):'<div class="empty">暂无修缮任务。Manager 发布后会出现在这里；当前先完成打卡与练习。</div>',u=tG?.links.length?tG.links.map(e=>`<a class="link" href="${tJ(e.url)}" target="_blank" rel="noreferrer">${tJ(e.name)}</a>`).join(""):`<a class="link" href="obsidian://open?vault=RENOTE">Obsidian \xb7 RENOTE</a>
       <span class="link off" aria-disabled="true">QQ \xb7 SIMHUBS 群（在 tasks.json 配置 links）</span>
       <span class="link off" aria-disabled="true">SIMHUBS 论坛（在 tasks.json 配置 links）</span>`;tZ.innerHTML=`<section class="page">
    <div class="page-head"><div>
      <div class="crumb"><a href="#/">主页</a> / 任务</div>
      <h1 class="title">任务</h1>
      <div class="sub">打卡、修缮任务与外链 \xb7 rks ${l.toFixed(2)}</div>
    </div></div>

    <div class="grid2">
      <div>
        <div class="card plain">
          <div class="card-head"><h4>RENOTE 笔记修缮</h4><span>${tJ(tG?t_:c)}</span></div>
          ${t2?`<div class="tasklog">${tJ(t2)}</div>`:""}
          ${!O(o)?'<div class="warn">未配置 token：任务可浏览，证据只能在本机比对，无法提交。请到<a href="#/profile">个人中心 → GitHub 同步</a>填写。</div>':""}
          ${d}
        </div>
      </div>

      <div>
        <div class="card plain">
          <div class="card-head"><h4>打卡 \xb7 连续 ${a.streak} 天</h4><span>累计 ${a.totalDays} 天</span></div>
          <div class="week">
            ${i.map((e,t)=>`<div class="day ${e===s?"today":""}">
              <span>${tV[t]}</span>
              <div class="box ${r.has(e)?"done":""}">${r.has(e)?"✓":""}</div>
            </div>`).join("")}
          </div>
          <div class="taskrow">
            <span>${r.has(s)?"今日已打卡":"今日未打卡：完成 1 次练习或考测即可"}</span>
            <span class="muted">漏打扣 1 电池续签，无电池则断签</span>
          </div>
        </div>

        <div class="card plain" style="margin-top:10px">
          <div class="card-head"><h4>快捷入口</h4><span>外链</span></div>
          <div class="links">${u}</div>
        </div>
      </div>
    </div>

    <div class="foot-hint"><span>证据按新增 / 修改识别</span><span>\xb7</span><span>审核通过后奖励写入档案</span><span>\xb7</span><span>随机测试同口径</span></div>
  </section>`,document.querySelectorAll(".topnav [data-nav]").forEach(e=>{e.classList.toggle("on","tasks"===e.dataset.nav)}),document.getElementById("taskRetry")?.addEventListener("click",()=>{tQ="",tG=null,t9(),nt()}),tZ.querySelectorAll("[data-evidence]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.evidence;t&&(t1=(t0=t0===t?null:t)?{files:[],note:"",message:"",busy:!1}:null,t2="",t9())}));let p=document.getElementById("evFiles");p&&p.addEventListener("change",()=>{let e=tG?.tasks.find(e=>e.id===t0);e&&p.files?.length&&t6(Array.from(p.files),e)});let f=document.getElementById("evNote");f&&f.addEventListener("input",()=>{t1&&(t1.note=f.value)}),document.getElementById("evCancel")?.addEventListener("click",()=>{t0=null,t1=null,t9()}),document.getElementById("evSubmit")?.addEventListener("click",()=>{let e=tG?.tasks.find(e=>e.id===t0);e&&t1&&!t1.busy&&t8(e)})}async function t8(e){if(!t1)return;let t=B(),n=g().uid;if(!O(t)){t1.message="请先在个人中心 → GitHub 同步里填写 token",t9();return}let a={taskId:e.id,uid:n,t:new Date().toISOString(),files:t1.files.filter(e=>"unchanged"!==e.change),note:t1.note,status:"pending"};if(a.files.length){t1.busy=!0,t1.message="提交中…",t9();try{let t=await es(n,a),r=t7();r[e.id]={status:"pending",t:a.t,files:a.files},t3(r),t0=null,t1=null,t2=`已提交 ${t}，等待 Manager 审核。`}catch(t){let e=t instanceof Error?t.message:String(t);t1&&(t1.busy=!1,t1.message=e),t2=`提交失败：${e}`}t9()}}async function ne(){if(!O(B())||!tG)return;let e=g().uid,t=t7();for(let n of tG.tasks)try{let a=await el(e,n.id);a&&(t[n.id]={status:a.status,t:a.t,files:a.files,reward:a.reward})}catch{}t3(t)}async function nt(){tK=!0;try{let[e,t]=await Promise.all([er(),ei()]);tG=e.file,t_=e.source,tY=t.files,tX=t.source,tQ="",await ne()}catch(e){tQ=e instanceof Error?e.message:String(e)}finally{tK=!1,t9()}}let nn=0,na=document.getElementById("view");function nr(e,t,n){return`<figure class="gshot">
    <img src="./guide/${e}" alt="${t}" loading="lazy">
    <figcaption>${n}</figcaption>
  </figure>`}let ni=new URL("./",document.baseURI),ns=document.getElementById("view"),nl="phirecy.practice.wrong.v1",no=new Set,nc=null,nd=new Map,nu={q:"",cover:!0,tab:"all",poemTab:"text",elZ:null,elCover:!1,elReveal:[]},np=e=>String(null==e?"":e).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function nf(e){let t=0x811c9dc5,n=e.join("|");for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,0x1000193);return(t>>>0).toString(16)}function nm(e){return e instanceof Error?e.message:String(e)}function nh(e){return"string"==typeof e?e:void 0}function nv(e){return Array.isArray(e)?e.filter(e=>"string"==typeof e):[]}function nb(e){location.hash===e?nM():location.hash=e}function ng(){return"file:"!==location.protocol?"":'<div class="warn">当前以 file:// 打开，浏览器会拦截 JSON 读取。请在本目录启动本地静态服务（或 npm run dev）后访问。</div>'}function n$(e){document.querySelectorAll(".topnav [data-nav]").forEach(t=>{t.classList.toggle("on",t.dataset.nav===e)})}async function ny(e){if(nd.has(e))return nd.get(e);let t=await fetch(new URL(e,ni),{cache:"no-cache"});if(!t.ok)throw Error(`${e} 读取失败（HTTP ${t.status}）`);let n=await t.json();return nd.set(e,n),n}function nw(){try{let e=JSON.parse(localStorage.getItem(nl)||"{}");return e&&"object"==typeof e&&!Array.isArray(e)?e:{}}catch{return{}}}function nx(e,t){return`${e.id}/${t.id}`}function nk(e,t){let n=nw()[nx(e,t)];if(!Array.isArray(n))return[];let a=[];return n.forEach(e=>{"string"==typeof e?a.push({id:e,fp:""}):e&&"object"==typeof e&&"string"==typeof e.id&&a.push({id:e.id,fp:"string"==typeof e.fp?e.fp:""})}),a}let nE=new Set(["content-words","function-words","literature"]);function nS(e){return"语文"===e.id?e.knowledge.filter(e=>!nE.has(e.id)):e.knowledge}function nM(){var e,t,n,r,i,s,o,u,f,m,v,b,x,E,j,A,I,H,q;let N,R,P,z;if(!nc)return;ns.classList.remove("fade-in"),ns.offsetWidth,ns.classList.add("fade-in");let U=location.hash.replace(/^#\/?/,"").split("/").filter(Boolean).map(decodeURIComponent);if(!U.length)return void nB();if("tasks"===U[0]){n$("tasks"),document.title="Phirecy \xb7 任务",t0=null,t1=null,t2="",t9(),tG||tK||nt(),window.clearInterval(nn),nn=window.setInterval(()=>{location.hash.startsWith("#/tasks")?tK||t0||nt():window.clearInterval(nn)},3e4);return}if("guide"===U[0]){n$(""),document.title="Phirecy \xb7 使用指南",document.querySelectorAll(".topnav [data-nav]").forEach(e=>e.classList.remove("on")),na.innerHTML=`<section class="page guide">
    <div class="crumb"><a href="#/">主页</a> / 使用指南</div>
    <h1 class="title">使用指南</h1>
    <div class="sub">从练习到考测，再到任务与同步 \xb7 截图均为 Chrome 1440\xd7900 实机画面</div>

    <div class="guide-toc">
      <button data-sec="g-start">快速开始</button><button data-sec="g-practice">练习</button><button data-sec="g-exam">考测</button>
      <button data-sec="g-sync">任务与同步</button><button data-sec="g-install">外观与安装</button><button data-sec="g-baseline">基线测试</button>
      <button data-sec="g-faq">常见问题</button><button data-sec="g-thanks">致谢</button>
    </div>

    <section class="guide-sec" id="g-start">
      <h2>1 \xb7 快速开始</h2>
      <p>主页有五个入口：练习、考测、随机测试、任务、个人中心。右上角 <b>◐</b> 切换外观，<b>rks</b> 显示当前实力值，<b>ME</b> 进个人中心。</p>
      <p>随机测试要 <b>10 秒内连点 10 次</b>才进入，防止误触；随机测试同样计 rks 与奖励。</p>
      ${nr("guide-1-home.png","主页","主页：四个常用入口 + 随机测试 + rks")}
    </section>

    <section class="guide-sec" id="g-practice">
      <h2>2 \xb7 练习</h2>
      <p>练习 → 学科 → 知识点，无计时、无分数。左右两侧竖排文字切换学科，骰子随机跳一个知识点。</p>
      ${nr("guide-2-practice.png","练习主选择","练习主选择：学科与知识点总览")}
      <p>卡片可“全部遮盖 / 全部显示”，按关键词筛选；右侧 ★ 加入错题本。化学元素表点任一元素，用 Canvas 圆环显示电子层；古诗文的注音、译文、注释、赏析分页，行内实词 / 虚词可点开。</p>
      ${nr("guide-3-pinyin.png","拼音练习","练习知识点：遮盖、筛选、错题本")}
    </section>

    <section class="guide-sec" id="g-exam">
      <h2>3 \xb7 考测</h2>
      <p>考测 → 学科 → 方式 →（仅数学再选 EZ / HD / IN / AT 档）→ 题数。上方文字颜色就是该方式的等级，数学随所选档变化。</p>
      ${nr("guide-4-exam.png","考测次选择","考测次选择：方式、固定等级、题数；数学四档")}
      <p>答题页有两条时间线：上为整轮总时间，下为本题时间，短竖线是 1/3、2/3、4/3 档位边界。结算停 1 秒，期间两条时间线一起冻结。</p>
      ${nr("guide-5-play.png","答题页","答题页：双时间线、本题时间条与档位竖线")}
      <p>单题按用时比例结算：≤1/3 Perfect（金）、≤2/3 Good（蓝）、≤4/3 Middle（绿）、更慢 Bad（黑），答错 Wrong（红），未答 Miss（褐）。总分百万分制，评级 φ / V / S / A–F；φ 要求全部 Perfect。<b>rks = 最高 20 次单次 rks 之和 \xf7 20</b>，不足 20 次也除以 20。</p>
      ${nr("guide-6-result.png","结果页","结果页：评级、得分、奖励、六档统计与逐题解析")}
    </section>

    <section class="guide-sec" id="g-sync">
      <h2>4 \xb7 任务与同步</h2>
      <p>任务页显示打卡周格、修缮任务与外链。修缮任务由 Manager 发布，客户端选择 RENOTE 文件后按 SHA-256 与基线比对，识别“新增 / 修改”，提交到自己的 <code>user/&lt;uid&gt;/submissions/</code>。</p>
      ${nr("guide-7-tasks.png","任务页","任务页：打卡、修缮任务与快捷入口")}
      <p>同步在个人中心 → GitHub 同步。填写 owner、repo、我的分支（默认 <code>user/&lt;uid&gt;</code>）、任务来源分支（默认 main）与细粒度 token（仅 Contents 读写）。客户端只写自己的分支，<code>main / master</code> 会被代码直接拒绝。</p>
      ${nr("guide-8-sync.png","同步设置","个人中心：同步设置与外观三选一")}
      <p>拉取策略只影响昵称：远端覆盖或保留本机；记录按行去重、资产取较大值、打卡取并集，多端不会互相清空进度。推送是一枚提交写三个文件，推送前会先合并远端。</p>
    </section>

    <section class="guide-sec" id="g-install">
      <h2>5 \xb7 外观与安装</h2>
      <p>外观三档：跟随系统 / 浅色 / 深色，顶栏 ◐ 循环切换。系统开启“减少动态效果”时，六边形背景停止移动，只保留淡入。</p>
      <p><b>Android / 桌面 Chrome</b>：地址栏右侧“安装”或菜单 → 安装应用，即可作为 PWA 离线使用。<b>iOS</b>：Safari 分享 → 添加到主屏幕。<b>Windows 壳</b>：<code>npm run build</code> 后 <code>npm i -D electron</code>，再 <code>npm run desktop</code>（壳内用本机 http 服务，题库可正常读取）。Manager 在 <code>manager.html</code>，仅建议在 Windows 桌面使用。</p>
      ${nr("guide-9-manager.png","Manager","Manager：注册审批、任务发布、提交审核")}
    </section>

    <section class="guide-sec" id="g-baseline">
      <h2>6 \xb7 基线测试</h2>
      <p>首次使用建议做一轮基线：每个方式各 1 轮（默认题数），记下评级、得分与正确题数。23 个方式的参数基线（时间表、等级、定数、rks 表）由 <code>npm run baseline</code> 自动校验，记录写在项目文档的基线测试记录里。</p>
      <p>基线只用于观察起点，不追求高分；做完再看 rks 与各方式短板，优先补正确率最低的学科。</p>
    </section>

    <section class="guide-sec" id="g-faq">
      <h2>7 \xb7 常见问题</h2>
      <ul class="gfaq">
        <li><b>双击 HTML 后题库打不开？</b>浏览器会拦截 <code>file://</code> 的 JSON 读取，请起本地服务（<code>npm run dev</code> 或 <code>python -m http.server</code>），或用 Windows 壳 / PWA。</li>
        <li><b>推送失败 401 / 403？</b>token 需要目标仓库的 Contents 读写权限；分支保护开启时，main 只能 PR。</li>
        <li><b>两端记录不一致？</b>先拉取再推送；推送前会自动合并。账户 uid 不一致会中止，避免写到别人档案。</li>
        <li><b>昵称 / 头像怎么改？</b>个人中心 → 编辑资料，昵称 ≤12 字，头像取首字。</li>
        <li><b>断签规则？</b>当日未打卡自动扣 1 电池续签，无电池则断签；完成 1 次练习或考测即打卡。</li>
        <li><b>重置会删题库吗？</b>不会，只清本机账户、资产、打卡、记录与 rks，需二次确认。</li>
      </ul>
    </section>

    <section class="guide-sec" id="g-thanks">
      <h2>8 \xb7 致谢</h2>
      <div class="thanks">
        <p><b>规格与设计</b>：SIMHUBS 控制台（实施计划 v0.3、11 张关键页面设计稿与 Logo）。</p>
        <p><b>实现与数据整理</b>：RENOTE整理与配置。</p>
        <p><b>技术与工具</b>：TypeScript、rspack、Electron、Capacitor、Obsidian、GitHub。</p>
        <p><b>题库与笔记</b>：RENOTE 笔记库；所有可背诵篇目、实词虚词、化学要点与团章条文均来自其中。</p>
        <p class="muted">Phirecy v0.3.0 \xb7 M7 发布版 \xb7 2026-11-28</p>
      </div>
    </section>

    <div class="actions" style="margin-top:16px">
      <a class="btn" href="#/practice">去练习</a>
      <a class="btn ghost" href="#/exam">去考测</a>
      <a class="btn ghost" href="#/profile">个人中心</a>
    </div>
  </section>`,na.querySelectorAll("[data-sec]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.sec?document.getElementById(e.dataset.sec):null;t?.scrollIntoView({behavior:"smooth",block:"start"})}));return}if("profile"===U[0]){n$(""),tC=!1,tD=!1,tR=!1,tO=!1,tH(),ev(),document.title="Phirecy \xb7 个人中心",function e(){var t;let n,a,r,i=g(),s=y(),l=w(),o=M(),c=S(),u=B(),f=tT(),m=em(),h=tC?`<input class="input" id="nickInput" maxlength="12" value="${tB(i.nickname)}" placeholder="昵称（≤12 字）">`:`<div class="pf-name">${tB(i.nickname)}</div>`,v=tC?'<div class="actions" style="margin:0"><button class="btn" id="saveName">保存</button><button class="btn btn-ghost" id="cancelName">取消</button></div>':'<button class="btn btn-ghost" id="editProfile">编辑资料</button>',b=O(u)?`${u.owner}/${u.repo}@${u.branch||D(i.uid)}`:"未配置";tN.innerHTML=`<section class="page">
    <div class="crumb"><a href="#/">主页</a> / 个人中心</div>
    <div class="profile-head">
      <div class="big-avatar">${tB($(i))}</div>
      <div class="pf-idbox">
        ${h}
        <div class="pf-id">@${tB(i.uid)} \xb7 rks <b>${c.toFixed(2)}</b></div>
        <div class="pf-badge ${i.approved?"ok":""}">${i.approved?"已通过 Manager 审批":"本地档案 \xb7 等待 Manager 审批"}</div>
      </div>
      <span class="spacer"></span>
      ${v}
    </div>

    <div class="assets">
      <div class="asset"><span>电池</span><b>${s.battery.toFixed(2)}</b></div>
      <div class="asset"><span>miaocoin</span><b>${s.miaocoin.toLocaleString("zh-CN")}</b></div>
      <div class="asset"><span>打卡</span><b>${l.totalDays} 天</b></div>
      <div class="asset"><span>连续</span><b>${l.streak} 天</b></div>
    </div>

    <div class="card plain">
      <div class="card-head"><h4>最近记录</h4><span>${o.length} / 100</span></div>
      ${o.length?`<div class="reclist">${o.map(tU).join("")}</div>`:'<div class="empty">还没有记录：<a href="#/exam">去考测一轮</a>，或先去练习。</div>'}
    </div>

    <div class="settings">
      <button class="setting" id="syncRow"><span title="GitHub 同步">GitHub 同步</span><span title="${tB(b)}">${tB(b)} ›</span></button>
      <div class="setting"><span>外观</span><div class="seg theme-seg">
        ${tF.map(([e,t])=>`<button data-theme-mode="${e}" class="${f===e?"on":""}">${t}</button>`).join("")}
      </div></div>
      <button class="setting" id="indicatorRow"><span title="答题框随等级变色">等级指示器</span><span>${m.indicator?"开 \xb7 随等级变色":"关 \xb7 统一黑/白"} ›</span></button>
      <button class="setting" id="footerRow"><span title="页面底部说明条">页脚提示</span><span>${m.footer?"显示":"隐藏"} ›</span></button>
      <a class="setting" href="#/guide"><span>使用指南</span><span>配图与基线测试 ›</span></a>
      <button class="setting" id="verRow"><span>版本信息与致谢</span><span>v0.3.3 ›</span></button>
      ${tD?`<div class="panel version-panel">
        <h4>版本信息与致谢</h4>
        <p>Phirecy v0.3.3 \xb7 M7 发布版。规格：Phirecy 实施计划 v0.3.3；设计：SIMHUBS 控制台；实现：RENOTE整理与配置。</p>
        <p>题库与数值表见 <code>bank/</code>：stdtime、level、rks、economy。本机数据保存在 localStorage，多端请用 GitHub 同步；完整说明见 <a href="#/guide">使用指南</a>。</p>
      </div>`:""}
      <button class="setting ${tO?"danger":""}" id="resetRow"><span>重置本地进度</span><span>${tO?"再次点击确认重置":"需二次确认"} ›</span></button>
    </div>

    ${tR?(t=i.uid,a=(n=B()).branch||D(t),r=O(n),`<div class="panel sync-panel">
    <h4>GitHub 同步</h4>
    <div class="sync-grid">
      <label>Owner<input class="input" id="syncOwner" value="${tB(n.owner)}" placeholder="GitHub 用户名或组织" autocomplete="off"></label>
      <label>Repo<input class="input" id="syncRepo" value="${tB(n.repo)}" placeholder="Phirecy" autocomplete="off"></label>
      <label>我的分支<input class="input" id="syncBranch" value="${tB(a)}" placeholder="user/${tB(t)}" autocomplete="off"></label>
      <label>任务来源分支<input class="input" id="syncTaskBranch" value="${tB(n.taskBranch)}" placeholder="main" autocomplete="off"></label>
      <label>拉取策略<select class="input" id="syncStrategy">
        <option value="remote"${"remote"===n.strategy?" selected":""}>远端覆盖本机昵称</option>
        <option value="local"${"local"===n.strategy?" selected":""}>保留本机昵称</option>
      </select></label>
      <label>Token<input class="input" id="syncToken" type="password" value="" placeholder="${n.token?"已保存，留空则不修改":"github_pat_…"}" autocomplete="off"></label>
    </div>
    <div class="actions">
      <button class="btn" id="syncSave" ${tP?"disabled":""}>保存配置</button>
      <button class="btn" id="syncPull" ${!r||tP?"disabled":""}>拉取</button>
      <button class="btn" id="syncPush" ${!r||tP?"disabled":""}>推送</button>
      <button class="btn btn-ghost" id="syncClear" ${tP?"disabled":""}>清除 token</button>
    </div>
    <p class="muted">token 只保存在本机 localStorage；客户端只写 user/&lt;uid&gt;，main / master 会被代码拒绝。资产与打卡按“取较优”合并，记录按行去重，避免多端互相覆盖。</p>
    <pre class="sync-log">${tB(tz.length?tz.join("\n"):r?"已配置，可拉取或推送。":"未配置：填 owner / repo / token 后即可同步。")}</pre>
  </div>`):""}

    <div class="foot-hint"><span>记录保留最近 100 条</span><span>\xb7</span><span>随机测试同样计入 rks 与奖励</span><span>\xb7</span><span>重置只清本地档案，不动题库与错题本</span></div>
  </section>`,document.getElementById("editProfile")?.addEventListener("click",()=>{tC=!0,e()}),document.getElementById("cancelName")?.addEventListener("click",()=>{tC=!1,e()}),document.getElementById("saveName")?.addEventListener("click",()=>{var t;let n,a=document.getElementById("nickInput");t=a?.value||"",(n=g()).nickname=t.trim()||n.nickname,p(d.profile,n),tC=!1,T(),e()}),document.getElementById("nickInput")?.addEventListener("keydown",e=>{"Enter"===e.key&&document.getElementById("saveName")?.click()}),document.getElementById("syncRow")?.addEventListener("click",()=>{tR=!tR,tz=[],e()}),document.getElementById("indicatorRow")?.addEventListener("click",()=>{eh({indicator:!em().indicator}),e()}),document.getElementById("footerRow")?.addEventListener("click",()=>{eh({footer:!em().footer}),e()}),document.querySelectorAll("[data-theme-mode]").forEach(t=>t.addEventListener("click",()=>{let n=t.dataset.themeMode;("auto"===n||"light"===n||"dark"===n)&&(tq(n),e())})),document.getElementById("syncSave")?.addEventListener("click",()=>{let t=e=>document.getElementById(e)?.value.trim()||"",n=t("syncToken"),a=t("syncBranch")||D(i.uid),r=document.getElementById("syncStrategy")?.value==="local"?"local":"remote";C({owner:t("syncOwner"),repo:t("syncRepo"),branch:a,taskBranch:t("syncTaskBranch")||"main",strategy:r,...n?{token:n}:{}}),tz=[`配置已保存：${t("syncOwner")||"（无 owner）"}/${t("syncRepo")||"（无 repo）"}@${a}`],e()}),document.getElementById("syncClear")?.addEventListener("click",()=>{C({token:""}),tz=["已清除本机 token"],e()});let x=t=>{tP||(tP=!0,tz=["pull"===t?"正在从 GitHub 拉取…":"正在推送到 GitHub…"],e(),("pull"===t?Y():ee()).then(e=>{tz=[e],T()}).catch(e=>{tz=[e instanceof Error?e.message:String(e)]}).finally(()=>{tP=!1,e()}))};document.getElementById("syncPull")?.addEventListener("click",()=>x("pull")),document.getElementById("syncPush")?.addEventListener("click",()=>x("push")),document.getElementById("verRow")?.addEventListener("click",()=>{tD=!tD,e()}),document.getElementById("resetRow")?.addEventListener("click",()=>{if(!tO){tO=!0,e();return}tO=!1,tC=!1,tD=!1,tR=!1,tz=[],Object.values(d).forEach(e=>{try{localStorage.removeItem(e)}catch{}}),T(),e()})}();return}if("exam"===U[0])return"play"===U[1]&&U[2]?void tL(U[2],U[3]||"na",U[4]||"1",U[5]||""):"result"===U[1]?void function(){ta(),document.title="Phirecy \xb7 考测 \xb7 结果";let e=tv;if(!e){e3.innerHTML='<section class="page"><div class="warn">没有可显示的本轮成绩。</div><a class="btn" href="#/exam">去考测</a></section>';return}let t=a.map(t=>e.tiers.filter(e=>e===t).length),n=e.rewardBattery,r=e.rewardCoin,i=e.mode===e2?"":ti(e.mode),s=i?`#/exam/${encodeURIComponent(e.subject)}/${encodeURIComponent(i)}`:e.mode===e2?"#/exam":`#/exam/${encodeURIComponent(e.subject)}`;e3.innerHTML=`<section class="page">
    <div class="crumb"><a href="#/">主页</a> / <a href="#/exam">考测</a> / 结果</div>
    <div class="result">
      <div class="rleft">
        <h3>${e4(e.name)}</h3>
        <p>目标 ≤ ${e4(String(e.total/1e3/e.count))} 秒 / 题${e.level?` \xb7 ${e.level} 档`:e.mode===e2?" \xb7 混合方式":""}</p>
        <p>定数 ${e.mode===e2?e.levelValue.toFixed(2):e.levelValue}</p>
        <p style="margin-top:14px">题目数</p>
        <h3 style="margin:0">${e.count}</h3>
      </div>
      <div>
        <div class="gradebox">
          <div class="grade-badge ${l(e.grade,e.worst)}">
            <svg viewBox="0 0 100 100"><rect x="18" y="18" width="64" height="64" rx="2"/><rect x="18" y="18" width="64" height="64" rx="2" transform="rotate(45 50 50)"/></svg>
            <span>${e.grade}</span>
          </div>
          <div>
            <div class="score ${l(e.grade,e.worst)}">${Math.floor(e.score)}</div>
            <div class="rewards"><span>+${n.toFixed(2)} 电池</span><span>+${r} miaocoin</span><span>打卡 \xb7 连续 ${e.checkinStreak} 天</span></div>
            <div class="rewards"><span>本次 rks +${e.rksSingle.toFixed(2)}</span><span>累计 rks ${e.rksTotal.toFixed(2)}</span></div>
          </div>
        </div>

        <div class="tiers">
          ${a.map((e,n)=>`<div class="${ty[e]}">${e.toUpperCase()}<b>${t[n]}</b></div>`).join("")}
        </div>

        <div class="stats">
          <div>完成题目<b>${e.done} / ${e.count}</b></div>
          <div>正确题目<b>${e.correct} / ${e.count}</b></div>
          <div>完成时间<b>${c(e.elapsed)} / ${c(e.total)}</b></div>
        </div>

        <div class="actions">
          ${"gw1"===e.mode?`<a class="btn" href="${s}">重新选篇目</a>`:`<a class="btn" href="#/exam/play/${e.mode}/${e.level||"na"}/${e.count}">再来一轮</a>`}
          <a class="btn ghost" href="${s}">返回方式列表</a>
        </div>

        <div class="detail-list">
          <h4>题目明细 / 解析</h4>
          ${e.details.map((e,t)=>`<div class="detail-row">
            <span class="dno">${t+1}</span>
            <div class="dbody">
              <div class="dp">${e4(e.prompt)}</div>
              <div class="da">答案：${e4(e.answer||"—")}</div>
              <div class="dr">${e4(e.reveal)}</div>
            </div>
            <b class="dt ${ty[e.tier]}">${e.tier.toUpperCase()}</b>
          </div>`).join("")}
        </div>
      </div>
    </div>
  </section>`}():"random"===U[1]?void th():U[1]?void tm(U[1],U[2]||""):void tl();if("practice"!==U[0])return void nB();if("语文"===U[1]&&"custom"===U[2]){location.hash=`#/practice/自定义背诵/custom${U[3]?`/${encodeURIComponent(U[3])}`:""}`;return}let F=(e=U[1],nc.subjects.find(t=>t.id===e)||nc.subjects[0]),Z=U[2]?(t=U[2],F.knowledge.find(e=>e.id===t)||null):null;if(!Z)return void function(e){n$("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${e.name}`;let t=nc.subjects.map(e=>e.id),n=t.indexOf(e.id),a=t[(n-1+t.length)%t.length],r=t[(n+1)%t.length],i=nI||function(e,t){if(!nA)return null;let n=t.indexOf(nA),a=t.indexOf(e);if(n<0||a<0||n===a)return null;let r=t.length;return a===(n+1)%r?"right":a===(n-1+r)%r?"left":null}(e.id,t);nI=null,nA=e.id,ns.innerHTML=`<section class="page">
    <div class="pick">
      <div class="rail">
        <button class="back" data-go="#/" aria-label="返回主页">‹</button>
        <button class="dice" id="dice" aria-label="本页随机">🎲</button>
      </div>
      <button class="side-label" data-go="#/practice/${a}">${np(a)}</button>
      <div class="pick-main">
        <div class="subject">
          <div class="subject-cn">${np(e.name)}</div>
          <div class="subject-en">${np(e.en)}</div>
        </div>
        <div class="vline"></div>
        <div class="kp-grid">${nS(e).map(t=>{let n="poems"===t.type?"篇":"overview"===t.type?"块":"custom"===t.type?"篇":"条",a="语文"===e.id&&"gushiwen"===t.id?" \xb7 实词/虚词/常识":"";return`<button class="kp" data-go="#/practice/${e.id}/${t.id}">
            <span>${np(t.name)}</span>
            <b>${np(t.en)}</b>
            <em>${t.pending?"部分接入 \xb7 ":""}${np(null==t.count?"—":t.count)} ${n}${a}</em>
          </button>`}).join("")}</div>
      </div>
      <button class="side-label" data-go="#/practice/${r}">${np(r)}</button>
    </div>
    <div class="foot-hint"><span id="diceHint">骰子：在全部学科的一级分项中随机一个知识点</span><span>\xb7</span><span>正常随机不会进入下一级页面，也不会自动开始测试</span><span>\xb7</span><span>10 秒内连点 10 次 → 随机测试</span></div>
    ${ng()}
  </section>`,ns.classList.remove("fade-in","dir-left","dir-right"),ns.offsetWidth,i?ns.classList.add(`dir-${i}`):ns.classList.add("fade-in");let s=document.getElementById("dice"),l=document.getElementById("diceHint"),o=[];if(s?.addEventListener("click",()=>{let a=performance.now();for(;o.length&&a-o[0]>1e4;)o.shift();if(o.push(a),o.length>=10){o.length=0,nb("#/exam/random");return}let r=[];if(nc.subjects.forEach(e=>nS(e).forEach(t=>r.push({sid:e.id,kpId:t.id,name:t.name}))),!r.length)return;let i=r[Math.floor(Math.random()*r.length)];if(i.sid!==e.id){nI=t.indexOf(i.sid)>n?"right":"left",nT=i.kpId,nb(`#/practice/${i.sid}`);return}let s=Array.from(ns.querySelectorAll(".kp"));if(!s.length)return;s.forEach(e=>e.classList.remove("picked"));let c=ns.querySelector(`.kp[data-go="#/practice/${e.id}/${i.kpId}"]`);c&&(c.classList.add("picked"),l&&(l.textContent=`已随机：${i.name}（再点换一个；10 秒内连点 10 次 → 随机测试）`))}),nT){let t=nT;nT=null;let n=ns.querySelector(`.kp[data-go="#/practice/${e.id}/${t}"]`);n&&(n.classList.add("picked"),l&&(l.textContent=`已随机：${e.name} \xb7 ${n.querySelector("span")?.textContent||""}（再点换一个；10 秒内连点 10 次 → 随机测试）`))}}(F);if(n=F.id,r=Z.id,i=Z.name,k(),N=h(),(R=M()).some(e=>"practice"===e.kind&&e.mode===r&&e.day===N)||(R.unshift({t:new Date().toISOString(),day:N,kind:"practice",subject:n,mode:r,name:i}),L(R)),"poems"===Z.type){let e,t,n;return"poems"===U[3]?void nQ(F,Z):U[3]?void n1(F,Z,U[3]):(s=F,o=Z,n$("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${s.name} \xb7 ${o.name}`,e=nc?.subjects.find(e=>e.id===s.id),t=["content-words","function-words","literature"].map(t=>e?.knowledge.find(e=>e.id===t)).filter(e=>!!e),n=[{name:"篇目",en:"VERSE",href:`#/practice/${s.id}/${o.id}/poems`,unit:"篇",count:o.count},...t.map(e=>({name:e.name,en:e.en,href:`#/practice/${s.id}/${e.id}`,unit:"条",count:e.count}))],ns.innerHTML=`<section class="page">
    ${nD(s,o,"原文与实词 / 虚词 / 文学常识已合并到本页")}
    <div class="kp-grid">${n.map(e=>`
      <button class="kp" data-go="${e.href}">
        <span>${np(e.name)}</span>
        <b>${np(e.en)}</b>
        <em>${np(null==e.count?"—":e.count)} ${e.unit}</em>
      </button>`).join("")}</div>
    <div class="foot-hint"><span>篇目：逐篇原文、注音、译文、注释、赏析与背诵</span><span>\xb7</span><span>实词 / 虚词 / 文学常识：按标签或卡片练习</span></div>
  </section>`,void 0)}if("grouped-cards"===Z.type)return U[3]?void nG(F,Z,U[3]):void nJ(F,Z);if("custom"===Z.type)return void n4(F,Z,U[3]||"");if("special"===Z.type){if("nested"===U[3]||"sqrt"===U[3]){let e,t,n,a,r,i,s,l,o,c,d,p,h,g;return"method"===U[4]?void(u=F,f=Z,m=U[3],n$("practice"),e=n5[m],document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 方法说明`,t="sqrt"===m?`<h3>定义与适用条件</h3>
       <p>形如 <b>√n</b>（n 为正整数）的二次根式，若被开方数 n 含有平方因子，就要化成最简根式 <b>a√b</b>：其中 b 不含平方因子（b 的质因数最多出现一次）。</p>
       <h3>化简三步</h3>
       <p>1. 把 n 分解为「最大的平方数 \xd7 剩余因数」：n = a\xb2\xb7b。</p>
       <p>2. 把平方数开出来：√(a\xb2b) = a√b。</p>
       <p>3. 检查 b 是否还能再拆（不能含有 4、9、25… 这类平方因子），得到最简形式。</p>
       <h3>例题</h3>
       <p>√72 = √(36\xd72) = <b>6√2</b></p>
       <p>√98 = √(49\xd72) = <b>7√2</b></p>
       <p>√48 = √(16\xd73) = <b>4√3</b>；若 n 是完全平方（如 √81），直接写整数 9。</p>
       <h3>常见错误</h3>
       <p>\xb7 只开出一部分：√72 写成 2√18，b 仍含平方因子，未化到最简。</p>
       <p>\xb7 把 √(a+b) 误当成 √a+√b（如 √(9+16) ≠ 3+4）。</p>
       <p>\xb7 忘记「完全平方写整数」：√49 应写 7，不要写 7√1。</p>`:`<h3>定义与适用条件</h3>
       <p>形如 <b>√(a \xb1 2√b)</b> 的嵌套根式，若 a\xb2 − 4b 是完全平方，就能化成 <b>√m \xb1 √n</b>。因为 (√m \xb1 √n)\xb2 = m+n \xb1 2√(mn)，所以取 m+n = a、mn = b。</p>
       <h3>化简三步</h3>
       <p>1. 找两个数 m、n，使 m+n = a 且 mn = b（即解一元二次方程 t\xb2−at+b=0）。</p>
       <p>2. 验证 a\xb2 − 4b = (m−n)\xb2 是完全平方；若不然，原式不能这样化简。</p>
       <p>3. 开方取非负值：√(a+2√b)=√m+√n；√(a−2√b)=√m−√n（要求 m ≥ n）。</p>
       <h3>例题</h3>
       <p>√(5+2√6)：m+n=5、mn=6 → m=3,n=2 → <b>√3+√2</b>。</p>
       <p>√(7−2√6)：m+n=7、mn=6 → m=6,n=1 → <b>√6−1</b>（结果为正）。</p>
       <p>√(8+2√15)：m+n=8、mn=15 → <b>√5+√3</b>。</p>
       <h3>常见错误</h3>
       <p>\xb7 直接把 √(a+2√b) 拆成 √a+√b（不成立）。</p>
       <p>\xb7 减法形式写成 √n−√m，得到负数；应保证 m ≥ n。</p>
       <p>\xb7 m、n 取反或乘积对不上，导致平方后与原式不符。</p>`,ns.innerHTML=`<section class="page">
    ${nD(u,f,`${e.name} \xb7 方法说明`,e.name)}
    <article class="panel drill-method">${t}</article>
    <div class="actions"><button class="btn" data-go-drill>去做练习</button><a class="btn btn-ghost" href="#/practice/${u.id}/${f.id}">返回专项练习</a></div>
  </section>`,ns.querySelector("[data-go-drill]")?.addEventListener("click",()=>nb(`#/practice/${u.id}/${f.id}/${m}`))):(v=F,b=Z,x=U[3],n$("practice"),n=n5[x],document.title=`Phirecy \xb7 练习 \xb7 ${n.name}`,a=100,r=20,i=!0,s=!1,l=[],o=-1,c=null,d=!1,p=0,h=()=>{ns.innerHTML=`<section class="page">
      ${nD(v,b,`${n.name} \xb7 不计时、不计分`,n.name)}
      <div class="panel drill-params">
        <div class="drill-field"><span>数量级</span><div class="seg">${[100,300,1e3].map(e=>`<button data-max="${e}" class="${a===e?"on":""}">${e}</button>`).join("")}</div></div>
        <div class="drill-field"><span>题量</span><div class="seg">${[10,20,30].map(e=>`<button data-count="${e}" class="${r===e?"on":""}">${e}</button>`).join("")}</div>
          <label class="drill-custom">自定<input class="input" id="drillCount" type="number" min="1" max="100" value="${r}"></label></div>
        <div class="drill-field"><span>选项</span>
          <label class="drill-check"><input type="checkbox" id="drillSteps" ${i?"checked":""}>显示步骤</label>
          <label class="drill-check"><input type="checkbox" id="drillOrder" ${s?"checked":""}>乱序</label>
        </div>
        <div class="actions" style="margin-top:4px">
          <button class="btn" id="drillStart">开始练习</button>
          <a class="btn btn-ghost" href="#/practice/${v.id}/${b.id}/${x}/method">方法说明</a>
          <a class="btn btn-ghost" href="#/practice/${v.id}/${b.id}">返回专项练习</a>
        </div>
      </div>
      <div class="foot-hint"><span>题目保证可化简</span><span>\xb7</span><span>答案支持最简根式（如 6√2）或等值小数</span><span>\xb7</span><span>不写入任何记录</span></div>
    </section>`,ns.querySelectorAll("[data-max]").forEach(e=>e.addEventListener("click",()=>{a=Number(e.dataset.max)||100,h()})),ns.querySelectorAll("[data-count]").forEach(e=>e.addEventListener("click",()=>{r=Number(e.dataset.count)||20,h()}));let e=document.getElementById("drillCount");e?.addEventListener("input",()=>{r=Math.max(1,Math.min(100,Number(e.value)||1))});let t=document.getElementById("drillSteps");t?.addEventListener("change",()=>{i=!!t.checked});let u=document.getElementById("drillOrder");u?.addEventListener("change",()=>{s=!!u.checked}),document.getElementById("drillStart")?.addEventListener("click",()=>{if(l=Array.from({length:Math.max(1,Math.min(100,r))},()=>"nested"===x?function(){let e=2,t=1;for(let n=0;n<60&&(e=eH(2,30),t=eH(1,e),!(e*t<=100)||!(e+t<=100));n++);let n=e+t,a=e*t,r=0===eb(2)&&e!==t,i=r?`${eN(e)} − ${eN(t)}`:`${eN(e)} + ${eN(t)}`;return{prompt:`√(${n} ${r?"−":"+"} 2√${a})`,answerText:i,value:r?Math.sqrt(e)-Math.sqrt(t):Math.sqrt(e)+Math.sqrt(t),steps:[`把 ${n} 拆成 ${e}+${t}、${a} 拆成 ${e}\xd7${t}`,`验证 ${n}\xb2 − 4\xd7${a} = ${(e-t)**2} = ${Math.abs(e-t)}\xb2`,`所以 ${n} ${r?"−":"+"} 2√${a} = (√${e} ${r?"−":"+"} √${t})\xb2`,`结论：√(${n} ${r?"−":"+"} 2√${a}) = ${i}`]}}():function(e){let t=Math.max(10,Math.floor(e)),n=1,a=1,r=1;for(let e=0;e<40&&!((r=(n=eH(2,Math.max(2,Math.floor(Math.sqrt(t)))))*n*(a=0===eb(4)?1:eg(eK)))<=t);e++);r>t&&(a=1,r=(n=Math.max(2,Math.floor(Math.sqrt(t))))*n);let i=1===a?String(n):`${n}√${a}`;return{prompt:`√${r}`,answerText:i,value:Math.sqrt(r),steps:[`把 ${r} 写成「平方数 \xd7 无平方因子」：${r} = ${n}\xb2 \xd7 ${a}`,1===a?`${r} 是完全平方，√${r} = ${n}`:`平方因子 ${n}\xb2 开出来：√${r} = ${n}√${a}`,`结论：√${r} = ${i}`]}}(a)),s)for(let e=l.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[l[e],l[t]]=[l[t],l[e]]}o=0,p=0,c=null,d=!1,g()})},g=()=>{if(o<0)return;if(o>=l.length){ns.innerHTML=`<section class="page">
        ${nD(v,b,`${n.name} \xb7 不计时、不计分`,n.name)}
        <div class="panel drill-done">
          <b>本组完成</b>
          <p>共 ${l.length} 题，完成 ${p} 题。专项练习不计分、不计时，也不写入记录与资产。</p>
          <div class="actions" style="justify-content:flex-start">
            <button class="btn" id="drillAgain">再来一组</button>
            <a class="btn btn-ghost" href="#/practice/${v.id}/${b.id}">返回专项练习</a>
          </div>
        </div>
      </section>`,document.getElementById("drillAgain")?.addEventListener("click",()=>{o=-1,h()});return}let e=l[o];ns.innerHTML=`<section class="page">
      ${nD(v,b,`${n.name} \xb7 第 ${o+1} / ${l.length} 题 \xb7 不计时、不计分`,n.name)}
      <div class="panel drill-q">
        <div class="drill-prompt">${np(e.prompt)}</div>
        <div class="drill-line">
          <input class="input drill-input" id="drillInput" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="如 6√2、√3+√2，也可填等值小数">
          <button class="btn" id="drillCheck">提交</button>
        </div>
        ${c?`<div class="drill-feedback ${c}">${"ok"===c?"正确":"未答对，可继续修改或看答案"}</div>`:""}
        ${d?`<div class="drill-answer">答案：<b>${np(e.answerText)}</b></div>`:""}
        ${d||i&&c?`<ol class="drill-steps">${e.steps.map(e=>`<li>${np(e)}</li>`).join("")}</ol>`:""}
        <div class="actions">
          <button class="btn btn-ghost" id="drillShow">${d?"隐藏答案":"看答案"}</button>
          <button class="btn" id="drillNext">${o+1<l.length?"下一题":"完成本组"}</button>
          <a class="btn btn-ghost" href="#/practice/${v.id}/${b.id}/${x}/method">方法说明</a>
        </div>
      </div>
      <div class="foot-hint"><span>共 ${l.length} 题</span><span>\xb7</span><span>答错不扣分，可随时看答案</span><span>\xb7</span><span>不写入记录</span></div>
    </section>`;let t=document.getElementById("drillInput"),a=()=>{if(!t)return;let n=t.value.trim();n&&("ok"==(c=eI(n,e.value)?"ok":"bad")&&p++,g())};document.getElementById("drillCheck")?.addEventListener("click",a),t?.addEventListener("keydown",e=>{"Enter"===e.key&&a()}),document.getElementById("drillShow")?.addEventListener("click",()=>{d=!d,g()}),document.getElementById("drillNext")?.addEventListener("click",()=>{o++,c=null,d=!1,g()})},h(),void 0)}return E=F,j=Z,n$("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${E.name} \xb7 ${j.name}`,ns.innerHTML=`<section class="page">
    ${nD(E,j,"数学专项练习 \xb7 只在练习模式 \xb7 不计时、不计分、不影响 rks 与电池")}
    <div class="drill-grid">${Object.keys(n5).map(e=>`
      <div class="drill-card">
        <b>${n5[e].name}</b>
        <em>${n5[e].en}</em>
        <p>${n5[e].desc}</p>
        <div class="actions" style="margin-top:10px">
          <button class="btn" data-drill="${e}">开始练习</button>
          <a class="btn btn-ghost" href="#/practice/${E.id}/${j.id}/${e}/method">方法说明</a>
        </div>
      </div>`).join("")}</div>
    <div class="foot-hint"><span>题目保证可化简，答案按最简根式或等值小数判定</span><span>\xb7</span><span>不写入记录、rks、最佳成绩与资产</span></div>
  </section>`,ns.querySelectorAll("[data-drill]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.drill;("nested"===t||"sqrt"===t)&&nb(`#/practice/${E.id}/${j.id}/${t}`)})),void 0}A=F,"trig"===(I=Z).type?(H=A,q=I,n$("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${H.name} \xb7 ${q.name}`,P=new Set,(z=()=>{ns.innerHTML=`<section class="page">
      ${nD(H,q,"特殊角三角函数值 \xb7 可遮盖，遮盖后点格子单独揭示")}
      <div class="toolbar"><button class="btn btn-ghost" id="cover">${nu.cover?"全部显示":"全部遮盖"}</button></div>
      <div class="table-wrap"><table class="trig">
        <thead><tr><th>角度</th><th>sin</th><th>cos</th><th>tan</th></tr></thead>
        <tbody>${n6.map((e,t)=>`<tr><td>${e.a}</td>${["sin","cos","tan"].map((n,a)=>`<td class="${nu.cover&&!P.has(`${t}-${a}`)?"hide revealable":""}" data-r="${t}" data-c="${a}">${e[n]}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>
      <div class="foot-hint"><span>记忆口径：sin 对边/斜边，cos 邻边/斜边，tan 对边/邻边。</span><span>\xb7</span><span>遮盖时点单个格子可揭示该格。</span></div>
    </section>`,document.getElementById("cover")?.addEventListener("click",()=>{nu.cover=!nu.cover,P.clear(),z()}),ns.querySelectorAll("td[data-r]").forEach(e=>e.addEventListener("click",()=>{nu.cover&&e.classList.contains("hide")&&(P.add(`${e.dataset.r}-${e.dataset.c}`),z())}))})()):"overview"===I.type?function(e,t){if(n$("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 ${t.name}`,ns.innerHTML=nR(e,t),!t.data){ns.innerHTML=nO(e,t,Error("缺少 data 字段"));return}ny(t.data).then(n=>{if(!nP(e,t))return;let a=Array.isArray(n.sections)?n.sections:[],r=Array.isArray(n.numbers)?n.numbers:[];ns.innerHTML=`<section class="page">
      ${nD(e,t,`${a.length} 块要点 \xb7 ${r.length} 条数字清单`)}
      ${a.map(e=>`<div class="ov-group">
        <h4>${np(e.title||"")}</h4>
        ${(e.items||[]).map(e=>`<div class="ov-item">
          <button class="ov-btn"><span class="ov-t">${np(e.t||"")}</span><span class="ov-ref">${np(e.ref||"")}</span></button>
          <div class="ov-ex">${np(e.ex||"")}</div>
        </div>`).join("")}
      </div>`).join("")}
      ${r.length?`<div class="ov-group"><h4>数字清单</h4>${r.map(e=>`<div class="ov-item">
        <button class="ov-btn"><span class="ov-t"><b>${np(e.v||"")}</b> \xb7 ${np(e.k||"")}</span><span class="ov-ref">${np(e.ref||"")}</span></button>
        <div class="ov-ex">${np(e.ex||"")}</div>
      </div>`).join("")}</div>`:""}
    </section>`,ns.querySelectorAll(".ov-btn").forEach(e=>e.addEventListener("click",()=>{e.closest(".ov-item")?.classList.toggle("open")}))}).catch(n=>{ns.innerHTML=nO(e,t,n)})}(A,I):"elements"===I.type?function(e,t){if(n$("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 ${t.name}`,ns.innerHTML=nR(e,t),!t.data){ns.innerHTML=nO(e,t,Error("缺少 data 字段"));return}ny(t.data).then(n=>{if(!nP(e,t))return;let a=[],r=new Set,i=0;(Array.isArray(n)?n:[]).forEach(e=>{let t=function(e){if(!e||"object"!=typeof e||"string"!=typeof e.id||"string"!=typeof e.symbol||"string"!=typeof e.name||!Number.isInteger(e.z))return null;let t=e.z,n=Array.isArray(e.config)?e.config.filter(e=>"number"==typeof e):void 0,a=e.ion,r=a&&"object"==typeof a&&"string"==typeof a.symbol&&"number"==typeof a.charge?{symbol:a.symbol,charge:a.charge,config:Array.isArray(a.config)?a.config.filter(e=>"number"==typeof e):void 0,outer:"number"==typeof a.outer?a.outer:void 0}:void 0;return{id:e.id,z:t,symbol:e.symbol,name:e.name,category:nh(e.category),period:"number"==typeof e.period||"string"==typeof e.period?e.period:void 0,group:"number"==typeof e.group||"string"==typeof e.group?e.group:void 0,groupName:nh(e.groupName),config:n,outer:"number"==typeof e.outer?e.outer:void 0,ion:r}}(e);!t||r.has(t.z)?i++:(r.add(t.z),a.push(t))}),a.sort((e,t)=>e.z-t.z);let s=e=>{let t=e.groupName||"";return t.includes("镧")?8:9*!!t.includes("锕")},l=()=>{let n=a.find(e=>e.z===nu.elZ)||null,r=new Set(nu.elReveal),o=a.map(e=>{if(s(e))return"";let t=Number(e.period)||0,a=Number(e.group)||0;if(!t||t<1||t>7||a<1||a>18)return"";let i=nu.elCover&&!r.has(e.z);return`<button class="pel${i?" covered":""}${n&&n.z===e.z?" on":""}" data-z="${e.z}" style="grid-row:${t+1};grid-column:${a+1}" title="${i?"点按揭示":`${e.z} ${e.symbol} ${e.name}`}">
          <small>${e.z}</small><b>${i?"?":np(e.symbol)}</b><span>${i?"点按揭示":np(e.name)}</span>
        </button>`}).join(""),c=a.filter(e=>s(e)).map(e=>{let t=s(e),a=4+(e.z-(8===t?57:89)),i=nu.elCover&&!r.has(e.z);return`<button class="pel small${i?" covered":""}${n&&n.z===e.z?" on":""}" data-z="${e.z}" style="grid-row:${8===t?9:10};grid-column:${a}" title="${i?"点按揭示":`${e.z} ${e.symbol} ${e.name}`}">
          <small>${e.z}</small><b>${i?"?":np(e.symbol)}</b><span>${i?"?":np(e.name)}</span>
        </button>`}).join(""),d=Array.from({length:18},(e,t)=>`<div class="pg-label" style="grid-row:1;grid-column:${t+2}">${t+1}</div>`).join(""),u=[1,2,3,4,5,6,7].map(e=>`<div class="pg-label" style="grid-row:${e+1};grid-column:1">${e}</div>`).join("");if(ns.innerHTML=`<section class="page">
        ${nD(e,t,`${a.length} 种元素 \xb7 标准周期表 \xb7 原子 / 离子结构`)}
        ${t.pending?`<div class="warn">${np(t.pending)}</div>`:""}
        ${i?`<div class="warn">已跳过 ${i} 条坏数据。</div>`:""}
        <div class="el-toolbar">
          <button class="btn ${nu.elCover?"":"btn-ghost"}" id="elCover">${nu.elCover?"结束遮挡 \xb7 显示全部":"遮挡背诵"}</button>
          <span class="muted" style="font-size:12px">遮挡时点击单个元素揭示；再点一次查看悬浮说明</span>
        </div>
        <div class="periodic-wrap">
          <div class="periodic" role="grid" aria-label="元素周期表">
            <div class="pg-label corner" style="grid-row:1;grid-column:1">周期</div>
            ${d}${u}
            <button class="pel ghost" style="grid-row:7;grid-column:4" title="镧系 57–71">57–71</button>
            <button class="pel ghost" style="grid-row:8;grid-column:4" title="锕系 89–103">89–103</button>
            <div class="pg-f-label" style="grid-row:9;grid-column:1 / span 3">镧系</div>
            <div class="pg-f-label" style="grid-row:10;grid-column:1 / span 3">锕系</div>
            ${o}${c}
          </div>
        </div>
        ${!n?'<div class="empty">点一个元素查看悬浮说明</div>':""}
        ${n?`<div class="el-modal-mask" id="elMask">
          <div class="el-modal" role="dialog" aria-modal="true" aria-label="${np(n.symbol)} 元素说明">
            <button class="el-close" id="elClose" aria-label="关闭">\xd7</button>
            <div class="el-modal-head">
              <div class="el-badge"><small>${n.z}</small><b>${np(n.symbol)}</b><span>${np(n.name)}</span></div>
              <div>
                <div class="subject-cn" style="font-size:22px">${np(n.symbol)} \xb7 ${np(n.name)}</div>
                <div class="sub">Z=${n.z} \xb7 ${np(n.category||"")} \xb7 第 ${np(n.period??"")} 周期 ${np(n.groupName||(n.group??""))}</div>
              </div>
            </div>
            <div class="el-modal-body">
              <div class="el-struct"><canvas class="atom-canvas" data-atom width="220" height="220" aria-label="${np(n.symbol)} 原子结构示意"></canvas><small>原子结构 \xb7 ${(n.config||[]).join(",")||"—"}</small></div>
              ${n.ion?`<div class="el-struct"><canvas class="atom-canvas" data-ion width="220" height="220" aria-label="${np(n.ion.symbol)} 离子结构示意"></canvas><small>${np(n.ion.symbol)} 离子结构 \xb7 ${(n.ion.config||[]).join(",")||"—"}</small></div>`:'<div class="el-struct none"><small>该元素无常见离子数据</small></div>'}
              <div class="el-info">
                <p><b>电子层</b>：${(n.config||[]).map((e,t)=>`第 ${t+1} 层 ${e}`).join(" \xb7 ")||"—"}</p>
                <p><b>最外层电子</b>：${null==n.outer?"—":n.outer}</p>
                <p><b>常见离子</b>：${n.ion?`${np(n.ion.symbol)}（${n.ion.charge>0?"+":""}${n.ion.charge}）${null==n.ion.outer?"":` \xb7 最外层 ${n.ion.outer}`}`:"—"}</p>
              </div>
            </div>
          </div>
        </div>`:""}
      </section>`,n){let e=ns.querySelector("[data-atom]");e&&n9(e,n.config||[],n.z);let t=ns.querySelector("[data-ion]");t&&n.ion&&n9(t,n.ion.config||[],n.z)}ns.querySelectorAll("[data-z]").forEach(e=>e.addEventListener("click",()=>{let t=Number(e.dataset.z);if(nu.elCover&&!nu.elReveal.includes(t)){nu.elReveal.push(t),l();return}nu.elZ=t,l()})),document.getElementById("elCover")?.addEventListener("click",()=>{nu.elCover=!nu.elCover,nu.elReveal=[],nu.elZ=null,l()});let p=document.getElementById("elMask");p?.addEventListener("click",e=>{let t=e.target;(t===p||t.closest("#elClose"))&&(nu.elZ=null,l())})};l()}).catch(n=>{ns.innerHTML=nO(e,t,n)})}(A,I):"grouped-cards"===I.type?nJ(A,I):"custom"===I.type?n4(A,I,""):nG(A,I)}let nL=location.hash,nj=!1;window.addEventListener("hashchange",()=>{let e=nL,t=location.hash;if(!nj&&/^#\/exam\/play/.test(e)&&t!==e&&tg&&tg.active()){history.replaceState(null,"",e),tg?.pause(),function(e){if(document.querySelector(".modal-mask"))return;let t=document.createElement("div");t.className="modal-mask",t.innerHTML=`<div class="modal">
    <h4>离开考测？</h4>
    <p>本轮尚未结算，退出后成绩作废。确认期间计时已暂停。</p>
    <div class="modal-actions">
      <button class="btn ghost" data-m="stay">继续答题</button>
      <button class="btn" data-m="leave">退出考测</button>
    </div>
  </div>`,document.body.appendChild(t),t.addEventListener("click",n=>{let a=n.target?.closest("[data-m]");a&&("stay"===a.dataset.m?(t.remove(),tg?.resume()):(t.remove(),nj=!0,location.hash=e))})}(t);return}nj=!1,nL=t,t$(),nN(),nu.q="",nu.tab="all",nu.poemTab="text",nu.elZ=null,nu.elCover=!1,nu.elReveal=[],nH=!1,nM()}),tH(),document.addEventListener("click",e=>{let t=e.target;if(t?.closest("[data-theme-toggle]")){tq(function(e=tT()){return"auto"===e?"light":"light"===e?"dark":"auto"}()),location.hash.startsWith("#/practice")&&nM();return}let n=t?.closest(".topnav [data-nav]"),a=n?.dataset.nav;if("practice"===a)return void nb("#/practice");if("exam"===a)return void nb("#/exam");if("tasks"===a)return void nb("#/tasks");if(t?.closest(".avatar"))return void nb("#/profile");let r=t?.closest("[data-go]"),i=r?.dataset.go;if(r&&i){if(i.startsWith("#/exam")&&ed()){e.preventDefault(),alert("账户未通过审批或已被禁用，当前只允许练习。请联系 Manager 处理。");return}e.preventDefault(),nb(i)}});let nA=null,nI=null,nT=null,nH=!1,nq=null;function nN(){nq&&(nq(),nq=null),nY()}function nB(){n$(""),document.title="Phirecy \xb7 主页",nA=null;let e=y(),t=w(),n=t.days.includes(h());ns.innerHTML=`<section class="page home-page">
    <div class="hero">
      <div class="wordmark">PHIRECY</div>
      <nav class="menu">
        <a href="#/practice">练习</a>
        <a href="#/exam">考测</a>
        <a href="#/tasks">任务</a>
        <a href="#/profile">个人中心</a>
      </nav>
    </div>
    <div class="home-foot">
      <span>${n?"今日已打卡":"今日未打卡"} \xb7 电池 ${e.battery.toFixed(2)} \xb7 连续 ${t.streak} 天</span>
      <span>rks ${S().toFixed(2)} \xb7 <a href="#/guide" style="color:var(--accent)">使用指南</a></span>
    </div>
    ${ng()}
  </section>`}function nC(e){let t=document.getElementById("subDice"),n=document.getElementById("subDiceHint"),a=[];t?.addEventListener("click",()=>{let t=performance.now();for(;a.length&&t-a[0]>1e4;)a.shift();if(a.push(t),a.length>=10){a.length=0,nb("#/exam/random");return}let r=e();n&&r&&(n.textContent=`${r}（再点换一个；10 秒内连点 10 次 → 随机测试）`)})}function nD(e,t,n="",a=""){let r=a?`<a href="#/practice/${e.id}/${t.id}">${np(t.name)}</a> / ${np(a)}`:np(t.name);return`<div class="page-head"><div>
    <div class="crumb"><a href="#/">主页</a> / <a href="#/practice/${e.id}">${np(e.name)}</a> / ${r}</div>
    <h1 class="title">${np(t.name)}${a?` \xb7 ${np(a)}`:""}</h1>
    <div class="sub">${np(n)}</div>
  </div></div>`}function nR(e,t,n=""){return`<section class="page">${nD(e,t,"载入中…",n)}<div class="empty">正在读取数据…</div></section>`}function nO(e,t,n,a=""){return`<section class="page">${nD(e,t,"读取失败",a)}
    <div class="warn">数据加载失败：${np(nm(n))}</div>
    <a class="btn" href="#/practice/${e.id}">返回</a></section>`}function nP(e,t,n=""){let a=`#/practice/${e.id}/${t.id}`+(n?`/${n}`:"");return decodeURIComponent(location.hash)===a}function nz(e){if(!e||"object"!=typeof e||"string"!=typeof e.id||!e.id)return null;if("string"==typeof e.word&&Array.isArray(e.targets)&&e.targets.length){let t=e.targets.map(e=>e&&"object"==typeof e?nh(e.pinyin):void 0).filter(e=>!!e).join(" / ");return t?{id:e.id,front:e.word,back:t,context:nh(e.context)||"",explain:"",tags:nv(e.tags),fp:nf([e.id,e.word,t])}:null}if("string"==typeof e.prompt&&null!=e.correct){let t=String(e.correct);return{id:e.id,front:e.prompt,back:t,context:nh(e.context)||nh(e.source)||"",explain:nh(e.explain)||"",tags:nv(e.tags),fp:nf([e.id,e.prompt,t])}}return null}async function nU(e){if(!e.data)throw Error("知识点缺少 data 字段");let t=await ny(e.data),n=[],a=new Set,r=0;return(Array.isArray(t)?t:[]).forEach(e=>{let t=nz(e);!t||a.has(t.id)?r++:(a.add(t.id),n.push(t))}),{cards:n,bad:r}}function nF(e,t){return nc?.subjects.find(t=>t.id===e)?.knowledge.find(e=>e.id===t)?.data}function nZ(e){return nc?.subjects.find(t=>t.id===e)?.knowledge.find(e=>"poems"===e.type)?.id}async function nW(e){let t=nZ(e),n=t?nF(e,t):void 0;if(!n)return[];try{let e=await ny(n);return(Array.isArray(e)?e:[]).map(n_).filter(e=>!!e)}catch{return[]}}async function nV(e){let t=[];for(let[n,a]of[["content-words","实词"],["function-words","虚词"]]){let r=nF("语文",n);if(r)try{let n=await ny(r);(Array.isArray(n)?n:[]).forEach(n=>{let r=nz(n);r&&(r.tags[0]||"")===e&&t.push({kind:a,card:r})})}catch{}}return t}async function nJ(e,t){let n;n$("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 ${t.name}`,ns.innerHTML=nR(e,t);try{n=await nU(t)}catch(n){ns.innerHTML=nO(e,t,n);return}if(!nP(e,t))return;let a=new Map;n.cards.forEach(e=>{let t=e.tags[0]||"未分组";a.set(t,(a.get(t)||0)+1)});let r=Array.from(a.entries()).sort((e,t)=>t[1]-e[1]);ns.innerHTML=`<section class="page">
    <div class="sel">
      <div class="sel-list">
        <div class="sel-head">
          <button class="back" data-go="#/practice/${e.id}" aria-label="返回学科">‹</button>
          <b>${np(t.name)}</b><span class="spacer"></span>
          <button class="dice" id="subDice" aria-label="本页随机">🎲</button>
        </div>
        ${n.bad?`<div class="warn">已跳过 ${n.bad} 条坏数据</div>`:""}
        ${r.map(([e,t],n)=>`
          <button class="mrow ${0===n?"on":""}" data-group="${np(e)}">
            <span>${np(e)}</span><span class="grade-none">${t} 条</span>
          </button>`).join("")}
      </div>
      <div class="sel-detail preview" id="preview"></div>
    </div>
    <div class="foot-hint"><span id="subDiceHint">先选篇目，再进入内容</span><span>\xb7</span><span>骰子：随机高亮一个篇目</span><span>\xb7</span><span>10 秒内连点 10 次 → 随机测试</span></div>
  </section>`;let i=r=>{let i=a.get(r)||0,s=n.cards.filter(e=>(e.tags[0]||"未分组")===r).slice(0,3).map(e=>e.front),l=document.getElementById("preview");l&&(l.innerHTML=`<h3>${np(r)}</h3>
      <div class="byline">${i} 条 \xb7 知识点「${np(t.name)}」</div>
      <div class="excerpt">${s.map(e=>np(e)).join(" / ")}</div>
      <div class="go-wrap"><button class="go2" data-go="#/practice/${e.id}/${t.id}/${encodeURIComponent(r)}">›</button></div>`)},s=e=>{ns.querySelectorAll(".mrow").forEach(e=>e.classList.remove("on")),e.classList.add("on"),i(e.dataset.group||"")};ns.querySelectorAll("[data-group]").forEach(e=>e.addEventListener("click",()=>s(e))),i(r[0]?.[0]||""),nC(()=>{let e=Array.from(ns.querySelectorAll("[data-group]"));if(!e.length)return"没有可随机的篇目";let t=e[Math.floor(Math.random()*e.length)];return s(t),`已随机：${t.dataset.group||""}`})}async function nG(e,t,n=""){let a;n$("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 ${t.name}${n?` \xb7 ${n}`:""}`,ns.innerHTML=nR(e,t,n);try{a=await nU(t)}catch(a){ns.innerHTML=nO(e,t,a,n);return}if(!nP(e,t,n))return;let r=a.cards,i=a.bad;if(n&&(r=r.filter(e=>(e.tags[0]||"")===n)),!r.length){ns.innerHTML=`<section class="page">${nD(e,t,"没有可用条目",n)}
      <div class="warn">该${n?"分组":"知识点"}没有可渲染的条目（坏数据 ${i} 条）。</div>
      <a class="btn" href="#/practice/${e.id}">返回</a></section>`;return}let s=()=>{let n=new Set(nk(e,t).map(e=>e.id)),a=nu.q.trim().toLowerCase(),i=r.filter(e=>("wrong"!==nu.tab||!!n.has(e.id))&&(!a||`${e.front} ${e.back} ${e.context}`.toLowerCase().includes(a))),s=document.getElementById("cardList");if(!s)return;let l="content-words"===t.id||"function-words"===t.id,o="pinyin"===t.id;s.innerHTML=i.map(a=>{let r=`${e.id}/${t.id}/${a.id}`,i=!nu.cover||no.has(r);return`<article class="carditem${o?" pinyin-card":""}">
        <div class="body">
          <div class="front">${np(a.front)}</div>
          ${!o&&a.context?`<div class="context">${np(a.context)}</div>`:""}
          <div class="back ${i?"":"hidden"}" data-reveal="${np(r)}">${i?np(a.back):"点此显示"}</div>
          ${i&&a.explain?`<div class="explain">${np(a.explain)}</div>`:""}
          ${a.tags.length?`<div class="tags">${a.tags.map(e=>l?`<button class="chip chip-link" data-poem="${np(e)}" title="跳到该篇正文">${np(e)} →</button>`:`<span class="chip">${np(e)}</span>`).join("")}</div>`:""}
        </div>
        <button class="star ${n.has(a.id)?"on":""}" data-star="${np(a.id)}" title="加入 / 移出错题本">★</button>
      </article>`}).join("")||`<div class="empty">${"wrong"===nu.tab?"错题本还是空的：点卡片右侧的 ★ 加入。":"没有匹配的条目"}</div>`},l=()=>{ns.innerHTML=`<section class="page">
      ${nD(e,t,`${r.length} 条 \xb7 可遮盖 / 可筛选 / 错题本`,n)}
      ${i?`<div class="warn">已跳过 ${i} 条不符合 schema 的坏数据，其余条目不受影响。</div>`:""}
      <div class="toolbar">
        <input class="input" id="q" placeholder="筛选：关键词" value="${np(nu.q)}">
        <div class="seg">
          <button data-tab="all" class="${"all"===nu.tab?"on":""}">全部</button>
          <button data-tab="wrong" class="${"wrong"===nu.tab?"on":""}">错题本</button>
        </div>
        <button class="btn btn-ghost" id="cover">${nu.cover?"全部显示":"全部遮盖"}</button>
      </div>
      <div class="list" id="cardList"></div>
    </section>`,s();let a=document.getElementById("q");if(a){let e=()=>{nu.q=a.value,s()};a.addEventListener("input",e),a.addEventListener("change",e),a.addEventListener("compositionend",e)}ns.querySelectorAll("[data-tab]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.tab;("all"===t||"wrong"===t)&&(nu.tab=t,l())})),document.getElementById("cover")?.addEventListener("click",()=>{nu.cover=!nu.cover,no.clear(),l()}),document.getElementById("cardList")?.addEventListener("click",n=>{let a=n.target,i=a?.closest("[data-reveal]"),l=i?.dataset.reveal;if(i&&l){no.add(l),s();return}let o=a?.closest("[data-poem]"),c=o?.dataset.poem;if(o&&c){let t=nZ(e.id);if(!t)return;nW(e.id).then(n=>{let a=n.find(e=>e.title===c);a?location.hash=`#/practice/${e.id}/${t}/${a.id}`:o.textContent=`${c}（未收录正文）`});return}let d=a?.closest("[data-star]"),u=d?.dataset.star;if(d&&u){let n=r.find(e=>e.id===u);n&&(!function(e,t,n){let a=nw(),r=nx(e,t),i=nk(e,t),s=i.findIndex(e=>e.id===n.id);s>=0?i.splice(s,1):i.push({id:n.id,fp:n.fp}),a[r]=i;try{localStorage.setItem(nl,JSON.stringify(a))}catch{}}(e,t,n),s())}})};l()}function n_(e){return e&&"object"==typeof e?"string"!=typeof e.id||"string"!=typeof e.title||"string"!=typeof e.file?null:{id:e.id,title:e.title,file:e.file,dynasty:nh(e.dynasty),author:nh(e.author),folder:nh(e.folder)}:null}async function nQ(e,t){let n;if(n$("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 ${t.name}`,ns.innerHTML=nR(e,t),!t.data){ns.innerHTML=nO(e,t,Error("缺少 data 字段"));return}try{n=await ny(t.data)}catch(n){ns.innerHTML=nO(e,t,n);return}if(decodeURIComponent(location.hash)!==`#/practice/${e.id}/${t.id}/poems`)return;let a=[],r=new Set,i=0;(Array.isArray(n)?n:[]).forEach(e=>{let t=n_(e);!t||r.has(t.id)?i++:(r.add(t.id),a.push(t))}),ns.innerHTML=`<section class="page">
    <div class="sel">
      <div class="sel-list">
        <div class="sel-head">
          <button class="back" data-go="#/practice/${e.id}/${t.id}" aria-label="返回古诗文">‹</button>
          <b>${np(t.name)} \xb7 篇目</b><span class="spacer"></span>
          <button class="dice" id="subDice" aria-label="本页随机">🎲</button>
        </div>
        ${i?`<div class="warn">已跳过 ${i} 条坏索引</div>`:""}
        ${a.map((e,t)=>`
          <button class="mrow ${0===t?"on":""}" data-pid="${np(e.id)}">
            <span>${np(e.title)}</span><span class="grade-none">${np(e.dynasty||"")}</span>
          </button>`).join("")}
      </div>
      <div class="sel-detail preview" id="preview"></div>
    </div>
    <div class="foot-hint"><span id="subDiceHint">先选篇目，再进入正文</span><span>\xb7</span><span>骰子：随机高亮一个篇目</span><span>\xb7</span><span>10 秒内连点 10 次 → 随机测试</span></div>
  </section>`;let s=t.data.slice(0,t.data.lastIndexOf("/")+1),l=async n=>{let a=document.getElementById("preview");if(!a)return;a.dataset.pid=n.id;let r=`${n.dynasty||""}${n.dynasty&&n.author?" \xb7 ":""}${n.author||""}`,i=`#/practice/${e.id}/${t.id}/${encodeURIComponent(n.id)}`;a.innerHTML=`<h3>${np(n.title)}</h3><div class="byline">${np(r)}</div><div class="excerpt">载入中…</div>
      <div class="go-wrap"><button class="go2" data-go="${i}">›</button></div>`;let l="（无法读取正文）";try{l=((await ny(s+n.file)).lines||[]).map(e=>np(e.text)).join("\n")}catch{}a.dataset.pid===n.id&&(a.innerHTML=`<h3>${np(n.title)}</h3><div class="byline">${np(r)}</div><div class="excerpt">${l}</div>
      <div class="go-wrap"><button class="go2" data-go="${i}">›</button></div>`)},o=e=>{ns.querySelectorAll(".mrow").forEach(e=>e.classList.remove("on")),e.classList.add("on");let t=a.find(t=>t.id===e.dataset.pid);t&&l(t)};ns.querySelectorAll("[data-pid]").forEach(e=>e.addEventListener("click",()=>o(e))),a[0]&&l(a[0]),nC(()=>{let e=Array.from(ns.querySelectorAll("[data-pid]"));if(!e.length)return"没有可随机的篇目";let t=e[Math.floor(Math.random()*e.length)];return o(t),`已随机：${t.querySelector("span")?.textContent||""}`})}let nK=/^[\s，。！？；：、“”‘’（）《》〈〉…—·,.!?;:"'()\[\]{}<>【】]$/;function nX(e){let t,n=/[A-Za-z0-9][A-Za-z0-9'_\-]*|[^A-Za-z0-9]/g,a=[];for(;null!==(t=n.exec(e));){let e=t[0];e&&!/[\s\n\r\t]/.test(e)&&a.push(e)}return a}function nY(){document.querySelectorAll(".qdock").forEach(e=>e.remove()),document.body.classList.remove("dock-open")}function n0(e,t,n,a="退出背诵"){var r;let i,s=0,l=[],o=[],c=-1,d=!1,u=-1,p=[],f=!1,m=(r=`
    <div class="recite-opts" id="reciteOpts"></div>
    <div class="recite-tools">
      <button class="btn btn-ghost" data-r="hint">提示</button>
      <button class="btn btn-ghost" data-r="del">删除</button>
      <button class="btn btn-ghost" data-r="retry">重试本句</button>
      <button class="btn btn-ghost" data-r="next">下一句</button>
      <button class="btn btn-ghost" data-r="all">重试整篇</button>
      <button class="btn" data-r="exit">${np(a)}</button>
    </div>
    <div class="recite-hint">1 / 2 / 3 选字 \xb7 Backspace 删除 \xb7 Enter 下一句 \xb7 ← → 切换句子</div>`,nY(),(i=document.createElement("div")).className="qdock",i.innerHTML=`<div class="qdock-inner">${r}</div>`,document.body.appendChild(i),document.body.classList.add("dock-open"),i),h=m.querySelector("#reciteOpts"),v=()=>{d=l.length>0&&!l.some((e,t)=>t>0&&"covered"===e.status)},b=e=>{for(let t=1;t<l.length;t++){let n=(e+t)%l.length;if(n>0&&"covered"===l[n].status)return n}return -1},g=()=>{if(f)return;e.innerHTML=`<div class="recite-progress">第 ${t.length?s+1:0} / ${t.length} 句</div>
      <div class="recite-sentence">${l.map((e,t)=>{let n="real"===e.status||"revealed"===e.status?e.text:"covered"===e.status?"":e.user;return`<span class="unit ${e.status}${t===c?" active":""}" data-u="${t}">${n?np(n):"&nbsp;"}</span>`}).join("")}</div>
      <div class="recite-tip">${d?"本句已完成：可重试本句或进入下一句":"点击格子定位 \xb7 再点当前格可直接显示（变黄）"}</div>`,(()=>{if(h){if(c<0||d){h.innerHTML="",u=-1;return}if(u!==c){let e=l[c].text;p=[e,...((e,n)=>{let a=new Set;t.forEach(t=>nX(t).forEach(t=>{nK.test(t)||t===e||a.add(t)})),l.forEach((t,r)=>{r===n||t.text===e||nK.test(t.text)||a.add(t.text)});let r=Array.from(a);for(let e=r.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[r[e],r[t]]=[r[t],r[e]]}let i=r.slice(0,2),s=["▔","◆","◇"],o=0;for(;i.length<2;)i.push(s[o++%s.length]);return i})(e,c)];for(let e=p.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[p[e],p[t]]=[p[t],p[e]]}u=c}h.innerHTML=p.map((e,t)=>`<button class="choice" data-o="${t}"><b>${t+1}</b><span>${np(e)}</span></button>`).join("")}})();let n=m.querySelector('[data-r="next"]');n&&(n.disabled=!(d&&s<t.length-1));let a=m.querySelector('[data-r="all"]');a&&(a.disabled=t.length<2)},$=()=>{l.forEach((e,t)=>{t>0&&"filled"===e.status&&(e.status=e.user===e.text?"correct":"wrong")}),g()},y=()=>{l=nX(t[s]||"").map((e,t)=>({text:e,user:"",status:0===t||nK.test(e)?"real":"covered"})),o=[],c=l.findIndex((e,t)=>t>0&&"covered"===e.status),d=!1,u=-1,g()},w=e=>{if(c<0||d)return;let t=l[c];t.user=p[e]||"",t.status="filled",o.includes(c)||o.push(c);let n=c;v(),c=d?-1:b(n),g(),d&&$()},x=e=>{!(e<=0)&&(l[e].status="revealed",l[e].user="",o.includes(e)||o.push(e),v(),c=d?-1:b(e),g(),d&&$())},k=()=>{for(;o.length;){let e=o.pop();if(e<=0)continue;let t=l[e];if("covered"!==t.status){t.status="covered",t.user="",c=e,d=!1,g();return}}},E=e=>{let n=s+e;n<0||n>=t.length||(s=n,y())},S=e=>{if(f)return;let t=e.target?.closest("[data-u]");if(!t)return;let n=Number(t.dataset.u);if(Number.isFinite(n)&&!(n<=0)){if(c===n&&"covered"===l[n].status)return void x(n);if("covered"===l[n].status){c=n,u=-1,g();return}l[n].status="covered",l[n].user="",o=o.filter(e=>e!==n),c=n,d=!1,u=-1,g()}},M=e=>{if(f)return;let t=e.target?.closest("[data-o]");t&&w(Number(t.dataset.o))},L=e=>{if(f)return;let t=e.target?.closest("[data-r]")?.dataset.r;t&&("hint"===t?c>0&&!d&&x(c):"del"===t?k():"retry"===t?y():"next"===t?d&&E(1):"all"===t?(s=0,y()):"exit"===t&&n())},j=e=>{if(f)return;let n=e.target;!(n&&/^(INPUT|TEXTAREA|SELECT)$/.test(n.tagName))&&("1"===e.key||"2"===e.key||"3"===e.key?c>=0&&!d&&(e.preventDefault(),w(Number(e.key)-1)):"Backspace"===e.key?(e.preventDefault(),k()):"Enter"===e.key?d&&s<t.length-1&&(e.preventDefault(),E(1)):"ArrowRight"===e.key?(e.preventDefault(),E(1)):"ArrowLeft"===e.key&&(e.preventDefault(),E(-1)))};return e.addEventListener("click",S),h&&h.addEventListener("click",M),m.addEventListener("click",L),document.addEventListener("keydown",j),y(),()=>{f||(f=!0,e.removeEventListener("click",S),h&&h.removeEventListener("click",M),m.removeEventListener("click",L),document.removeEventListener("keydown",j),m.remove(),document.body.classList.remove("dock-open"))}}async function n1(e,t,n){let a;if(n$("practice"),ns.innerHTML=`<section class="page">${nD(e,t,"载入中…")}<div class="empty">正在读取篇目…</div></section>`,!t.data){ns.innerHTML=nO(e,t,Error("缺少 data 字段"));return}try{let e=await ny(t.data),r=(Array.isArray(e)?e:[]).map(n_).filter(e=>!!e).find(e=>e.id===n);if(!r)throw Error("找不到该篇目");let i=t.data.slice(0,t.data.lastIndexOf("/")+1);a=await ny(i+r.file)}catch(n){ns.innerHTML=nO(e,t,n);return}let r=`#/practice/${e.id}/${t.id}/${n}`;if(decodeURIComponent(location.hash)!==r)return;n$("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 ${t.name} \xb7 ${a.title||n}`;let i=a.title?await nV(a.title):[],s=(a.lines||[]).map(e=>String(e.text||"").trim()).filter(Boolean),l=()=>{nN();let r=nu.poemTab,o=nH,c="";if("text"===r)c=(a.lines||[]).map(e=>`<span class="line">${np(e.text)}</span>`).join("");else if("pinyin"===r)c=(a.lines||[]).map(e=>{let t=Array.from(String(e.text||""));return`<span class="line">${t.map((t,n)=>`<span class="ch"><i>${np((e.pinyin||[])[n]||"")}</i><b class="${nu.cover?"cover":""}">${np(t)}</b></span>`).join("")}</span>`}).join("");else{let e="translation"===r?a.translation:"notes"===r?a.notes:a.appreciation;c=`<div class="note-block"><h4>${"translation"===r?"译文":"notes"===r?"注释":"赏析"}</h4><p>${np(e||"（暂无）")}</p></div>`}let d=i.length?`<details class="rel-block">
      <summary>本篇相关实词 / 虚词（${i.length}）</summary>
      ${i.map(({kind:e,card:t})=>`<div class="rel-word">
        <span class="rel-kind">${e}</span>
        <b>${np(t.front)}</b>
        <span>${np(t.back)}</span>
        ${t.context?`<i>${np(t.context)}</i>`:""}
      </div>`).join("")}
    </details>`:"";if(ns.innerHTML=`<section class="page">
      <div class="crumb"><a href="#/">主页</a> / <a href="#/practice/${e.id}">${np(e.name)}</a> / <a href="#/practice/${e.id}/${t.id}">${np(t.name)}</a> / <a href="#/practice/${e.id}/${t.id}/poems">篇目</a> / ${np(a.title||n)}</div>
      ${o?"":`<div class="poem-tabs">
        ${[["text","原文"],["pinyin","注音"],["translation","译文"],["notes","注释"],["appreciation","赏析"]].map(([e,t])=>`<button data-tab="${e}" class="${r===e?"on":""}">${t}</button>`).join("")}
        ${"pinyin"===r?`<button id="cover">${nu.cover?"全部显示":"全部遮盖"}</button>`:""}
      </div>`}
      <div class="poem-body">
        <div class="poem-title">${np(a.title||"")}</div>
        <div class="poem-meta">${np(a.dynasty||"")}${a.dynasty&&a.author?" \xb7 ":""}${np(a.author||"")}</div>
        ${o?'<div class="reciter-host" id="reciterHost"></div>':`${c}${d}${a.source?`<div class="note-block"><h4>出处</h4><p>${np(a.source)}</p></div>`:""}`}
      </div>
      ${o?"":'<div class="recite-bar"><button class="btn" id="recite">逐字背诵（不限时）</button></div>'}
    </section>`,o){let e=document.getElementById("reciterHost");e&&(s.length?nq=n0(e,s,()=>{nH=!1,l()},"退出背诵"):e.innerHTML='<div class="empty">本篇暂无正文。</div>');return}ns.querySelectorAll("[data-tab]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.tab;("text"===t||"pinyin"===t||"translation"===t||"notes"===t||"appreciation"===t)&&(nu.poemTab=t,l())})),document.getElementById("cover")?.addEventListener("click",()=>{nu.cover=!nu.cover,l()}),document.getElementById("recite")?.addEventListener("click",()=>{nH=!0,l()})};l()}let n2="phirecy.customtext.v1";function n7(e,t){try{let n=JSON.parse(localStorage.getItem(n2)||"{}");null==t?delete n[e]:n[e]=t,localStorage.setItem(n2,JSON.stringify(n))}catch{}}async function n3(e){let t=await fetch(encodeURI(e));if(!t.ok)throw Error(`读取失败（${t.status}）`);return t.text()}async function n4(e,t,n){if(n$("practice"),!t.data){ns.innerHTML=nO(e,t,Error("缺少 data 字段"));return}let a=t.data.slice(0,t.data.lastIndexOf("/")+1),r=[];try{var i;let e,n;e=(i=await ny(t.data))&&"object"==typeof i?i:{},n=[],(Array.isArray(e.groups)?e.groups:[]).forEach(e=>{if(!e||"object"!=typeof e)return;let t=[];(Array.isArray(e.files)?e.files:[]).forEach(e=>{!e||"object"!=typeof e||"string"==typeof e.file&&e.file&&t.push({title:"string"==typeof e.title?e.title:e.file,file:e.file})}),t.length&&n.push({name:"string"==typeof e.name?e.name:"",files:t})}),r=n}catch(n){ns.innerHTML=nO(e,t,n);return}let s=r.flatMap(e=>e.files),l=n?decodeURIComponent(n):"";if(!l){document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 ${t.name}`,ns.innerHTML=`<section class="page">
      <div class="crumb"><a href="#/">主页</a> / <a href="#/practice/${e.id}">${np(e.name)}</a> / ${np(t.name)}</div>
      <div class="poem-title">${np(t.name)}</div>
      <div class="poem-meta">把 .txt 放入 <code>bank/自定义背诵/&lt;子文件夹&gt;/</code>，并在 <code>index.json</code> 登记，即可在此选择</div>
      ${s.length?r.map(e=>`
        <div class="tagline" style="margin:12px 0 6px">${np(e.name||"未分组")}</div>
        ${e.files.map(e=>`<button class="mrow" data-cf="${np(e.file)}">
          <span>${np(e.title)}<small class="bestline">${np(e.file)}</small></span>
          <i class="badge t-white">篇</i>
        </button>`).join("")}`).join(""):'<div class="empty">还没有自定义背诵文件。</div>'}
    </section>`,ns.querySelectorAll("[data-cf]").forEach(n=>n.addEventListener("click",()=>{let a=n.dataset.cf||"";nb(`#/practice/${e.id}/${t.id}/${encodeURIComponent(a)}`)}));return}let o=s.find(e=>e.file===l);if(!o){ns.innerHTML=nO(e,t,Error("找不到该背诵文件"));return}let c=`#/practice/${e.id}/${t.id}/${encodeURIComponent(l)}`;if(location.hash!==c&&decodeURIComponent(location.hash)!==`#/practice/${e.id}/${t.id}/${l}`)return;let d=a+l,u=function(e){try{let t=JSON.parse(localStorage.getItem(n2)||"{}");return"string"==typeof t[e]?t[e]:null}catch{return null}}(l)??"";if(!u)try{u=await n3(d)}catch(n){ns.innerHTML=nO(e,t,n);return}document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 ${o.title}`;let p=()=>{nN();let n=(u.replace(/\r/g,"").match(/(?:[^。！？!?…\n]*[。！？!?…]+)|(?:[^。！？!?…\n]+)(?=\n|$)/g)||[]).map(e=>e.trim()).filter(Boolean);ns.innerHTML=`<section class="page">
      <div class="crumb"><a href="#/">主页</a> / <a href="#/practice/${e.id}">${np(e.name)}</a> / <a href="#/practice/${e.id}/${t.id}">${np(t.name)}</a> / ${np(o.title)}</div>
      <div class="poem-body">
        <div class="poem-title">${np(o.title)}</div>
        <div class="poem-meta">${np(l)} \xb7 逐句背诵 \xb7 不限时</div>
        ${n.length?'<div class="reciter-host" id="reciterHost"></div>':'<div class="empty">文件为空。</div>'}
      </div>
      <details class="custom-editor">
        <summary>编辑文本（保存到本机；原文件：${np(l)}）</summary>
        <textarea id="customEdit" rows="8">${np(u)}</textarea>
        <div class="actions" style="justify-content:flex-start">
          <button class="btn" id="customApply">应用并保存</button>
          <button class="btn ghost" id="customReload">从文件重载</button>
        </div>
      </details>
    </section>`;let a=document.getElementById("reciterHost");a&&n.length&&(nq=n0(a,n,()=>{nN(),nb(`#/practice/${e.id}/${t.id}`)},"返回列表")),document.getElementById("customApply")?.addEventListener("click",()=>{let e=document.getElementById("customEdit");e&&(n7(l,u=e.value),p())}),document.getElementById("customReload")?.addEventListener("click",async()=>{n7(l,null);try{u=await n3(d)}catch{return}p()})};p()}let n6=[{a:"0\xb0",sin:"0",cos:"1",tan:"0"},{a:"30\xb0",sin:"1/2",cos:"√3/2",tan:"√3/3"},{a:"45\xb0",sin:"√2/2",cos:"√2/2",tan:"1"},{a:"60\xb0",sin:"√3/2",cos:"1/2",tan:"√3"},{a:"90\xb0",sin:"1",cos:"0",tan:"不存在"},{a:"120\xb0",sin:"√3/2",cos:"-1/2",tan:"-√3"},{a:"135\xb0",sin:"√2/2",cos:"-√2/2",tan:"-1"},{a:"150\xb0",sin:"1/2",cos:"-√3/2",tan:"-√3/3"},{a:"180\xb0",sin:"0",cos:"-1",tan:"0"}],n5={nested:{name:"嵌套根式",en:"NESTED RADICAL",desc:"√(a \xb1 2√b) 化为 √m \xb1 √n，先找 m+n 与 mn"},sqrt:{name:"开平方根",en:"SQUARE ROOT",desc:"把 √n 化为最简根式 a√b（b 不含平方因子）"}};function n9(e,t,n){let a,r=Math.min(window.devicePixelRatio||1,2),i=e.clientWidth||240,s=e.clientHeight||240;e.width=Math.round(i*r),e.height=Math.round(s*r);let l=e.getContext("2d");if(!l)return;l.setTransform(r,0,0,r,0,0),l.clearRect(0,0,i,s);let o=i/2,c=s/2,d={accent:(a=getComputedStyle(document.documentElement)).getPropertyValue("--accent").trim()||"#008888",line:a.getPropertyValue("--line").trim()||"#BFE3E3"},u=Math.min(i,s)/2-8;l.beginPath(),l.arc(o,c,15,0,2*Math.PI),l.fillStyle=d.accent,l.fill(),l.fillStyle="#fff",l.font=`700 ${n>99?10:12}px system-ui, sans-serif`,l.textAlign="center",l.textBaseline="middle",l.fillText(String(n),o,c+.5);let p=t.length;if(!p)return;let f=(u-15-10)/p;t.forEach((e,t)=>{let n=25+f*(t+1);l.beginPath(),l.arc(o,c,n,0,2*Math.PI),l.strokeStyle=d.line,l.lineWidth=1.5,l.stroke();for(let t=0;t<e;t++){let a=-Math.PI/2+2*Math.PI*t/e;l.beginPath(),l.arc(o+Math.cos(a)*n,c+Math.sin(a)*n,e>20?2:2.6,0,2*Math.PI),l.fillStyle=d.accent,l.fill()}})}ev(),function(e){if("function"!=typeof matchMedia)return;let t=matchMedia("(prefers-color-scheme: dark)");"function"==typeof t.addEventListener&&t.addEventListener("change",()=>{"auto"===tT()&&(tH("auto"),e())})}(()=>{location.hash.startsWith("#/practice")&&nM()}),"serviceWorker"in navigator&&/^https?:$/.test(location.protocol)&&window.addEventListener("load",()=>{navigator.serviceWorker.register(new URL("sw.js",document.baseURI)).catch(()=>{})}),ny("bank/manifest.json").then(e=>{if(!e||!Array.isArray(e.subjects)||!e.subjects.length)throw Error("清单缺少 subjects");nc=e,x(),T(),eu(),nM()}).catch(e=>{ns.innerHTML=`<section class="page"><div class="warn">清单读取失败：${np(nm(e))}</div>${ng()}</section>`})})();