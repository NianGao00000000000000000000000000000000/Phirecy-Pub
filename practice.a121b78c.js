(()=>{"use strict";let e;var t={},n={};function a(e){var r=n[e];if(void 0!==r)return r.exports;var i=n[e]={exports:{}};return t[e](i,i.exports,a),i.exports}a.m=t,a.r=e=>{"u">typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},a.rv=()=>"1.7.12",a.ruid="bundler=rspack@1.7.12";let r=["Perfect","Good","Middle","Bad","Wrong","Miss"],i={Perfect:1,Good:.95,Middle:.9,Bad:.75,Wrong:0,Miss:0};function s(e,t){if(t<=0)return"Perfect";let n=e/t;return n<=1/3?"Perfect":n<=2/3?"Good":n<=4/3?"Middle":"Bad"}function l(e){let t="Perfect";return e.forEach(e=>{r.indexOf(e)>r.indexOf(t)&&(t=e)}),t}function o(e,t){return"φ"===e?"t-gold":"V"===e?"Good"===t?"t-hd":"Middle"===t?"t-ez":"t-white":"S"===e&&"Middle"===t?"t-ez":"t-white"}function c(e){return Math.floor(100*e+1e-9)/100}function d(e){let t=Math.max(0,Math.round(e/1e3)),n=Math.floor(t/60);return`${String(n).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}let u={profile:"phirecy.profile.v1",assets:"phirecy.assets.v1",checkin:"phirecy.checkin.v1",records:"phirecy.records.v1",rks:"phirecy.rks.v1",best:"phirecy.best.v1"};function p(e,t){try{let n=localStorage.getItem(e);if(!n)return t;let a=JSON.parse(n);return a&&"object"==typeof a?a:t}catch{return t}}function f(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function m(e,t=0){return"number"==typeof e&&Number.isFinite(e)?e:t}function h(e){let t=String(e.getMonth()+1).padStart(2,"0"),n=String(e.getDate()).padStart(2,"0");return`${e.getFullYear()}-${t}-${n}`}function v(){return h(new Date)}function b(e){let t=e.split("-").map(Number);return 3!==t.length||t.some(e=>!Number.isFinite(e))?null:new Date(t[0],t[1]-1,t[2])}function g(e,t){let n=new Date(e.getFullYear(),e.getMonth(),e.getDate());return n.setDate(n.getDate()+t),n}function $(){let e=p(u.profile,{});if("string"==typeof e.uid&&e.uid)return{uid:e.uid,nickname:"string"==typeof e.nickname&&e.nickname?e.nickname:"本地用户",joinedAt:"string"==typeof e.joinedAt?e.joinedAt:new Date().toISOString(),approved:!0===e.approved};let t={uid:`p${Date.now().toString(36)}`,nickname:"本地用户",joinedAt:new Date().toISOString(),approved:!1};return f(u.profile,t),t}function y(e=$()){return Array.from(e.nickname)[0]||"ME"}function w(){let e=p(u.assets,{});return{battery:c(m(e.battery)),miaocoin:Math.max(0,Math.floor(m(e.miaocoin)))}}function x(){let e=p(u.checkin,{}),t=Array.isArray(e.days)?e.days.filter(e=>"string"==typeof e):[];return{streak:Math.max(0,Math.floor(m(e.streak))),totalDays:Math.max(0,Math.floor(m(e.totalDays,t.length))),lastDay:"string"==typeof e.lastDay?e.lastDay:"",days:t}}function k(){let e=x(),t=e.lastDay?b(e.lastDay):null;if(!t)return e;let n=new Date,a=w(),r=!1;for(let i=g(t,1);h(i)<h(n);i=g(i,1)){let t=h(i);if(0===e.streak){e.lastDay=t,r=!0;continue}if(a.battery>=1)a.battery=c(a.battery-1),e.lastDay=t,r=!0;else{e.streak=0,e.lastDay=t,r=!0;break}}return r&&(e.days.length&&(e.days=e.days.filter(e=>(b(e)?.getTime()||0)>=g(n,-62).getTime())),f(u.assets,a),f(u.checkin,e)),e}function E(){let e=k(),t=v();if(e.lastDay===t)return{newDay:!1,streak:e.streak,totalDays:e.totalDays};let n=e.lastDay?b(e.lastDay):null,a=h(g(new Date,-1));return e.streak=n&&e.lastDay===a?e.streak+1:1,e.totalDays+=1,e.lastDay=t,e.days.includes(t)||e.days.push(t),e.days=e.days.filter(e=>(b(e)?.getTime()||0)>=g(new Date,-62).getTime()),f(u.checkin,e),{newDay:!0,streak:e.streak,totalDays:e.totalDays}}function S(){let e=p(u.rks,{});return Array.isArray(e.values)?e.values.filter(e=>"number"==typeof e&&Number.isFinite(e)):[]}function M(){return function(e,t=20){return c(e.slice().sort((e,t)=>t-e).slice(0,t).reduce((e,t)=>e+t,0)/20)}(S())}function L(){let e=p(u.records,{});return(Array.isArray(e.list)?e.list:[]).filter(e=>!!e&&"object"==typeof e&&"string"==typeof e.t)}function j(e){f(u.records,{list:e.slice(0,100)})}function A(){let e=p(u.best,{}),t={};return Object.entries(e||{}).forEach(([e,n])=>{n&&"object"==typeof n&&"number"==typeof n.score&&(t[e]=n)}),t}function I(e,t){return t&&"na"!==t?`${e}:${t}`:e}function T(e,t){let n=A(),a=I(e,t);return n[a]?n[a]:t&&"na"!==t?null:n[e]||null}function N(){let e=w(),t=`电池 ${e.battery.toFixed(2)} \xb7 miaocoin ${e.miaocoin}`;document.querySelectorAll(".rks").forEach(e=>{e.textContent=S().length?`rks ${M().toFixed(2)}`:"rks —",e.title=t});let n=y();document.querySelectorAll(".avatar").forEach(e=>{e.textContent=n,e.title="个人中心"})}function H(e,t,n,a){var r,i;let s,l,o,d;try{s=JSON.parse(e)}catch{throw Error("远端 profile.json 不是有效 JSON")}if(!s||"object"!=typeof s)throw Error("远端 profile.json 结构无效");let p=s,h=$();if("string"!=typeof p.uid||!p.uid)throw Error("远端 profile.json 缺少 uid");if(p.uid!==h.uid)throw Error(`远端账户 ${p.uid} 与本机 ${h.uid} 不一致，已中止同步`);let v="string"==typeof p.nickname&&p.nickname?p.nickname:h.nickname;f(u.profile,{uid:h.uid,nickname:"remote"===a?v:h.nickname,joinedAt:"string"==typeof p.joinedAt?p.joinedAt:h.joinedAt,approved:!0===p.approved||h.approved});let y=p.assets&&"object"==typeof p.assets?p.assets:null;if(y){let e=w();f(u.assets,{battery:c(Math.max(e.battery,m(y.battery))),miaocoin:Math.max(e.miaocoin,Math.floor(m(y.miaocoin)))})}let k=p.checkin&&"object"==typeof p.checkin?p.checkin:null;if(k){let e=x(),t=Array.from(new Set([...e.days,...Array.isArray(k.days)?k.days.filter(e=>"string"==typeof e):[]])).sort(),n="string"==typeof k.lastDay&&k.lastDay>e.lastDay?k.lastDay:e.lastDay;f(u.checkin,{streak:Math.max(e.streak,Math.floor(m(k.streak))),totalDays:Math.max(e.totalDays,Math.floor(m(k.totalDays))),lastDay:n,days:t.filter(e=>(b(e)?.getTime()||0)>=g(new Date,-62).getTime())})}let E=L().length,M=(r=L(),l=[],t.split(/\r?\n/).forEach(e=>{let t=e.trim();if(t)try{let e=JSON.parse(t);e&&"object"==typeof e&&"string"==typeof e.t&&l.push(e)}catch{}}),i=l,o=new Set,d=[],[...r,...i].forEach(e=>{if(!e||"string"!=typeof e.t)return;let t=`${e.t}|${e.kind}|${e.mode}`;o.has(t)||(o.add(t),d.push(e))}),d.sort((e,t)=>e.t<t.t?1:e.t>t.t?-1:0),d.slice(0,100));j(M);let A=Array.from(new Set([...S(),...function(e){try{let t=JSON.parse(e||"{}");if(!t||"object"!=typeof t)return[];let n=t.values;return Array.isArray(n)?n.filter(e=>"number"==typeof e&&Number.isFinite(e)):[]}catch{return[]}}(n)])).sort((e,t)=>t-e).slice(0,200);f(u.rks,{values:A}),N();let I=Math.max(0,M.length-E);return`档案${"remote"===a?"采用远端昵称":"保留本机昵称"} \xb7 记录 ${M.length} 条（新增 ${I}）\xb7 rks 池 ${A.length} 条`}let q="phirecy.sources.v1",B="phirecy.sources.notice.v1",C="NianGao00000000000000000000000000000000",D={resources:{owner:C,repo:"Phirecy-Pub",branch:"main",token:""},data:{owner:C,repo:"Phirecy",branch:"",token:""},notes:{owner:C,repo:"RENOTE",branch:"",token:""},strategy:"remote"};function O(e,t){return"string"==typeof e?e.trim():t}function P(e,t){return e&&"object"==typeof e?{owner:O(e.owner,t.owner),repo:O(e.repo,t.repo),branch:O(e.branch,t.branch),token:O(e.token,t.token)}:{...t}}function R(e){try{localStorage.setItem(q,JSON.stringify(e))}catch{}return e}function U(){let e=function(e,t){try{let n=localStorage.getItem(e);if(!n)return{...t};let a=JSON.parse(n);if(!a||"object"!=typeof a)return{...t};return{owner:O(a.owner,t.owner),repo:O(a.repo,t.repo),branch:O(a.branch,t.branch),taskBranch:O(a.taskBranch,t.taskBranch),token:O(a.token,t.token),strategy:"local"===a.strategy?"local":"remote"}}catch{return{...t}}}("phirecy.sync.v1",{owner:"",repo:"",branch:"",taskBranch:"main",token:"",strategy:"remote"});if(!e.owner&&!e.token&&!e.repo)return{...D,resources:{...D.resources},data:{...D.data},notes:{...D.notes}};let t=/(pub|dist)/i.test(e.repo),n={resources:{...D.resources,owner:e.owner||D.resources.owner,token:t?e.token:""},data:{...D.data,owner:e.owner||D.data.owner,branch:e.branch,token:e.token},notes:{...D.notes,owner:e.owner||D.notes.owner,branch:e.branch,token:""},strategy:e.strategy};R(n);try{localStorage.setItem(B,`已从旧配置 phirecy.sync.v1 迁移：${e.owner||"（无 owner）"}/${e.repo||"（无 repo）"} 的 token 已放入数据源；请确认数据源仓库与笔记源 token。`)}catch{}return n}function z(){try{let e=localStorage.getItem(q);if(!e)return U();let t=JSON.parse(e);if(!t||"object"!=typeof t)return U();return{resources:P(t.resources,D.resources),data:P(t.data,D.data),notes:P(t.notes,D.notes),strategy:"local"===t.strategy?"local":"remote"}}catch{return U()}}function F(e,t){let n=z();return n[e]={...n[e],...t},R(n)}function Z(){return z().resources}function J(){return z().data}function W(e){return`user/${e}`}function V(e){return!!(e.owner&&e.repo)}function G(e=J()){return!!(e.owner&&e.repo&&e.token)}function _(e){return`${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}`}function Q(e){return e.split("/").map(encodeURIComponent).join("/")}function K(e){return e.split("/").map(encodeURIComponent).join("/")}function X(e){if(!e.trim())throw Error("分支为空");if(/^(main|master)$/i.test(e.trim()))throw Error("拒绝写入主分支：请用 user/<uid> 或 manager 分支，再由 PR 合入 main")}async function Y(e,t,n={}){let a={Accept:"application/vnd.github+json","X-GitHub-Api-Version":"2022-11-28",...n.headers};return e.token&&(a.Authorization=`Bearer ${e.token}`),fetch(`https://api.github.com${t}`,{...n,headers:a})}async function ee(e,t){let n="";try{let t=await e.json();if(t&&"object"==typeof t){let e=t.message;"string"==typeof e&&(n=`：${e}`)}}catch{}let a=401===e.status||403===e.status?"（检查 token 权限是否含 Contents 读写）":"";return Error(`${t}失败（HTTP ${e.status}）${n}${a}`)}function et(e){let t=new TextEncoder().encode(e),n="";for(let e=0;e<t.length;e+=32768)n+=String.fromCharCode(...t.subarray(e,e+32768));return btoa(n)}async function en(e,t,n){let a,r,i=await Y(e,`/repos/${_(e)}/contents/${K(t)}?ref=${encodeURIComponent(n)}`);if(404===i.status)return null;if(!i.ok)throw await ee(i,`读取 ${t}`);let s=await i.json();return s&&"object"==typeof s&&"string"==typeof s.content?{text:"base64"===s.encoding?(a=atob(s.content.replace(/\s/g,"")),r=Uint8Array.from(a,e=>e.charCodeAt(0)),new TextDecoder().decode(r)):s.content,sha:"string"==typeof s.sha?s.sha:""}:null}async function ea(e,t,n,a,r){if(!e.token)throw Error("需要 token 才能写入");X(n);let i=await en(e,t,n),s={message:r,content:et(a),branch:n};i?.sha&&(s.sha=i.sha);let l=await Y(e,`/repos/${_(e)}/contents/${K(t)}`,{method:"PUT",body:JSON.stringify(s)});if(!l.ok)throw await ee(l,`写入 ${t}`);let o=await l.json(),c=o&&"object"==typeof o?o.content?.sha:void 0;return"string"==typeof c?c:""}async function er(e,t){let n=await Y(e,`/repos/${_(e)}/git/ref/heads/${Q(t)}`);if(404===n.status)return null;if(!n.ok)throw await ee(n,"读取分支");let a=await n.json(),r=a&&"object"==typeof a?a.object?.sha:void 0;if("string"!=typeof r)throw Error("分支引用缺少 commit sha");let i=await Y(e,`/repos/${_(e)}/git/commits/${r}`);if(!i.ok)throw await ee(i,"读取远端提交");let s=await i.json(),l=s&&"object"==typeof s?s.tree?.sha:void 0;if("string"!=typeof l)throw Error("远端提交缺少 tree sha");return{commit:r,tree:l}}async function ei(e,t){if(!e.token)throw Error("需要 token 才能创建分支");if(X(t),await er(e,t))return"exists";let n=await Y(e,`/repos/${_(e)}`);if(!n.ok)throw await ee(n,"读取仓库信息");let a=await n.json(),r=a&&"object"==typeof a?a.default_branch:void 0;if("string"!=typeof r||!r)throw Error("仓库缺少默认分支");let i=await er(e,r);if(!i)throw Error(`默认分支 ${r} 不存在`);let s=await Y(e,`/repos/${_(e)}/git/refs`,{method:"POST",body:JSON.stringify({ref:`refs/heads/${t}`,sha:i.commit})});if(!s.ok)throw await ee(s,`创建分支 ${t}`);return"created"}async function es(e,t,n,a){if(!e.token)throw Error("需要 token 才能写入");X(t),await ei(e,t);let r=await er(e,t);if(!r)throw Error(`分支 ${t} 不存在`);let i=[];for(let t of n){let n=await Y(e,`/repos/${_(e)}/git/blobs`,{method:"POST",body:JSON.stringify({content:et(t.text),encoding:"base64"})});if(!n.ok)throw await ee(n,`写入 ${t.path}`);let a=await n.json(),r=a&&"object"==typeof a?a.sha:void 0;if("string"!=typeof r)throw Error(`写入 ${t.path} 后未返回 sha`);i.push({path:t.path,mode:"100644",type:"blob",sha:r})}let s=await Y(e,`/repos/${_(e)}/git/trees`,{method:"POST",body:JSON.stringify({base_tree:r.tree,tree:i})});if(!s.ok)throw await ee(s,"创建 tree");let l=await s.json(),o=l&&"object"==typeof l?l.sha:void 0;if("string"!=typeof o)throw Error("创建 tree 后未返回 sha");let c=await Y(e,`/repos/${_(e)}/git/commits`,{method:"POST",body:JSON.stringify({message:a,tree:o,parents:[r.commit]})});if(!c.ok)throw await ee(c,"创建提交");let d=await c.json(),u=d&&"object"==typeof d?d.sha:void 0;if("string"!=typeof u)throw Error("创建提交后未返回 sha");let p=await Y(e,`/repos/${_(e)}/git/refs/heads/${Q(t)}`,{method:"PATCH",body:JSON.stringify({sha:u,force:!1})});if(!p.ok)throw await ee(p,"更新分支");return u}function el(e){if(!G(e))throw Error("请先在同步设置里填写数据源 token（写入 user/<uid> 需要它）")}async function eo(){let e=J();el(e);let t=$().uid,n=e.branch||W(t),a=`user/${t}`,r=await en(e,`${a}/profile.json`,n);if(!r)throw Error(`远端 ${n} 还没有 ${a}/profile.json，请先推送一次`);let i=await en(e,`${a}/records.jsonl`,n),s=await en(e,`${a}/rks.json`,n);return H(r.text,i?.text||"",s?.text||"",z().strategy)}async function ec(){let e,t,n=J();el(n);let a=$().uid,r=n.branch||W(a);X(r);let i=`user/${a}`,s="",l=await en(n,`${i}/profile.json`,r);if(l){let e=await en(n,`${i}/records.jsonl`,r),t=await en(n,`${i}/rks.json`,r);s=H(l.text,e?.text||"",t?.text||"","local")}let o=(e=$(),t=L(),{uid:e.uid,profile:`${JSON.stringify({schema:"1.0",uid:e.uid,nickname:e.nickname,joinedAt:e.joinedAt,approved:e.approved,lastSync:new Date().toISOString(),assets:w(),checkin:x()},null,2)}
`,records:t.length?`${t.map(e=>JSON.stringify(e)).join("\n")}
`:"",rks:`${JSON.stringify({schema:"1.0",values:S()},null,2)}
`}),c=await es(n,r,[{path:`${i}/profile.json`,text:o.profile},{path:`${i}/records.jsonl`,text:o.records},{path:`${i}/rks.json`,text:o.rks}],`sync(${a}): 档案 / 记录 / rks`);return`已推送到 ${r} \xb7 提交 ${c.slice(0,7)}${s?` \xb7 推送前合并：${s}`:""}`}function ed(e,t=0){return"number"==typeof e&&Number.isFinite(e)?e:t}function eu(e){let t={tasks:[],links:[]};return e&&"object"==typeof e&&(Array.isArray(e.tasks)&&e.tasks.forEach(e=>{if(!e||"object"!=typeof e||"string"!=typeof e.id||!e.id||"string"!=typeof e.title||!e.title)return;let n=e.reward&&"object"==typeof e.reward?e.reward:{};t.tasks.push({id:e.id,title:e.title,desc:"string"==typeof e.desc?e.desc:"",target:"string"==typeof e.target?e.target:"",kind:"added"===e.kind||"modified"===e.kind?e.kind:"either",reward:{battery:Math.max(0,ed(n.battery)),coin:Math.max(0,Math.floor(ed(n.coin)))},status:"closed"===e.status?"closed":"open",due:"string"==typeof e.due?e.due:""})}),Array.isArray(e.links)&&e.links.forEach(e=>{!e||"object"!=typeof e||"string"==typeof e.name&&"string"==typeof e.url&&e.url&&t.links.push({name:e.name,url:e.url})})),t}function ep(e,t,n){let a=n.split("/").map(encodeURIComponent).join("/");return`https://raw.githubusercontent.com/${encodeURIComponent(e.owner)}/${encodeURIComponent(e.repo)}/${Q(t)}/${a}?t=${Date.now()}`}async function ef(){let e=Z();if(V(e))try{let t=await fetch(ep(e,e.branch||"main","tasks/tasks.json"),{cache:"no-store"});if(t.ok)return{file:eu(await t.json()),source:`资源源 \xb7 ${e.owner}/${e.repo}@${e.branch||"main"}`}}catch{}let t=await fetch(new URL("tasks/tasks.json",document.baseURI),{cache:"no-cache"});if(!t.ok)throw Error(`tasks/tasks.json 读取失败（HTTP ${t.status}）`);return{file:eu(await t.json()),source:"本地 tasks/tasks.json"}}async function em(){let e=Z(),t=e=>{if(!e||"object"!=typeof e)return{};let t=e.files;return t&&"object"==typeof t?Object.fromEntries(Object.entries(t).filter(([,e])=>"string"==typeof e&&!!e)):{}};if(V(e))try{let n=await fetch(ep(e,e.branch||"main","sync/manifest.json"),{cache:"no-store"});if(n.ok)return{files:t(await n.json()),source:`资源源 \xb7 ${e.owner}/${e.repo}`}}catch{}try{let e=await fetch(new URL("sync/manifest.json",document.baseURI),{cache:"no-cache"});if(e.ok)return{files:t(await e.json()),source:"本地 sync/manifest.json"}}catch{}return{files:{},source:"无基线"}}function eh(e){if(e&&"object"==typeof e&&"string"==typeof e.url&&e.url)return{url:e.url,bytes:"number"==typeof e.bytes?e.bytes:0,sha256:"string"==typeof e.sha256?e.sha256:"",versionCode:"number"==typeof e.versionCode?e.versionCode:void 0}}function ev(e,t){if(!e||"object"!=typeof e)return null;let n=e.latest&&"object"==typeof e.latest?e.latest:null;if(!n||"string"!=typeof n.version)return null;let a=n.pwa&&"object"==typeof n.pwa?n.pwa:null;return{channel:"string"==typeof e.channel?e.channel:"stable",minSupported:"string"==typeof e.minSupported?e.minSupported:"",latest:{version:n.version,build:"number"==typeof n.build?n.build:0,publishedAt:"string"==typeof n.publishedAt?n.publishedAt:"",notes:"string"==typeof n.notes?n.notes:"",win:eh(n.win),android:eh(n.android),pwa:a&&"string"==typeof a.build?{build:a.build}:void 0},source:t}}async function eb(){let e=Z();if(V(e))try{let t=await fetch(ep(e,e.branch||"main","sync/release.json"),{cache:"no-store"});if(t.ok){let n=ev(await t.json(),`资源源 \xb7 ${e.owner}/${e.repo}`);if(n)return n}}catch{}let t=await fetch(new URL("sync/release.json",document.baseURI),{cache:"no-cache"});if(!t.ok)throw Error(`sync/release.json 读取失败（HTTP ${t.status}）`);let n=ev(await t.json(),"本地 sync/release.json");if(!n)throw Error("sync/release.json 结构无效");return n}async function eg(e,t){let n=J();el(n);let a=n.branch||W(e);X(a);let r=`user/${e}/submissions/${t.taskId}.json`;return await ei(n,a),await ea(n,r,a,`${JSON.stringify(t,null,2)}
`,`task(${t.taskId}): 提交证据 ${e}`),r}async function e$(e,t){let n=J();if(!G(n))return null;let a=n.branch||W(e),r=await en(n,`user/${e}/submissions/${t}.json`,a);return r?function(e){try{let t=JSON.parse(e);if(!t||"object"!=typeof t||"string"!=typeof t.taskId||"string"!=typeof t.t)return null;let n=Array.isArray(t.files)?t.files.flatMap(e=>{if(!e||"object"!=typeof e||"string"!=typeof e.path||"string"!=typeof e.sha256)return[];let t="added"===e.change||"modified"===e.change?e.change:"unchanged";return[{path:e.path,sha256:e.sha256,change:t}]}):[],a=t.reward&&"object"==typeof t.reward?t.reward:null;return{taskId:t.taskId,uid:"string"==typeof t.uid?t.uid:"",t:t.t,files:n,note:"string"==typeof t.note?t.note:"",status:"approved"===t.status||"rejected"===t.status?t.status:"pending",reward:a?{battery:Math.max(0,ed(a.battery)),coin:Math.max(0,Math.floor(ed(a.coin)))}:void 0,reviewedAt:"string"==typeof t.reviewedAt?t.reviewedAt:void 0,reviewNote:"string"==typeof t.reviewNote?t.reviewNote:""}}catch{return null}}(r.text):null}let ey="phirecy.account.v1";function ew(){try{let e=localStorage.getItem(ey);if(!e)return{uid:"",approved:!0,disabled:!1,at:"",source:"本地"};let t=JSON.parse(e);return{uid:"string"==typeof t.uid?t.uid:"",approved:!1!==t.approved,disabled:!0===t.disabled,at:"string"==typeof t.at?t.at:"",source:"string"==typeof t.source?t.source:"缓存"}}catch{return{uid:"",approved:!0,disabled:!1,at:"",source:"本地"}}}function ex(){let e=ew();return e.disabled||!e.approved}async function ek(){let e=J(),t=$().uid;if(!G(e)||!t)return ew();let n=e.branch||W(t);try{let a=await en(e,`user/${t}/profile.json`,n);if(!a)return ew();let r=JSON.parse(a.text),i={uid:t,approved:!0===r.approved,disabled:!0===r.disabled,at:new Date().toISOString(),source:`${e.owner}/${e.repo}@${n}`};try{localStorage.setItem(ey,JSON.stringify(i))}catch{}return i}catch{return ew()}}let eE="phirecy.ui-prefs.v1",eS={indicator:!0,footer:!0};function eM(){try{let e=localStorage.getItem(eE);if(!e)return{...eS};let t=JSON.parse(e);return{indicator:!1!==t.indicator,footer:!1!==t.footer}}catch{return{...eS}}}function eL(e){let t={...eM(),...e};try{localStorage.setItem(eE,JSON.stringify(t))}catch{}return ej(t),t}function ej(e=eM()){document.body.classList.toggle("no-indicator",!e.indicator),document.body.classList.toggle("no-footer",!e.footer)}function eA(e){return Math.floor(Math.random()*e)}function eI(e){return e[eA(e.length)]}function eT(e){let t=e.slice();for(let e=t.length-1;e>0;e--){let n=eA(e+1);[t[e],t[n]]=[t[n],t[e]]}return t}function eN(e){return Array.from(new Set(e))}function eH(e){let t=[];return e.forEach(e=>{t.push(e.pinyin),e.wrong.forEach(e=>t.push(e))}),eN(t)}function eq(e,t,n,a=3){let r=eN(t.filter(t=>t&&t!==e)).slice(0,a),i=eT(n.filter(t=>t!==e&&!r.includes(t)));for(;r.length<a&&i.length;)r.push(i.pop());return r.slice(0,a)}function eB(e){let t=[];return e.forEach(e=>{t.push(e.correct),e.wrong.forEach(e=>t.push(e))}),eN(t)}function eC(e){return"string"==typeof e?e:""}function eD(e){return Array.isArray(e)?e.filter(e=>"string"==typeof e):[]}function eO(e){let t=[];return(Array.isArray(e)?e:[]).forEach(e=>{e&&"object"==typeof e&&"string"==typeof e.prompt&&"string"==typeof e.correct&&t.push({word:e.prompt,source:eD(e.tags)[0]||"",context:eC(e.context),correct:e.correct,wrong:eD(e.wrong)})}),t}function eP(e,t){let n=[];return(Array.isArray(e)?e:[]).forEach(e=>{e&&"object"==typeof e&&("string"!=typeof e.prompt||"string"!=typeof e.correct||eC(e.qtype)===t&&n.push({qtype:t,prompt:e.prompt,correct:e.correct,also:eD(e.also),wrong:eD(e.wrong),source:eC(e.source),explain:eC(e.explain)}))}),n}function eR(e){return String(e||"").replace(/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g,"(($1)/($2))").replace(/\\sqrt\s*\{([^{}]*)\}/g,"√($1)").replace(/\\times/g,"*").replace(/\\cdot/g,"*").replace(/\\div/g,"/").replace(/sqrt\s*\(/gi,"√(").replace(/cbrt\s*\(/gi,"∛(").replace(/root\s*\(\s*3\s*,/gi,"∛(").replace(/[{}]/g,e=>"{"===e?"(":")")}function eU(e){let t=eR(e).replace(/(\d+(?:\.\d+)?)[eE]([+-]?\d+)/g,"($1*10^($2))").replace(/[×∗]/g,"*").replace(/[÷]/g,"/").replace(/[−–—]/g,"-").replace(/[（]/g,"(").replace(/[）]/g,")").replace(/\s+/g,"");if(!t)return null;let n=0,a=()=>{let e=r();for(;;)if("+"===t[n])n++,e+=r();else{if("-"!==t[n])return e;n++,e-=r()}},r=()=>{let e=i();for(;;)if("*"===t[n])n++,e*=i();else if("/"===t[n])n++,e/=i();else{if(!("√"===t[n]||"∛"===t[n]||"("===t[n]||/[0-9.]/.test(t[n]||"")))return e;e*=i()}},i=()=>{if("-"===t[n])return n++,-i();if("+"===t[n])return n++,i();let e=s();return"^"===t[n]?(n++,Math.pow(e,i())):e},s=()=>{let e=l();for(;;)if("\xb2"===t[n])n++,e*=e;else{if("\xb3"!==t[n])return e;n++,e=e*e*e}},l=()=>{if("√"===t[n])return n++,Math.sqrt(l());if("∛"===t[n])return n++,Math.cbrt(l());if("("===t[n]){n++;let e=a();if(")"!==t[n])throw Error("括号不匹配");return n++,e}let e=/^\d+(\.\d+)?/.exec(t.slice(n))||/^\.\d+/.exec(t.slice(n));if(!e)throw Error("无法解析");return n+=e[0].length,parseFloat(e[0])};try{let e=a();if(n!==t.length||!Number.isFinite(e))return null;return e}catch{return null}}function ez(e,t){let n=eU(e);return null!=n&&Math.abs(n-t)<=Math.max(1e-6,1e-6*Math.abs(t))}function eF(e){return e.replace(/[\s，。、；：？！“”‘’（）《》〈〉·—…,.;:?!"'()\[\]{}<>]/g,"")}function eZ(e,t){return e+eA(t-e+1)}function eJ(e){return e<0?`(${e})`:String(e)}function eW(e){for(let t=Math.floor(Math.sqrt(e));t>=2;t--)if(e%(t*t)==0){let n=e/(t*t);return 1===n?String(t):`${t}√${n}`}return`√${e}`}function eV(e,t){t<0&&(e=-e,t=-t);let n=function e(t,n){return 0===n?Math.abs(t):e(n,t%n)}(e,t)||1;return(e/=n,1==(t/=n))?String(e):`${e}/${t}`}let eG={EZ:20,HD:100,IN:1e3,AT:100};function e_(e,t){for(let n=0;n<20;n++){let n=t(e);if(null==n.answerValue||Math.abs(n.answerValue)<=eG[e]+1e-9)return n}let n="AT"===e?"IN":"IN"===e?"HD":"EZ";return console.warn(`[Phirecy] ${e} 档数量级断言连续 20 次未通过，已降档为 ${n}`),t(n)}function eQ(e){let{m:t,e:n}=function(e){if(!e)return{m:0,e:0};let t=Math.abs(e),n=Math.floor(Math.log10(t)),a=Number((t/Math.pow(10,n)).toPrecision(6));return a>=10&&(a=Number((a/10).toPrecision(6)),n+=1),{m:(e<0?-1:1)*a,e:n}}(e);return`${t}\xd710^${n<0?`−${Math.abs(n)}`:n}`}function eK(e,t){return`${e}\xd710^${t<0?`−${Math.abs(t)}`:String(t)}`}function eX(e){let t="可用 8e3、8\xd710^3、8*10^3 或 8000；结果尾数 1≤|m|<10",n=[1.2,1.5,2,2.5,3,3.5,4,4.5,5,6],a=[2,2.5,3,4,5],r=()=>"AT"===e?eZ(-5,5):eZ(1,5),i=eG[e];for(let e=0;e<40;e++){let e=eA(3),s="",l=0;if(0===e){let e=eI(n),t=eI(a),i=r(),o=r();s=`${eK(e,i)} \xd7 ${eK(t,o)}`,l=e*t*Math.pow(10,i+o)}else if(1===e){let e=eI(n.filter(e=>e<=8)),t=eI(a.filter(t=>t*e<10)),i=Number((e*t).toPrecision(6)),o=r(),c=r();s=`(${eK(i,o)}) \xf7 (${eK(t,c)})`,l=i/t*Math.pow(10,o-c)}else{let e=eI(n),t=eI(n),a=r();s=`${eK(e,a)} + ${eK(t,a)}`,l=(e+t)*Math.pow(10,a)}if(Math.abs(l)<=i)return{kind:"input",prompt:s,hint:t,n:1,answerValue:l,answerText:eQ(l),reveal:`= ${eQ(l)}`}}let s="AT"===e?-1:0,l=6*Math.pow(10,s);return{kind:"input",prompt:`${eK(2,s)} \xd7 ${eK(3,s)}`,hint:t,n:1,answerValue:l,answerText:eQ(l),reveal:`= ${eQ(l)}`}}function eY(e){let t="填数值：整数、最简分数；也可用 √ 形式或等值小数";if("EZ"===e){let e=eA(6),n="",a=0;if(0===e){let e=eZ(-9,9),t=eZ(-9,9);n=`${eJ(e)} + ${eJ(t)}`,a=e+t}else if(1===e){let e=eZ(-9,9),t=eZ(-9,9);n=`${eJ(e)} − ${eJ(t)}`,a=e-t}else if(2===e){let e=eZ(-4,4),t=eZ(-4,4);n=`${eJ(e)} \xd7 ${eJ(t)}`,a=e*t}else if(3===e){let e=eZ(-4,4);n=`${eJ(e)}\xb2`,a=e*e}else if(4===e){let e=eZ(1,5);n=`√${e*e}`,a=e}else{let e=eZ(1,3);n=`∛${e*e*e}`,a=e}return{kind:"input",prompt:n,hint:t,n:1,answerValue:a,answerText:String(a),reveal:`= ${a}`}}if("HD"===e){let e=eA(4),n="",a=0,r="";if(0===e){let e=eZ(2,9),t=eZ(-30,30);n=`${eJ(t)} \xf7 ${e}`,a=t/e,r=eV(t,e)}else if(1===e){let e=eZ(2,99),t=Math.sqrt(e);n=`√${e}`,a=t,r=Number.isInteger(t)?String(t):eW(e)}else if(2===e){let e=eZ(-9,9),t=eZ(2,9);n=`${eJ(e)} \xd7 ${t}`,r=String(a=e*t)}else{let e=eZ(-9,9),t=eZ(2,9),i=eZ(-9,9);n=`${eJ(e)} + ${t} \xd7 ${eJ(i)}`,r=String(a=e+t*i)}return{kind:"input",prompt:n,hint:t,n:1,answerValue:a,answerText:r,reveal:`= ${r}`}}if("IN"===e){if(18>eA(100))return eX(e);let n=eA(5),a="",r=0,i="";if(0===n){let e=eZ(-6,6);a=`${eJ(e)}\xb3`,i=String(r=e**3)}else if(1===n){let e=eZ(2,9),t=eZ(-5,5);a=`${e}^0 + ${eJ(t)}`,i=String(r=1+t)}else if(2===n){let[e,t,n]=eI([["sin30\xb0",.5,"1/2"],["cos60\xb0",.5,"1/2"],["tan45\xb0",1,"1"],["sin45\xb0",Math.SQRT1_2,"√2/2"],["cos45\xb0",Math.SQRT1_2,"√2/2"]]),s=eZ(2,4);a=`${s} \xd7 ${e}`,r=s*t,i=n.includes("√")?`${s}√2/2`:"1"===n?String(s):eV(s,2)}else if(3===n){let e=eZ(2,15),t=eZ(2,15);a=`${e}\xb2 − ${t}\xb2`,i=String(r=e*e-t*t)}else{let e=eZ(4,12),t=eZ(4,12);a=`√${e*e*t*t}`,i=String(r=e*t)}return{kind:"input",prompt:a,hint:t,n:1,answerValue:r,answerText:i,reveal:`= ${i}`}}if(18>eA(100))return eX(e);let n="",a=0,r="";if(0===eA(2)){let e=eZ(2,5),i=eZ(1,3);return{kind:"input",prompt:n=`${e}^(−${i})`,hint:t,n:1,answerValue:a=1/Math.pow(e,i),answerText:r=eV(1,Math.pow(e,i)),reveal:`= ${r}`}}let i=eZ(2,40),s=eZ(2,40),l=i+s,o=i*s;return{kind:"input",prompt:n=`√(${l} + 2√${o})`,hint:t,n:1,answerValue:a=Math.sqrt(i)+Math.sqrt(s),answerText:r=`${eW(i)} + ${eW(s)}`,reveal:`= ${r}`}}function e0(e){return e.replace(/^\s*\d+\s*[.．、]\s*/,"").trim()}function e1(e){return e.replace(/（[^）]*）|\([^)]*\)/g,"").trim()}function e2(e,t){let n=eN(e.flatMap(e=>[e.correct,...e.wrong])),a=eT(e).slice(0,4);if(a.length<4)throw Error(`${t}题库不足 4 条`);let r=1===eA(2),i=eA(4),s=new Set,l=a.map((e,t)=>{let a=e.correct;(t===i?r:!r)&&(a=eq(e.correct,e.wrong,n,3).filter(e=>!s.has(e))[0]||e.wrong[0]||"释义有误"),t!==i&&s.add(a);let l=`《${e.source||"未注篇目"}》${e.context?`「${e.context}」`:""}`;return`${l}${e.word}：${a}`});return{kind:"single",prompt:`下列四项${t}解释中，选出${r?"有误":"正确"}的一项`,hint:`四项均注篇目与出处句；只有一项${r?"有误":"正确"}`,n:4,choices:l,answerIndex:i,reveal:`${a[i].word}：${a[i].correct}`}}function e7(e,t){let n=e0(e.prompt);if(n.includes("作者")){let a=e.tags[0]?`《${e.tags[0]}》`:n.replace(/的作者.*$/,""),r=t?e1(e.wrong[0]||"无名氏"):e1(e.correct);return`${a}的作者是${r}`}return`${n}：${t?e.wrong[0]||"说法有误":e.correct}`}function e3(e){let t="",n=0,a="";if("EZ"===e){let e=eA(4);if(0===e){let e=eZ(-8,8),a=eZ(-3,3),r=eZ(2,4);t=`${eJ(e)} + ${eJ(a)} \xd7 ${r}`,n=e+a*r}else if(1===e){let e=eZ(-3,3),a=eZ(-3,3),r=eZ(2,3);t=`(${eJ(e)} + ${eJ(a)}) \xd7 ${r}`,n=(e+a)*r}else if(2===e){let e=eZ(2,9),a=eZ(-5,5),r=eZ(-12,12);t=`${eJ(r)} − ${eJ(e*a)} \xf7 ${e}`,n=r-a}else{let e=eZ(2,9),a=eZ(-6,6),r=eZ(-10,10);t=`(${eJ(r)} + ${eJ(e*a-r)}) \xf7 ${e}`,n=a}a=String(n)}else if("HD"===e){let e=eA(4);if(0===e){let e=eZ(-9,9),a=eZ(-9,9),r=eZ(-19,19),i=eZ(2,9);t=`${eJ(e)} \xd7 ${eJ(a)} − ${eJ(r*i)} \xf7 ${i}`,n=e*a-r}else if(1===e){let e=eZ(-9,9),a=eZ(-9,9),r=eZ(2,4),i=eZ(-20,20);t=`(${eJ(e)} + ${eJ(a)}) \xd7 ${r} − ${eJ(i)}`,n=(e+a)*r-i}else if(2===e){let e=eZ(-9,9),a=eZ(-9,9),r=eZ(2,9),i=eZ(-9,9);t=`${eJ(e)} − ${eJ(a)} \xd7 ${r} + ${eJ(i)}`,n=e-a*r+i}else{let e=eZ(2,9),r=eZ(2,9),i=eZ(2,9);t=`${eJ(e)} \xd7 ${eJ(r)} \xf7 ${i}`,n=e*r/i,a=eV(e*r,i)}a||(a=String(n))}else if("IN"===e){let e=eA(5);if(0===e){let e=eZ(-12,12),a=eZ(-9,9),r=eZ(2,9);t=`${eJ(e)}\xb2 − ${eJ(a)} \xd7 ${r}`,n=e*e-a*r}else if(1===e){let e=eZ(2,9),a=eZ(-4,4);t=`√${e*e} + ${eJ(a)}\xb3`,n=e+a**3}else if(2===e){let e=eZ(4,15),r=eZ(2,7);t=`(${e})\xb2 \xf7 ${r}`,n=e*e/r,a=eV(e*e,r)}else if(3===e){let e=eZ(2,9),a=eZ(-5,5),r=eZ(2,6);t=`${e}^0 + ${eJ(a)} \xd7 ${r}`,n=1+a*r}else{let e=eZ(5,15),a=eZ(2,12);t=`${e}\xb2 − ${a}\xb2`,n=e*e-a*a}a||(a=String(n))}else{let e=eA(3);if(0===e){let e=eZ(2,25),r=eZ(2,25),i=eZ(-9,9);t=`√(${e+r} + 2√${e*r}) + ${eJ(i)}`,n=Math.sqrt(e)+Math.sqrt(r)+i,a=`${eW(e)} + ${eW(r)}${i<0?` − ${Math.abs(i)}`:i>0?` + ${i}`:""}`}else if(1===e){let e=eZ(2,5),r=eZ(1,3),i=eZ(2,6);t=`${e}^(−${r}) \xd7 ${i}`,n=i/Math.pow(e,r),a=eV(i,Math.pow(e,r))}else{let e=eZ(5,12),r=eZ(1,4),i=eZ(-9,9);t=`(${e}\xb2 − ${r}\xb2) \xf7 ${e-r} + ${eJ(i)}`,a=String(n=e+r+i)}a||(a=String(n))}return{kind:"input",prompt:t,hint:"填数值：整数、最简分数；也可用 √ 形式或等值小数",n:1,answerValue:n,answerText:a,reveal:`= ${a}`}}function e4(e,t){let n=1===e?"":-1===e?"−":String(e),a=`${n}x`;return t>0?a+=` + ${t}`:t<0&&(a+=` − ${Math.abs(t)}`),a}function e6(e,t,n){let a="",r=(e,t)=>{if(!e)return;let n=Math.abs(e),r=`${t&&1===n?"":n}${t}`;a?a+=(e<0?" − ":" + ")+r:a=(e<0?"−":"")+r};return r(e,"x\xb2"),r(t,"x"),n&&r(n,""),a||"0"}function e5(e,t){let n=Array(e.length+t.length-1).fill(0);return e.forEach((e,a)=>t.forEach((t,r)=>{n[a+r]+=e*t})),n}function e9(e){let t=["","","\xb2","\xb3","⁴"],n="";for(let a=e.length-1;a>=0;a--){let r=e[a];if(!r)continue;let i=Math.abs(r),s=0===a?String(i):1===a?`${1===i?"":i}x`:`${1===i?"":i}x${t[a]||`^${a}`}`;n?n+=(r<0?" − ":" + ")+s:n=(r<0?"−":"")+s}return n||"0"}let e8=[2,3,5,6,7,10,11,13,14,15,17,19,21,22,23,26,29,30];function te(e,t,n){var a,r,i,s,l,o,c,d;if("py1"===e){let e,n,r,i;return e=eH(a=t.py),r=eq((n=eI(a)).pinyin,n.wrong,e,3),i=eT([n.pinyin,...r]),{kind:"single",prompt:`「${n.word}」中「${n.char}」的读音是？`,hint:n.context?`语境：${n.context}`:"四选一",n:1,choices:i,answerIndex:i.indexOf(n.pinyin),reveal:`${n.char} → ${n.pinyin}`}}if("py2"===e){let e,n,a,i;return e=eH(r=t.py),n=eT(r).slice(0,4),a=eA(4),{kind:"single",prompt:"下列四项读音中，选出读音正确的一项",hint:"四项分别来自不同字，只有一项的拼音正确",n:4,choices:i=n.map((t,n)=>{let r=n===a?t.pinyin:eq(t.pinyin,t.wrong,e,1)[0]||t.pinyin;return`${t.char} \xb7 ${r}`}),answerIndex:a,reveal:`正确项：${i[a]}`}}if("py3"===e)return function(e){let t=eH(e),n=eT(e).slice(0,16);if(n.length<16)throw Error("拼音条目不足 16 条，无法生成四组题");let a=[],r=[];for(let e=0;e<4;e++){let i=[],s=0===e?-1:eA(4);for(let a=0;a<4;a++){let r=n[4*e+a],l=s===a?eq(r.pinyin,r.wrong,t,1)[0]||r.wrong[0]:null;i.push(`${r.char} \xb7 ${l||r.pinyin}`)}a.push(i),r.push(0===e)}return{kind:"groups",prompt:"下列四组读音中，选出全部正确的一组",hint:"只有一组的四个读音都正确",n:16,groups:a,answerIndex:0,reveal:"每一组逐项核对；只有一组没有错音"}}(t.py);if("py4"===e)return function(e){let t=eH(e),n=eT(e).slice(0,16);if(n.length<16)throw Error("拼音条目不足 16 条，无法生成十六项多选");let a=5+eA(2),r=new Set(eT([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,a)),i=[],s=[];return n.forEach((e,n)=>{if(r.has(n)){let a=eq(e.pinyin,e.wrong,t,1)[0]||e.wrong[0];i.push(`${e.char} \xb7 ${a}`),s.push(n)}else i.push(`${e.char} \xb7 ${e.pinyin}`)}),{kind:"multi",prompt:"下列 16 项读音中，选出所有读音有误的项",hint:"全部选对才计分；多选或漏选均判错",n:16,items:i,answerSet:s,reveal:`共 ${s.length} 项有误`}}(t.py);if("py5"===e)return function(e){let t=eH(e),n=eT(e).slice(0,16);if(n.length<16)throw Error("拼音条目不足 16 条，无法生成十六项改正");let a=new Set(eT([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,4)),r=[],i=[],s=[];n.forEach((e,n)=>{if(a.has(n)){let n=eq(e.pinyin,e.wrong,t,1)[0]||e.wrong[0];r.push(`${e.char} \xb7 ${n}`),i.push(e.pinyin),s.push(e.pinyin)}else r.push(`${e.char} \xb7 ${e.pinyin}`),i.push(null)});let l=eT(t.filter(e=>!s.includes(e))).slice(0,2);return{kind:"replace",prompt:"下列 16 项读音中，把有误的项改成正确读音",hint:"先点有误的读音，再在下方选替换项；正确的项不用改",n:16,items:r,itemKeys:i,options:eT(eN([...s,...l])),reveal:"共 4 项需要改正"}}(t.py);if("cy1"===e){let e,n,a,r;return e=eB(i=t.idiom),a=eq((n=eI(i)).correct,n.wrong,e,3),r=eT([n.correct,...a]),{kind:"single",prompt:`「${n.word}」的意思是？`,hint:n.context?`提示：${n.context}`:"四选一",n:1,choices:r,answerIndex:r.indexOf(n.correct),reveal:`${n.word}：${n.correct}`}}if("cy2"===e){let e,n,a,r;return e=eI(s=t.idiom),n=s.filter(t=>t.word!==e.word&&t.correct===e.correct),a=[],eT(s).forEach(t=>{a.length>=3||t.word===e.word||t.correct===e.correct||n.some(e=>e.word===t.word)||a.push(t)}),r=eT([e.word,...a.map(e=>e.word)]),{kind:"single",prompt:`与释义「${e.correct}」对应的成语是？`,hint:"反向选择；同义成语已去重",n:1,choices:r,answerIndex:r.indexOf(e.word),reveal:`${e.correct} → ${e.word}`}}if("cy3"===e){let e,n,a,r;return e=eB(l=t.idiom),n=eT(l).slice(0,4),a=eA(4),{kind:"single",prompt:"下列四项中，选出释义有误的一项",hint:"只有一项的释义是错的",n:4,choices:r=n.map((t,n)=>{if(n===a){let n=eq(t.correct,t.wrong,e,1)[0]||t.wrong[0]||"释义有误";return`${t.word}：${n}`}return`${t.word}：${t.correct}`}),answerIndex:a,reveal:`错误项：${r[a]}`}}if("cy4"===e){let e,n,a,r,i,s,l,c;return e=eB(o=t.idiom),n=eT(o).slice(0,4),i=eq((r=n[a=eA(4)]).correct,r.wrong,e,1)[0]||r.wrong[0]||"释义有误",s=n.map((e,t)=>`${e.word}：${t===a?i:e.correct}`),l=n.map((e,t)=>t===a?r.correct:null),c=eT(e.filter(e=>e!==r.correct&&e!==i)).slice(0,2),{kind:"replace",prompt:"下列四项中，把释义有误的一项改正",hint:"先点有误的一项，再在下方选正确释义",n:4,items:s,itemKeys:l,options:eT(eN([r.correct,...c])),reveal:`${r.word} 的正确释义：${r.correct}`}}if("gw1"===e)return function(e){let t=e.filter(e=>eF(e.text).length>0);if(!t.length)throw Error("古诗文数据不足");let n=eI(t),a=eF(n.text);return{kind:"write",prompt:`《${n.title}》\xb7 ${n.author} \xb7 上句：${n.prev}`,hint:"逐字默写下一句；每字一格，标点不计",n:a.length,writeLines:[a],perChar:!0,reveal:`${n.prev}${n.text}`}}(t.poems);if("gw2"===e)return e2(t.words,"实词");if("gw3"===e)return e2(t.funcs,"虚词");if("gw4"===e){let e,n;return e=eI(t.lits),n=1===eA(2),{kind:"single",prompt:`判断正误：${e7(e,n)}`,hint:e.context||"文学常识判断",n:1,choices:["正确","错误"],answerIndex:+!!n,reveal:e7(e,!1)}}if("gw5"===e)return function(e){let t=eI(e),n=e0(t.prompt).includes("作者"),a=e=>n?e1(e):e,r=a(t.correct),i=eN(e.map(e=>a(e.correct)).concat(t.wrong.map(a))).filter(e=>e&&e!==r),s=eT([r,...eT(i).slice(0,3)]);if(s.length<4)throw Error("文学常识题库不足");return{kind:"single",prompt:`${e0(t.prompt)}？`,hint:t.context||"四选一",n:4,choices:s,answerIndex:s.indexOf(r),reveal:`${e0(t.prompt)}：${t.correct}`}}(t.lits);if("h1"===e){let e,n,a;return e=eN((c=t.chem).flatMap(e=>[e.correct,...e.wrong])),a=eT([(n=eI(c)).correct,...eq(n.correct,n.wrong,e,3)]),{kind:"single",prompt:n.prompt,hint:n.context||"四选一",n:1,choices:a,answerIndex:a.indexOf(n.correct),reveal:`${n.prompt}：${n.correct}`}}if("h2"===e)return function(e){let t=eN(e.flatMap(e=>[e.correct,...e.wrong])),n=eT(e).slice(0,4);if(n.length<4)throw Error("化学题库不足 4 条");let a=eA(4),r=eq(n[a].correct,n[a].wrong,t,1)[0]||n[a].wrong[0]||"表述有误";return{kind:"single",prompt:"下列四项化学表述中，选出有误的一项",hint:"只有一项表述错误",n:4,choices:n.map((e,t)=>`${e.prompt}：${t===a?r:e.correct}`),answerIndex:a,reveal:`错误项应为：${n[a].correct}`}}(t.chem);if("h3"===e)return function(e,t="HD"){let n="EZ"===t?e.filter(e=>e.z<=20):e,a=n.length>=4?n:e;if(a.length<4)throw Error("元素题库不足 4 条");let r=eI(a),i=e=>`${e.symbol} \xb7 ${e.name}`,s=eA(4),l="",o="",c=[];if(0===s)l=`元素符号「${r.symbol}」对应的元素名称是？`,o=r.name,c=a.map(e=>e.name);else if(1===s)l=`元素「${r.name}」的符号是？`,o=r.symbol,c=a.map(e=>e.symbol);else if(2===s)l=`原子序数 Z = ${r.z} 的元素是？`,o=i(r),c=a.map(i);else{let e=r.config&&r.config.length?r.config:null;e?(l=`电子层排布为 ${e.join(", ")}（由内到外）的元素是？`,o=i(r),c=a.filter(e=>e.config&&e.config.length).map(i)):(l=`元素「${r.name}」的符号是？`,o=r.symbol,c=a.map(e=>e.symbol))}let d=eT(eN(c.filter(e=>e&&e!==o))).slice(0,3),u=eT([o,...d]);return{kind:"single",prompt:l,hint:r.category?`类别：${r.category}`:"四选一",n:1,choices:u,answerIndex:u.indexOf(o),reveal:`${i(r)} \xb7 Z=${r.z}${null!=r.period?` \xb7 第 ${r.period} 周期`:""}${r.groupName?` ${r.groupName}`:""}${r.config?.length?` \xb7 电子层 ${r.config.join(", ")}`:""}`}}(t.elements,n);if("tz1"===e){let e,n,a;return e=eN((d=t.tzSingle).flatMap(e=>[e.correct,...e.wrong])),a=eT([(n=eI(d)).correct,...eq(n.correct,n.wrong,e,3)]),{kind:"single",prompt:n.prompt,hint:n.source?`依据：${n.source}`:"四选一",n:1,choices:a,answerIndex:a.indexOf(n.correct),reveal:n.explain||n.correct}}if("tz2"===e){let e,n,a,r;return a=eT([...n=eN([(e=eI(t.tzMulti)).correct,...e.also]),...e.wrong]),r=[],a.forEach((e,t)=>{n.includes(e)&&r.push(t)}),{kind:"multi",prompt:e.prompt,hint:"全部选对才计分；多选或漏选均判错",n:1,items:a,answerSet:r,reveal:e.explain||`正确项共 ${n.length} 项`}}if("tz3"===e){let e,n,a,r,i;return a=Math.max(6,Math.min(20,Math.ceil((n=eF((e=eI(t.passages)).text)).length/3))),r=n.slice(0,a),i=n.slice(a),{kind:"write",prompt:`默写补全 \xb7 ${e.ref}`,hint:`已给出开头：${r}`,n:i.length,writeLines:[i],perChar:!1,reveal:e.text}}if("m1"===e)return e_(n,eY);if("m2"===e)return e_(n,e3);if("m3"===e)return function(e){let t="",n=[],a="";if("EZ"===e){let e=eZ(2,9),a=eZ(-9,9),r=eZ(-20,20);t=`${e4(e,r)} = ${e*a+r}`,n=[a]}else if("HD"===e){let e=eZ(-9,9),a=eZ(-9,9);t=`${e6(1,-(e+a),e*a)} = 0`,n=[e,a]}else if("IN"===e){let e=eZ(2,4),a=eZ(-6,6),r=eZ(-6,6);t=`${e6(e,-e*(a+r),e*a*r)} = 0`,n=[a,r]}else{let e=eZ(-6,6),a=eI([-7,-5,-3,-1,1,3,5,7]);t=`${e6(2,-(a+2*e),e*a)} = 0`,n=[e,a/2]}return a=1===n.length?`x = ${n[0]}`:n.map(e=>`x = ${eV(2*e,2)}`).join("，"),{kind:"input",prompt:`解方程：${t}`,hint:"填根：形如 x=2；多个根用逗号分隔，分数可写 1/2",n:1,answerRoots:n,answerText:a,reveal:`= ${a}`}}(n);if("m4"===e)return function(e){let t="",n=[],a="";if("EZ"===e){let e=eI([-9,-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8,9]),r=eI([-9,-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8,9]);t=`展开：(${e4(1,e)})(${e4(1,r)})`,a=e9(n=e5([e,1],[r,1]))}else if("HD"===e){let e=eZ(-9,9),r=eZ(-9,9);t=`因式分解：${e6(1,-(e+r),e*r)}`,n=[e*r,-(e+r),1],a=`(${e4(1,-e)})(${e4(1,-r)})`}else if("IN"===e){let e=eZ(2,4),r=eZ(-9,9),i=eZ(2,4),s=eZ(-9,9);t=`展开：(${e4(e,r)})(${e4(i,s)})`,a=e9(n=e5([r,e],[s,i]))}else{let e=eZ(2,3),r=eZ(-6,6),i=eZ(-6,6);n=e5([e],e5([-r,1],[-i,1])),t=`因式分解：${e6(n[2],n[1],n[0])}`,a=`(${e4(e,-e*r)})(${e4(1,-i)})`}return{kind:"input",prompt:t,hint:"填展开式或分解式；乘法用 *，乘方用 ^，如 (x+2)(x+3) 或 x^2+5x+6",n:1,answerPoly:n,answerText:a,reveal:`= ${a}`}}(n);throw Error(`未接入的测试方式：${e}`)}let tt=new URL("./",document.baseURI),tn=new Map,ta=new Set(["py1","py2","py3","py4","py5","cy1","cy2","cy3","cy4","gw1","gw2","gw3","gw4","gw5","h1","h2","h3","tz1","tz2","m1","m2","m3","m4"]),tr="random",ti=["EZ","HD","IN","AT"],ts=document.getElementById("view"),tl=e=>String(null==e?"":e).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function to(e){return e instanceof Error?e.message:String(e)}function tc(e){let t=0;for(let n of e)"("===n||"（"===n?t++:(")"===n||"）"===n)&&(t=Math.max(0,t-1));return e+")".repeat(t)}async function td(e){let t=e instanceof URL?e:new URL(e,tt),n=t.href;if(tn.has(n))return tn.get(n);let a=await fetch(t,{cache:"no-cache"});if(!a.ok)throw Error(`${t.pathname} 读取失败（HTTP ${a.status}）`);let r=await a.json();return tn.set(n,r),r}let tu=null,tp=null,tf=null;async function tm(){return tu||(tu=await td("bank/stdtime.json")),tp||(tp=await td("bank/level.json")),tf||(tf=await td("bank/manifest.json")),tu}function th(){document.querySelectorAll(".topnav [data-nav]").forEach(e=>{e.classList.toggle("on","exam"===e.dataset.nav)})}let tv=["语文","数学","化学","团章","随机测试"];function tb(e){return e.startsWith("py")?"pinyin":e.startsWith("cy")?"idiom":"gw1"===e||"gw2"===e||"gw3"===e||"gw4"===e||"gw5"===e?"gushiwen":e.startsWith("m")?"trig":"h3"===e?"elements":e.startsWith("h")?"knowledge":"tz3"===e?"overview":e.startsWith("tz")?"data":""}function tg(e,t,n){return"数学"===e&&"trig"===t?"数学运算":n}async function t$(){let e;th(),document.title="Phirecy \xb7 考测";try{e=await tm()}catch(e){ts.innerHTML=`<section class="page"><div class="warn">数值表读取失败：${tl(to(e))}</div></section>`;return}let t=Object.entries(e.methods),n=0,a=[],r=[];tv.filter(e=>"随机测试"!==e).forEach(e=>{let n=tf?.subjects.find(t=>t.id===e||t.name===e);(n?.knowledge||[]).forEach(n=>{t.filter(([t,a])=>a.subject===e&&tb(t)===n.id).length>0&&r.push({sub:e,kpId:n.id,label:tg(e,n.id,n.name),href:`#/exam/${encodeURIComponent(e)}/${encodeURIComponent(n.id)}`})})});let i=e=>{let s=tv[n],l=tv[(n-1+tv.length)%tv.length],o=tv[(n+1)%tv.length],c=tf?.subjects.find(e=>e.id===s||e.name===s),d=ex(),u=c?.en||"",p="";"随机测试"===s?(u="RANDOM",p=`<button class="kp" data-go="#/exam/random" ${d?"disabled":""}>
        <span>随机测试</span><b>ALL</b><em>全部学科 \xb7 计入 rks 与奖励</em></button>`):p=(c?.knowledge||[]).map(e=>({kp:e,n:t.filter(([t,n])=>n.subject===s&&tb(t)===e.id).length})).filter(e=>e.n>0).map(({kp:e,n:t})=>{let n=tg(s,e.id,e.name),a=`<span>${tl(n)}</span><b>${tl(e.en||e.id.toUpperCase())}</b><em>${t} 个方式</em>`;return`<button class="kp" data-go="#/exam/${encodeURIComponent(s)}/${encodeURIComponent(e.id)}" ${d?"disabled":""}>${a}</button>`}).join("")||'<div class="empty">该学科暂无考测方式</div>',ts.innerHTML=`<section class="page">
      ${ex()?'<div class="warn">账户未通过审批或已被禁用：当前只允许练习，考测入口已置灰。</div>':""}
      <div class="pick">
        <div class="rail">
          <button class="back" data-go="#/" aria-label="返回主页">‹</button>
          <button class="dice" id="examDice" aria-label="本页随机">🎲</button>
        </div>
        <button class="side-label" data-side="${tl(l)}">${tl(l)}</button>
        <div class="pick-main">
          <div class="subject">
            <div class="subject-cn">${tl(s)}</div>
            <div class="subject-en">${tl(u)}</div>
          </div>
          <div class="vline"></div>
          <div class="kp-grid">${p}</div>
        </div>
        <button class="side-label" data-side="${tl(o)}">${tl(o)}</button>
      </div>
      <div class="foot-hint">
        <span id="examDiceHint">骰子：在本页随机一个知识点</span>
        <span>\xb7</span><span>正常随机不会进入下一级页面，也不会自动开始测试</span>
        <span>\xb7</span><span>10 秒内连点 10 次 → 随机测试</span>
      </div>
    </section>`;let f=ts.querySelector(".pick-main");f&&e&&(f.classList.remove("dir-left","dir-right"),f.offsetWidth,f.classList.add(`dir-${e}`)),ts.querySelectorAll("[data-side]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.side||"",a=tv.indexOf(t);if(a<0||a===n)return;let r=a===(n+1)%tv.length?"right":"left";n=a,i(r)}));let m=document.getElementById("examDice");m?.addEventListener("click",()=>{let e=performance.now();for(;a.length&&e-a[0]>1e4;)a.shift();if(a.push(e),a.length>=10){a.length=0,location.hash="#/exam/random";return}if(!r.length)return;let t=r[Math.floor(Math.random()*r.length)],s=tv.indexOf(t.sub);if(s<0)return;if(s!==n){let e=s>n?"right":"left";n=s,i(e)}let l=ts.querySelector(`.kp[data-go="${t.href}"]`);if(!l)return;ts.querySelectorAll(".kp").forEach(e=>e.classList.remove("picked")),l.classList.add("picked");let o=document.getElementById("examDiceHint");o&&(o.textContent=`已随机：${t.sub} \xb7 ${t.label}（再点换一个；10 秒内连点 10 次 → 随机测试）`)})};i(null)}let ty={h3:{EZ:"前 20 号元素",HD:"全元素"}};function tw(e){return!!tp?.dual?.[e]}function tx(e){let t=tp?.dual?.[e];return t?Object.keys(t):[]}function tk(e,t){return tp?.dual?.[e]?.[t]}function tE(e){let t=tp?.fixed[e];return null==t||t<=5?"EZ":t<=10?"HD":t<=15?"IN":"AT"}async function tS(e,t){th(),document.title="Phirecy \xb7 考测 \xb7 语文 \xb7 古诗文";let n=[];try{n=await tB()}catch{n=[]}let a={gw1:"默写",gw2:"实词",gw3:"虚词",gw4:"常识判断",gw5:"常识四选一"},r=t.filter(([e])=>ta.has(e)),i=n[0]?.id||"",s=r[0]?.[0]||"gw1",l=()=>{let t=n.find(e=>e.id===i),o=[];n.forEach(e=>{let t=e.folder||"",n=o.find(e=>e.name===t);n||(n={name:t,list:[]},o.push(n)),n.list.push(e)});let c=T(s,null);ts.innerHTML=`<section class="page">
      <div class="sel">
        <div class="sel-list">
          <div class="sel-head">
            <button class="back" data-go="#/exam" aria-label="返回学科">‹</button>
            <b>语文 \xb7 古诗文</b>
            <span class="spacer"></span>
            <button class="dice" id="poemDice" aria-label="随机篇目">🎲</button>
          </div>
          ${n.length?o.map(e=>`
            ${e.name?`<div class="tagline">${tl(e.name)}</div>`:""}
            ${e.list.map(e=>`
              <button class="mrow ${e.id===i?"on":""}" data-poem="${tl(e.id)}">
                <span>${tl(e.title)}<small class="bestline">${tl(e.author||"佚名")}</small></span>
                <i class="badge t-white">篇</i>
              </button>`).join("")}`).join(""):'<div class="empty">暂无古诗文篇目。</div>'}
        </div>
        <div class="sel-detail">
          <h3>${tl(t?.title||"古诗文")}</h3>
          <p>${tl(t?.author||"选择篇目后开始")}</p>
          <div class="math-only">
            <div class="tagline">模式（以难度级展示）</div>
            <div class="levelstrip modes">${r.map(([t])=>`
              <button class="lv ${tE(t).toLowerCase()} ${s===t?"on":""}" data-gwmode="${t}">${tl(a[t]||e.methods[t].name)}<small>定数 ${tp?.fixed[t]??"—"}</small></button>`).join("")}</div>
          </div>
          <p class="bestline">${c?`最佳成绩：${tl(c.grade)} \xb7 ${Math.floor(c.score).toLocaleString("zh-CN")}（${c.count??"—"} 题）`:"最佳成绩：暂无记录"}</p>
          <div class="actions" style="justify-content:center;margin-top:16px">
            <button class="btn" data-start ${t?"":"disabled"}>开始</button>
            <a class="btn ghost" href="#/exam">返回学科</a>
          </div>
        </div>
      </div>
      <div class="foot-hint"><span>先选篇目，再选模式（默写 / 实词 / 虚词 / 常识）</span><span>\xb7</span><span>默写一轮只考所选篇目</span></div>
    </section>`,ts.querySelectorAll("[data-poem]").forEach(e=>e.addEventListener("click",()=>{i=e.dataset.poem||i,l()})),ts.querySelectorAll("[data-gwmode]").forEach(e=>e.addEventListener("click",()=>{s=e.dataset.gwmode||s,l()})),document.getElementById("poemDice")?.addEventListener("click",()=>{n.length&&(i=n[Math.floor(Math.random()*n.length)].id,l())}),ts.querySelector("[data-start]")?.addEventListener("click",()=>{i&&(location.hash=`#/exam/play/${s}/na/1/${encodeURIComponent(i)}`)})};l()}async function tM(e,t=""){let n;th();try{n=await tm()}catch(e){ts.innerHTML=`<section class="page"><div class="warn">数值表读取失败：${tl(to(e))}</div></section>`;return}let a=Object.entries(n.methods).filter(([,t])=>t.subject===e);if(!a.length){location.hash="#/exam";return}let r=(t?a.filter(([e])=>tb(e)===t):a).filter(([e])=>"tz3"!==e),i=tf?.subjects.find(t=>t.id===e)?.knowledge.find(e=>e.id===t)?.name||"",s=t?tg(e,t,i):"";if(document.title=`Phirecy \xb7 考测 \xb7 ${e}${s?" \xb7 "+s:""}`,!r.length){ts.innerHTML=`<section class="page"><div class="empty">「${tl(s||t)}」暂无考测方式。</div>
      <div style="margin-top:12px"><button class="back" data-go="#/exam">‹</button></div></section>`;return}if("gushiwen"===t)return void await tS(n,r);let l=r.find(([e])=>ta.has(e)),o={mode:l?l[0]:r[0][0],level:"EZ",count:0},c=e=>n.methods[e];o.count=c(o.mode).N0;let d=[];if(r.some(([e])=>"gw1"===e))try{d=await tB()}catch{d=[]}let u=d[0]?.id||"",p=[],f=()=>{var t;let n,a,i,l,m,h,v,b,g,$,y=c(o.mode),w=e=>"数学"===c(e).subject||tw(e)?o.level:tE(e);tw(o.mode)&&!tx(o.mode).includes(o.level)&&(o.level=tx(o.mode)[0]||"EZ");let x="gw1"===o.mode?{poems:d,poemId:u}:void 0;ts.innerHTML=`<section class="page">
      <div class="sel">
        <div class="sel-list">
          <div class="sel-head">
            <button class="back" data-go="#/exam" aria-label="返回学科">‹</button>
            <b>${tl(e)}${s?` \xb7 ${tl(s)}`:""}</b>
            <span class="spacer"></span>
            <button class="dice" id="subDice" aria-label="本页随机">🎲</button>
          </div>
          ${r.map(([e,t])=>{let n="数学"===t.subject||tw(e)?o.level:null,a=T(e,n),r=a?`<small class="bestline">最佳 ${tl(a.grade)} \xb7 ${Math.floor(a.score).toLocaleString("zh-CN")}</small>`:"";return`<button class="mrow ${o.mode===e?"on":""}" data-mode="${e}" ${ta.has(e)?"":"disabled"}>
              <span>${tl(t.name)}${r}</span>
              ${ta.has(e)?`<i class="badge t-${w(e).toLowerCase()}">${w(e)}</i>`:'<span class="grade-none">M3</span>'}
            </button>`}).join("")}
        </div>
        ${t=o.mode,n="数学"===y.subject,a=tw(t),i="gw1"===t,m=(l=y.t0)*(null==y.n?1:y.n)*o.count,h=a&&!tx(t).includes(o.level)?tx(t)[0]:o.level,v=n?`<div class="math-only">
        <div class="tagline">难度（数学）：四档任选，每档一个固定定数 <button class="lv-help" data-help="math" aria-label="难度说明">?</button></div>
        <div class="levelstrip">${ti.map(e=>{let n=tp?.math[t]?.[e];return`<button class="lv ${e.toLowerCase()} ${o.level===e?"on":""}" data-level="${e}">${e}<small>${null==n?"—":n}</small></button>`}).join("")}</div>
      </div>`:a?`<div class="math-only">
        <div class="tagline">难度（元素）：两档任选 <button class="lv-help" data-help="element" aria-label="难度说明">?</button></div>
        <div class="levelstrip dual">${tx(t).map(e=>`
          <button class="lv ${e.toLowerCase()} ${h===e?"on":""}" data-level="${e}">${tl(ty[t]?.[e]||e)}<small>${e} \xb7 ${tk(t,e)??"—"}</small></button>`).join("")}</div>
      </div>`:`<div class="math-only">
        <div class="tagline">难度：固定一项，不可切换</div>
        <div class="levelstrip one"><div class="lv ${tE(t).toLowerCase()} on">${tE(t)}<small>${tp?.fixed[t]??"—"}</small></div></div>
      </div>`,b=i&&x?`<div class="math-only">
        <div class="tagline">篇目（一轮只考所选篇目，不跨篇抽句）</div>
        <select class="input" id="poemSel">${x.poems.map(e=>`
          <option value="${tl(e.id)}" ${e.id===x.poemId?"selected":""}>${tl(e.folder?`${e.folder} \xb7 ${e.title}`:e.title)}</option>`).join("")}</select>
      </div>`:"",g=i?'<div class="numline">逐字格：每字一格 \xb7 3 选 1 \xb7 标点跳过</div>':`<div class="numline">题目数：<span class="stepper"><button data-step="-1">−</button><b>${o.count}</b><button data-step="1">+</button></span><span style="color: var(--muted)">（共 ${Math.round(m)} 秒）</span></div>`,`<div class="sel-detail">
    <h3>${tl(y.name)}</h3>
    <p>目标 ≤ ${l} 秒 / 项 \xb7 ${function(e,t){if(tw(e)){var n,a;return`定数 ${tk(e,t)??"—"}（${n=e,a=t,ty[n]?.[a]||a}）`}let r=tp?.fixed[e];if(null!=r)return`定数 ${r}`;let i=tp?.math[e]?.[t];return`定数 ${null==i?"—":i}（${t} 档固定）`}(t,o.level)}</p>
    <p>${tl({py1:"一词四拼音选一，干扰项含近音",py2:"四项读音里只有一项正确",py3:"16 个读音分四组，选出全对的一组",py4:"16 项中选出全部有误的读音，全对才计分",py5:"点有误读音后选替换项，全部改正才计分",cy1:"成语选释义",cy2:"释义选成语，同义成语已去重",cy3:"四项中选出释义有误的一项",cy4:"指出并改正释义有误的一项",gw1:"给上句默写下句，每字一格、标点不计",gw2:"四项实词解释中选出正确或有误的一项",gw3:"四项虚词解释中选出正确或有误的一项",gw4:"文学常识正误判断",gw5:"文学常识四选一",h1:"化学要点四选一，选出正确表述",h2:"四项化学表述中选出有误的一项",h3:"由符号 / 名称 / 原子序数 / 电子排布推断元素",tz1:"团章条文四选一",tz2:"团章多选，全部选对才计分",tz3:"给开头补全团章条文，标点不计",m1:"单次运算，输入数值或最简分数",m2:"多次运算，输入数值或最简分数",m3:"解方程，输入根（多根用逗号分隔）",m4:"整式乘法或因式分解，输入多项式"}[t]||"")}</p>
    <p class="bestline">${($=T(t,n||a?h:null))?`最佳成绩：${tl($.grade)} \xb7 ${Math.floor($.score).toLocaleString("zh-CN")}（${$.count??"—"} 题）`:"最佳成绩：暂无记录"}</p>
    ${g}
    ${v}
    ${b}
    <div class="actions" style="justify-content:center;margin-top:16px">
      <button class="btn" data-start ${ta.has(o.mode)?"":"disabled"}>开始</button>
      <a class="btn ghost" href="#/exam">返回学科</a>
    </div>
  </div>`}
      </div>
      <div class="foot-hint"><span id="subDiceHint">骰子：在本页随机高亮一个方式</span><span>\xb7</span><span>10 秒内连点 10 次 → 随机测试</span><span>\xb7</span><span>gw1 一轮只考所选篇目</span></div>
    </section>`,ts.querySelectorAll("[data-mode]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.mode;t&&ta.has(t)&&(o.mode=t,o.count=c(t).N0,tw(t)&&(o.level=tx(t)[0]||"EZ"),f())})),ts.querySelectorAll("[data-level]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.level;t&&(o.level=t,f())})),ts.querySelectorAll("[data-help]").forEach(e=>e.addEventListener("click",()=>(function(e){if(document.querySelector(".modal-mask"))return;let t="element"===e?`<p><b>前 20 号元素（EZ \xb7 定数 4）</b>：题池仅 H–Ca（Z ≤ 20），适合入门。</p>
       <p><b>全元素（HD \xb7 定数 8）</b>：题池为整张元素表，干扰项也来自全表。</p>
       <p>定数用于 rks 换算与难度标注，数值越大表示该档越难。</p>`:`<p><b>定数</b>用于 rks 换算与难度标注，数值越大越难；四档区间：EZ 1–5、HD 6–10、IN 11–15、AT 16–20。</p>
       <p><b>时间档</b>：每题在 <b>1/3</b> 目标时间内完成记 Perfect，<b>2/3</b> 内记 Good，<b>4/3</b> 内记 Middle，超时记 Bad，答错记 Wrong。</p>
       <p>评级按总分：φ ≥ 1,000,000（全 Perfect）、V ≥ 950,000、S ≥ 900,000，依次向下。</p>`,n=document.createElement("div");n.className="modal-mask",n.innerHTML=`<div class="modal">
    <h4>难度级说明</h4>
    ${t}
    <div class="modal-actions"><button class="btn" data-close>知道了</button></div>
  </div>`,document.body.appendChild(n),n.addEventListener("click",e=>{let t=e.target;(t===n||t.closest("[data-close]"))&&n.remove()})})(e.dataset.help||"math"))),ts.querySelectorAll("[data-step]").forEach(e=>e.addEventListener("click",()=>{let t=Number(e.dataset.step);o.count=Math.max(1,Math.min(30,o.count+t)),f()}));let k=document.getElementById("poemSel");k?.addEventListener("change",()=>{u=k.value}),ts.querySelector("[data-start]")?.addEventListener("click",()=>{if(!ta.has(o.mode))return;if(ex())return void alert("账户未通过审批或已被禁用，当前只允许练习。");if("gw1"===o.mode){if(!u)return;location.hash=`#/exam/play/gw1/na/1/${encodeURIComponent(u)}`;return}let e="数学"===c(o.mode).subject||tw(o.mode)?o.level:"na";location.hash=`#/exam/play/${o.mode}/${e}/${o.count}`});let E=document.getElementById("subDice"),S=document.getElementById("subDiceHint");E?.addEventListener("click",()=>{let e=performance.now();for(;p.length&&e-p[0]>1e4;)p.shift();if(p.push(e),p.length>=10){p.length=0,location.hash="#/exam/random";return}let t=Array.from(ts.querySelectorAll(".mrow:not([disabled])"));if(!t.length)return;t.forEach(e=>e.classList.remove("picked"));let n=t[Math.floor(Math.random()*t.length)];n.classList.add("picked"),S&&(S.textContent=`已随机：${n.querySelector("span")?.textContent||""}（再点换一个；10 秒内连点 10 次 → 随机测试）`)})};f()}async function tL(){th(),document.title="Phirecy \xb7 考测 \xb7 随机测试";let e={count:8,cap:"AT"},t=[["EZ","EZ",5],["HD","HD",10],["IN","IN",15],["AT","AT",20]],n=()=>{let a=t.find(([t])=>t===e.cap)||t[3];ts.innerHTML=`<section class="page">
      <div class="sel">
        <div class="sel-list">
          <div class="sel-head">
            <button class="back" data-go="#/exam" aria-label="返回学科">‹</button>
            <b>随机测试</b>
            <span class="spacer"></span>
          </div>
          <button class="mrow on"><span>随机测试</span><span class="grade-none">全部学科</span></button>
          <div class="tagline" style="margin-top:12px">随机池最高档：${tl(e.cap)}（定数 ≤ ${a[2]}）</div>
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
    </section>`,ts.querySelectorAll("[data-step]").forEach(t=>t.addEventListener("click",()=>{e.count=Math.max(1,Math.min(30,e.count+Number(t.dataset.step))),n()})),ts.querySelectorAll("[data-cap]").forEach(t=>t.addEventListener("click",()=>{let a=t.dataset.cap;a&&(e.cap=a,n())})),ts.querySelector("[data-start]")?.addEventListener("click",()=>{ex()?alert("账户未通过审批或已被禁用，当前只允许练习。"):location.hash=`#/exam/play/random/${e.cap}/${e.count}`})};n()}let tj=null,tA=null,tI=null;function tT(){tA&&(tA(),tA=null)}let tN={Perfect:"t-gold",Good:"t-hd",Middle:"t-ez",Bad:"t-at",Wrong:"t-in",Miss:"t-miss"};function tH(e){return"single"===e.kind&&e.choices&&null!=e.answerIndex?e.choices[e.answerIndex]:"groups"===e.kind&&e.groups&&null!=e.answerIndex?e.groups[e.answerIndex].join("；"):"multi"===e.kind&&e.answerSet?e.answerSet.map(t=>e.items?.[t]||"").join("；")||"无":"replace"===e.kind?(e.itemKeys||[]).some(e=>e)?"见解析":"全部正确":"write"===e.kind?(e.writeLines||[]).join("；"):e.answerText||""}function tq(e,t){let n=tf?.subjects.find(t=>t.id===e),a=n?.knowledge.find(e=>e.id===t);return a&&"string"==typeof a.data?a.data:null}async function tB(){tf||await tm();let e=tq("语文","gushiwen");if(!e)return[];let t=await td(e),n=[];return(Array.isArray(t)?t:[]).forEach(e=>{e&&"object"==typeof e&&"string"==typeof e.id&&"string"==typeof e.title&&"string"==typeof e.file&&n.push({id:e.id,title:e.title,author:"string"==typeof e.author?e.author:"",file:e.file,folder:"string"==typeof e.folder?e.folder:void 0})}),n}async function tC(e){let t=tq("语文","gushiwen");if(!t)throw Error("清单缺少古诗文数据");let n=new URL("./",new URL(t,tt)),a=await td(new URL(e.file,n)),r=a&&"object"==typeof a?a.lines:null,i=[];return(Array.isArray(r)?r:[]).forEach(e=>{if(e&&"object"==typeof e){let t=e.text;"string"==typeof t&&t.trim()&&i.push(t)}}),i}async function tD(e){var t;let n,a=await td(e),r=new URL("./",new URL(e,tt));return t=(await Promise.all(a.map(async e=>{try{return{title:e.title,author:e.author,data:await td(new URL(e.file,r))}}catch{return null}}))).filter(e=>null!=e),n=[],t.forEach(e=>{let t=e.data;if(!t||"object"!=typeof t)return;let a=t.lines;if(!Array.isArray(a))return;let r=a.map(e=>e&&"object"==typeof e?eC(e.text):"").filter(e=>e.length>0);for(let t=1;t<r.length;t++)n.push({title:e.title,author:e.author,prev:r[t-1],text:r[t]})}),n}async function tO(e){var t,n,a,r,i,s;tf||await tm();let l={py:[],idiom:[],words:[],funcs:[],lits:[],chem:[],elements:[],tzSingle:[],tzMulti:[],passages:[],poems:[]},o=e===tr,c=t=>o||t.some(t=>e.startsWith(t));if(c(["py"])){let e,n=tq("语文","pinyin");if(!n)throw Error("清单缺少拼音数据");if(t=await td(n),e=[],(Array.isArray(t)?t:[]).forEach(t=>{if(!t||"object"!=typeof t)return;let n="string"==typeof t.word?t.word:"",a="string"==typeof t.context?t.context:"";Array.isArray(t.targets)&&t.targets.forEach(t=>{if(!t||"object"!=typeof t||"string"!=typeof t.char||"string"!=typeof t.pinyin)return;let r=Array.isArray(t.wrong)?t.wrong.filter(e=>"string"==typeof e):[];e.push({word:n,context:a,char:t.char,pinyin:t.pinyin,wrong:r})})}),l.py=e,l.py.length<16)throw Error("拼音题库不足 16 条")}if(c(["cy"])){let e,t=tq("语文","idiom");if(!t)throw Error("清单缺少成语数据");if(n=await td(t),e=[],(Array.isArray(n)?n:[]).forEach(t=>{if(!t||"object"!=typeof t||"string"!=typeof t.prompt||"string"!=typeof t.correct)return;let n=Array.isArray(t.wrong)?t.wrong.filter(e=>"string"==typeof e):[];e.push({word:t.prompt,correct:t.correct,wrong:n,context:"string"==typeof t.context?t.context:""})}),l.idiom=e,l.idiom.length<8)throw Error("成语题库不足 8 条")}if(c(["gw1"])){let e=tq("语文","gushiwen");if(!e)throw Error("清单缺少古诗文数据");if(l.poems=await tD(e),!l.poems.length)throw Error("古诗文题库为空")}if(c(["gw2"])){let e=tq("语文","content-words");if(!e)throw Error("清单缺少实词数据");if(l.words=eO(await td(e)),l.words.length<4)throw Error("实词题库不足 4 条")}if(c(["gw3"])){let e=tq("语文","function-words");if(!e)throw Error("清单缺少虚词数据");if(l.funcs=eO(await td(e)),l.funcs.length<4)throw Error("虚词题库不足 4 条")}if(c(["gw4","gw5"])){let e,t=tq("语文","literature");if(!t)throw Error("清单缺少文学常识数据");if(a=await td(t),e=[],(Array.isArray(a)?a:[]).forEach(t=>{t&&"object"==typeof t&&"string"==typeof t.prompt&&"string"==typeof t.correct&&e.push({prompt:t.prompt,subject:eC(t.subject),context:eC(t.context),tags:eD(t.tags),correct:t.correct,wrong:eD(t.wrong)})}),l.lits=e,l.lits.length<4)throw Error("文学常识题库不足 4 条")}if(c(["h"])){let e,t=tq("化学","knowledge");if(!t)throw Error("清单缺少化学要点数据");if(r=await td(t),e=[],(Array.isArray(r)?r:[]).forEach(t=>{t&&"object"==typeof t&&"string"==typeof t.prompt&&"string"==typeof t.correct&&e.push({prompt:t.prompt,context:eC(t.context),correct:t.correct,wrong:eD(t.wrong)})}),l.chem=e,l.chem.length<4)throw Error("化学题库不足 4 条")}if(c(["h3"])){let e,t=tq("化学","elements");if(!t)throw Error("清单缺少元素表数据");if(i=await td(t),e=[],(Array.isArray(i)?i:[]).forEach(t=>{!t||"object"!=typeof t||Number.isInteger(t.z)&&"string"==typeof t.symbol&&"string"==typeof t.name&&e.push({z:t.z,symbol:t.symbol,name:t.name,config:Array.isArray(t.config)?t.config.filter(e=>"number"==typeof e):void 0,outer:"number"==typeof t.outer?t.outer:void 0,period:"number"==typeof t.period||"string"==typeof t.period?t.period:void 0,groupName:"string"==typeof t.groupName?t.groupName:void 0,category:"string"==typeof t.category?t.category:void 0})}),l.elements=e,l.elements.length<4)throw Error("元素题库不足 4 条")}if(c(["tz1","tz2"])){let e=tq("团章","data");if(!e)throw Error("清单缺少团章条文数据");let t=await td(e);if(l.tzSingle=eP(t,"single"),l.tzMulti=eP(t,"multi"),!l.tzSingle.length||!l.tzMulti.length)throw Error("团章题库不完整")}if(c(["tz3"])){let e,t,n=tq("团章","overview");if(!n)throw Error("清单缺少团章总览数据");if(s=await td(n),e=[],(Array.isArray(t=s&&"object"==typeof s?s.sections:null)?t:[]).forEach(t=>{if(!t||"object"!=typeof t)return;let n=t.items;(Array.isArray(n)?n:[]).forEach(t=>{if(!t||"object"!=typeof t)return;let n=eC(t.ex),a=/^([^：]{1,16})：([\s\S]+)$/.exec(n),r=a?a[1]:eC(t.ref),i=a?a[2]:n;eF(i).length>=20&&e.push({ref:r,text:i})})}),l.passages=e,!l.passages.length)throw Error("团章默写素材为空")}return l}async function tP(e,t,n,a=""){let r,o;if(ex()){ts.innerHTML='<section class="page"><div class="warn">账户未通过审批或已被禁用，当前只允许练习。</div><a class="btn" href="#/practice">去练习</a></section>';return}tT(),th();let p=e===tr,m="gw1"===e,h=Math.max(1,Math.min(30,Number(n)||(p?8:1))),b=ti.includes(t)?t:null;try{r=await tm()}catch(e){ts.innerHTML=`<section class="page"><div class="warn">数值表读取失败：${tl(to(e))}</div></section>`;return}let g=p?{subject:"综合",group:"随机",name:"随机测试",n:1,nRule:"items",t0:1,N0:8,judge:"mixed"}:r.methods[e];if(!g||!p&&!ta.has(e)){ts.innerHTML='<section class="page"><div class="warn">该测试方式尚未接入。</div><a class="btn" href="#/exam">返回</a></section>';return}document.title=`Phirecy \xb7 考测 \xb7 ${g.name}`,ts.innerHTML='<section class="page"><div class="empty">正在生成题目…</div></section>',await tR();let $=b?tp?.dual?.[e]?.[b]??tp?.math[e]?.[b]??0:tp?.fixed[e]??tp?.dual?.[e]?.EZ??0;try{if(m){if(!a)throw Error("未选择篇目：请先在次选择页选一篇");let e=(await tB()).find(e=>e.id===a);if(!e)throw Error("找不到所选篇目");let t=await tC(e),n=function(e,t,n){let a=n.map(e=>e.trim()).filter(e=>eF(e).length>0);if(!a.length)throw Error("该篇没有可默写的句子");let r=[],i=0;for(let e of a){if(r.length>=6)break;let t=eF(e).length;if(r.length&&i+t>48)break;r.push(e),i+=t}let s=eN(r.flatMap(e=>Array.from(eF(e)))),l=Array.from("之乎者也而以其为于不有无人天地山水风月日云花"),o=r.map(e=>Array.from(e).filter(e=>""!==e.trim()&&(""===e.trim()||""!==eF(e))).map(e=>{let t=eT(s.filter(t=>t!==e)).slice(0,2);for(;t.length<2;){let n=eI(l.filter(n=>n!==e&&!t.includes(n)));if(!n)break;t.push(n)}return{ch:e,opts:eT([e,...t])}}));return{kind:"write",prompt:`《${e}》\xb7 ${t||"佚名"} \xb7 逐字默写`,hint:"每字一格 3 选 1；1/2/3 选字 \xb7 Backspace 退格 \xb7 ←/→ 换句 \xb7 Enter 提交",n:o.reduce((e,t)=>e+t.length,0),writeLines:r.map(e=>eF(e)),charGrid:o,rawLines:r,perChar:!0,reveal:r.join("")}}(e.title,e.author,t);n.t0=g.t0,n.levelValue=$,o=[n]}else{let t=await tO(e);if(p){let e="EZ"===b?5:"HD"===b?10:"IN"===b?15:20,n=Object.entries(r.methods).filter(([e])=>ta.has(e)&&"gw1"!==e).flatMap(([t,n])=>{if("数学"===n.subject){let a=ti.filter(n=>(tp?.math[t]?.[n]??0)<=e);if(!a.length)return[];let r=a[a.length-1],i=4.5*Math.max(1,a.length-1);return a.map(e=>({mode:t,meta:n,level:e,levelValue:tp?.math[t]?.[e]??0,weight:e===r?i:1}))}return[{mode:t,meta:n,level:"EZ",levelValue:tp?.fixed[t]??tp?.dual?.[t]?.EZ??0}]}).filter(t=>t.levelValue<=e);o=function(e,t,n){let a=[],r=0;for(;a.length<n;){if(r++>40*n)throw Error("随机题目生成失败");let i=function(e){if(1===e.length)return e[0];let t=0;if(e.forEach(e=>{t+=Math.max(0,e.weight??1)}),t<=0)return eI(e);let n=Math.random()*t;for(let t of e)if((n-=Math.max(0,t.weight??1))<0)return t;return e[e.length-1]}(e);try{let e=te(i.mode,t,i.level);e.t0=i.meta.t0,e.levelValue=i.levelValue,a.push(e)}catch{}}return a}(n.length?n:Object.entries(r.methods).filter(([e])=>ta.has(e)).map(([e,t])=>({mode:e,meta:t,level:"EZ",levelValue:tp?.fixed[e]??tp?.dual?.[e]?.EZ??0})),t,h)}else o=function(e,t,n,a,r,i){let s=[];for(let l=0;l<a;l++){let a=te(e,n,r);a.t0=t.t0,a.levelValue=i,s.push(a)}if(s.length!==a)throw Error("题量生成失败");return s}(e,g,t,h,b||"EZ",$)}}catch(e){ts.innerHTML=`<section class="page"><div class="warn">题目生成失败：${tl(to(e))}</div><a class="btn" href="#/exam">返回</a></section>`;return}if(!location.hash.startsWith("#/exam/play")&&!location.hash.startsWith("#/exam/random"))return;let y=o.reduce((e,t)=>e+t.n,0),x=function(e){let t=e.reduce((e,t)=>e+t,0)||1,n=e.map(e=>1e6*e/t),a=n.map(e=>Math.floor(e)),r=1e6-a.reduce((e,t)=>e+t,0),i=n.map((e,t)=>({i:t,f:e-Math.floor(e)})).sort((e,t)=>t.f-e.f);for(let e=0;r>0&&i.length;e++,r--)a[i[e%i.length].i]+=1;return a}(o.map(e=>e.n)),k=e=>(e.t0??g.t0)*e.n*1e3,T=o.reduce((e,t)=>e+k(t),0),H=0,q=0,B=0,C=0,D=[],O=[],P=!1,R=!1,U=null,z=null,F=0,Z=performance.now(),J=0,W=performance.now(),V=!1,G=()=>F+(V?0:performance.now()-Z),_=()=>J+(V?0:performance.now()-W),Q=()=>{if(V)return;let e=performance.now();F+=e-Z,J+=e-W,V=!0},K=()=>{V&&(Z=performance.now(),W=performance.now(),V=!1)};tI={pause:Q,resume:K,active:()=>!R};let X=null,Y=!1,ee=window.visualViewport,et=()=>{ee&&(document.documentElement.style.setProperty("--vvh",`${ee.height}px`),X&&(X.style.maxHeight=`${Math.max(180,ee.height-96)}px`))},en=()=>{X&&(X.remove(),X=null),document.body.classList.remove("dock-open"),Y&&(ee?.removeEventListener("resize",et),Y=!1)},ea=e=>(en(),(X=document.createElement("div")).className="qdock",X.innerHTML=`<div class="qdock-inner">${e}</div>`,document.body.appendChild(X),document.body.classList.add("dock-open"),ee&&(ee.addEventListener("resize",et),Y=!0),et(),X);ts.innerHTML=`<section class="page">
    <div class="exam-frame t-gold" id="examFrame">
      <div class="bars">
        <div class="brow"><span class="btime" id="tTotal">00:00 / 00:00</span><div class="bar"><div class="fill" id="fTotal" style="width:0%"></div></div></div>
        <div class="brow"><span class="btime" id="tQ">00:00 / 00:00</span><div class="bar">
          <div class="fill" id="fQ" style="width:0%"></div>
          <div class="tick good" style="left:25%"></div><div class="tick middle" style="left:50%"></div><div class="tick bad" style="left:100%"></div>
        </div></div>
      </div>
      <div id="qArea"></div>
      <div class="qfoot"><span id="qNo">1 / ${o.length}</span><span id="lastTier">上题评分：—</span><span class="dots" id="dots"></span></div>
    </div>
    <div class="foot-hint"><span>总时间到会强制提交，未答记 Miss</span><span>\xb7</span><span>倒计时按 performance.now() 差值</span></div>
  </section>`;let er=document.getElementById("examFrame"),ei=document.getElementById("qArea"),es=document.getElementById("dots"),el=document.getElementById("tTotal"),eo=document.getElementById("tQ"),ec=document.getElementById("fTotal"),ed=document.getElementById("fQ"),eu=()=>{es.innerHTML=o.map((e,t)=>`<i class="${t<H?"done":t===H?"now":""}"></i>`).join("")},ep="",ef=()=>{let e=o[H],t=P||R||!e?null:s(_()/1e3,k(e)/1e3),n=t?[...D,t]:D,a=n.length?l(n):"Perfect",r=`exam-frame ${eM().indicator?tN["Wrong"===a||"Miss"===a?"Bad":a]:"t-white"}`;r!==ep&&(er.className=r,ep=r)},em=0,eh=()=>{if(R)return;let e=G(),t=_();el.textContent=`${d(e)} / ${d(T)}`,eo.textContent=`${d(t)} / ${d(k(o[H]))}`,ec.style.width=`${Math.min(100,e/T*100)}%`;let n=k(o[H]);(ed.style.width=`${Math.min(100,t/(4*n/3)*100)}%`,ef(),e>=T)?ev():em=requestAnimationFrame(eh)},ev=()=>{var t,n;let a,r,i,s,d,m,h,x,k;if(R)return;for(R=!0,tI=null,en(),cancelAnimationFrame(em);D.length<o.length;){let e=o[D.length];D.push("Miss"),O.push({prompt:e.prompt,answer:tH(e),reveal:e.reveal,tier:"Miss"})}let H=Math.min(G(),T),P=l(D),U=(t=q)>=1e6-1e-6?"φ":t>=95e4?"V":t>=9e5?"S":t>=8e5?"A":t>=7e5?"B":t>=6e5?"C":t>=5e5?"D":t>=4e5?"E":"F",z=p?o.reduce((e,t)=>e+(t.levelValue??0)*t.n,0)/y:$,F=c(z*((window.__rksQ||{})[U]??0));f(u.rks,{values:[...S(),F].slice(-200)});let Z=(a=Math.max(0,Math.min(1,(n={mode:e,name:g.name,subject:g.subject,level:b,count:o.length,correct:C,score:q,total:T,grade:U,worst:P,rksSingle:F}).score/1e6)),r=c(.25*a),i=Math.floor(100*a),(s=w()).battery=c(s.battery+r),s.miaocoin+=i,f(u.assets,s),d=E(),(m=L()).unshift({t:new Date().toISOString(),day:v(),kind:"exam",subject:n.subject,mode:n.mode,name:n.name,level:n.level??null,count:n.count,correct:n.correct,score:n.score,total:n.total,grade:n.grade,worst:n.worst,rate:a,battery:r,coin:i,rks:n.rksSingle}),j(m),h=A(),(k=h[x=I(n.mode,n.level)])&&!(n.score>k.score)||(h[x]={score:n.score,grade:n.grade,t:new Date().toISOString(),level:n.level??null,count:n.count},f(u.best,h)),N(),{battery:r,coin:i,streak:d.streak,checkedIn:d.newDay});tj={mode:e,name:g.name,subject:g.subject,level:b,levelValue:z,count:o.length,score:q,tiers:D,details:O,done:B,correct:C,elapsed:H,total:T,grade:U,worst:P,rksSingle:F,rksTotal:M(),rewardBattery:Z.battery,rewardCoin:Z.coin,checkinStreak:Z.streak,newCheckin:Z.checkedIn},N(),location.hash="#/exam/result"},eb=e=>{if(P||R)return;P=!0,en(),z&&(z(),z=null);let t=_(),n=o[H],a=e?s(t/1e3,k(n)/1e3):"Wrong";D.push(a),q=Math.min(1e6,q+Math.round(x[H]*i[a])),B++,e&&C++,O.push({prompt:n.prompt,answer:tH(n),reveal:n.reveal,tier:a}),Q(),document.getElementById("lastTier").textContent=`上题评分：${a.toUpperCase()}`,ef(),eu(),ei.innerHTML=`<div class="judge">
      <span class="big ${tN[a]}">${a.toUpperCase()}</span>
      <span class="tag">结算停留 1 s \xb7 总时间暂停</span>
      <div class="judge-ans">正确答案：${tl(tH(n)||"—")}</div>
    </div>`;let r=window.setTimeout(()=>{window.clearTimeout(r),eg()},1e3),l=()=>{window.clearTimeout(r),U&&(ei.removeEventListener("click",U),U=null),eg()};U=l,window.setTimeout(()=>{P&&U===l&&ei.addEventListener("click",l)},0)},eg=()=>{if(!R){if(U&&(ei.removeEventListener("click",U),U=null),H++,P=!1,H>=o.length)return void ev();J=0,W=performance.now(),K(),eu(),ef(),e$()}},e$=()=>{z&&(z(),z=null),en();let e=o[H];document.getElementById("qNo").textContent=`${H+1} / ${o.length}`;let t=`<div class="q">${tl(e.prompt)}</div><div class="qhint">${tl(e.hint)}</div>`;if("single"===e.kind&&e.choices)t+=`<div class="choices">${e.choices.map((e,t)=>`
        <button class="choice" data-choice="${t}"><b>${"ABCD"[t]||t+1}</b><span>${tl(e)}</span></button>`).join("")}</div>`;else if("groups"===e.kind&&e.groups)t+=`<div class="group-choice">${e.groups.map((e,t)=>`
        <button class="group-card" data-choice="${t}">
          <em>${"ABCD"[t]}</em>
          ${e.map(e=>`<span>${tl(e)}</span>`).join("")}
        </button>`).join("")}</div>`;else if("multi"===e.kind&&e.items)t+=`<div class="multi-grid">${e.items.map((e,t)=>`
        <button class="multi-item" data-multi="${t}"><i>${t+1}</i><span>${tl(e)}</span></button>`).join("")}</div>
        <div class="actions" style="justify-content:center"><button class="btn" id="submitMulti">提交</button></div>`;else if("replace"===e.kind&&e.items&&e.options)t+=`<div class="multi-grid">${e.items.map((e,t)=>`
        <button class="multi-item" data-rep="${t}"><i>${t+1}</i><span>${tl(e)}</span></button>`).join("")}</div>
        <div class="rep-options">${e.options.map(e=>`<button class="choice wide" data-opt="${tl(e)}"><span>${tl(e)}</span></button>`).join("")}</div>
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
          ${["7","8","9","\xf7","√","(",")","4","5","6","\xd7","^","x","\xb2","1","2","3","-","/","=","+","0",".","e","⌫","清空"].map(e=>`<button type="button" data-k="${tl(e)}">${tl(e)}</button>`).join("")}
        </div>`):ea(`
        <div class="write-whole"><textarea id="writeInput" rows="3" placeholder="默写整段，标点不计" autocomplete="off"></textarea></div>
        <div class="actions" style="justify-content:center"><button class="btn" id="submitWrite">提交</button></div>`),"single"===e.kind||"groups"===e.kind)return void ei.querySelectorAll("[data-choice]").forEach(t=>t.addEventListener("click",()=>{P||(t.classList.add("picked"),eb(Number(t.dataset.choice)===e.answerIndex))}));if("multi"===e.kind){let t=new Set;ei.querySelectorAll("[data-multi]").forEach(e=>e.addEventListener("click",()=>{if(P)return;let n=Number(e.dataset.multi);t.has(n)?t.delete(n):t.add(n),e.classList.toggle("on",t.has(n))})),ei.querySelector("#submitMulti")?.addEventListener("click",()=>{P||eb((e.answerSet||[]).slice().sort((e,t)=>e-t).join(",")===Array.from(t).sort((e,t)=>e-t).join(","))});return}if("replace"===e.kind){let t=-1,n=new Map,a=ei.querySelectorAll("[data-rep]"),r=()=>{a.forEach(a=>{let r=Number(a.dataset.rep);a.classList.toggle("picked",r===t),a.classList.toggle("on",n.has(r));let i=a.querySelector("span");i&&(i.textContent=`${(e.items||[])[r]}${n.has(r)?` → ${n.get(r)}`:""}`)})};a.forEach(e=>e.addEventListener("click",()=>{P||(t=Number(e.dataset.rep),r())})),ei.querySelectorAll("[data-opt]").forEach(e=>e.addEventListener("click",()=>{if(P)return;let a=e.dataset.opt||"";t<0||(n.set(t,a),t=-1,r())})),ei.querySelector("#submitRep")?.addEventListener("click",()=>{P||eb((e.itemKeys||[]).every((e,t)=>null==e?!n.has(t):n.get(t)===e))});return}if("write"===e.kind&&e.charGrid&&e.rawLines){let t=e.charGrid,n=e.rawLines,a=t.map(e=>e.map(()=>"")),r={line:0,cell:0},i=!1,s=ei.querySelector("#reciteBody"),l=document.querySelector("#reciteOpts"),o=()=>t[r.line]?.[r.cell]||null,c=()=>{s&&(s.innerHTML=n.map((e,t)=>{let n=0,i=Array.from(e).map(e=>{if(""===e.trim()||""===eF(e))return`<span class="punct">${e.trim()?tl(e):"&nbsp;"}</span>`;let i=n++,s=a[t][i]||"",l=r.line===t&&r.cell===i?" on":"";return`<button class="rcell${s?" filled":""}${l}" data-l="${t}" data-c="${i}">${s?tl(s):"　"}</button>`}).join("");return`<div class="recite-line${r.line===t?" cur":""}">${i}</div>`}).join(""));let e=o();l&&(l.innerHTML=e?e.opts.map((e,t)=>`<button class="choice" data-opt="${t}"><b>${t+1}</b><span>${tl(e)}</span></button>`).join(""):"")},d=e=>{P||i||(a[r.line][r.cell]=e,r.cell+1<t[r.line].length?r.cell++:r.line+1<t.length&&(r.line++,r.cell=0),c())},u=(e,n)=>{if(P||i)return;let a=Math.max(0,Math.min(t.length-1,r.line+e)),s=Math.max(0,Math.min(t[a].length-1,r.cell+n));r={line:a,cell:s},c()},p=()=>{P||i||(i=!0,eb(a.every((t,n)=>t.join("")===(e.writeLines||[])[n])))};s?.addEventListener("click",e=>{let t=e.target,n=t?.closest(".rcell");!n||P||i||(r={line:Number(n.dataset.l),cell:Number(n.dataset.c)},c())}),l?.addEventListener("click",e=>{let t=e.target,n=t?.closest("[data-opt]"),a=o();if(!n||!a||P||i)return;let r=a.opts[Number(n.dataset.opt)];r&&d(r)}),document.querySelector("#rcHint")?.addEventListener("click",()=>{if(P||i)return;let e=o();e&&(a[r.line][r.cell]=e.ch,c())}),document.querySelector("#rcLine")?.addEventListener("click",()=>{P||i||(a[r.line]=t[r.line].map(()=>""),r.cell=0,c())}),document.querySelector("#rcAll")?.addEventListener("click",()=>{P||i||(t.forEach((e,t)=>{a[t]=e.map(()=>"")}),r={line:0,cell:0},c())}),document.querySelector("#rcSubmit")?.addEventListener("click",p);let f=e=>{if(!P&&!i)if("1"===e.key||"2"===e.key||"3"===e.key){let t=o()?.opts[Number(e.key)-1];t&&(e.preventDefault(),d(t))}else"Backspace"===e.key?(e.preventDefault(),(()=>{if(!P&&!i){if(a[r.line][r.cell]){a[r.line][r.cell]="",c();return}r.cell>0?r.cell--:r.line>0&&(r.line--,r.cell=t[r.line].length-1),a[r.line][r.cell]="",c()}})()):"Enter"===e.key?(e.preventDefault(),p()):"ArrowLeft"===e.key?(e.preventDefault(),u(0,-1)):"ArrowRight"===e.key?(e.preventDefault(),u(0,1)):"ArrowUp"===e.key?(e.preventDefault(),u(-1,0)):"ArrowDown"===e.key&&(e.preventDefault(),u(1,0))};document.addEventListener("keydown",f),z=()=>{document.removeEventListener("keydown",f)},c();return}if("write"===e.kind){let t=(e.writeLines||[])[0]||"";if(e.perChar){let e=Array.from(ei.querySelectorAll("[data-cell]")),n=()=>{P||eb(e.map(e=>e.value).join("")===t)};e.forEach((t,a)=>{t.addEventListener("input",()=>{let n=t.value.slice(-1);t.value=n,n&&a+1<e.length&&e[a+1].focus()}),t.addEventListener("keydown",r=>{"Backspace"===r.key&&!t.value&&a>0&&e[a-1].focus(),"Enter"===r.key&&n()})}),document.querySelector("#submitWrite")?.addEventListener("click",n),e[0]?.focus()}else{let e=document.querySelector("#writeInput"),n=()=>{P||eb(eF(e?.value||"")===t)};document.querySelector("#submitWrite")?.addEventListener("click",n),e?.addEventListener("keydown",e=>{"Enter"===e.key&&(e.ctrlKey||e.metaKey)&&n()}),e?.focus()}return}let n=document.querySelector("#ansInput"),a=document.querySelector("#mpPreview"),r=()=>{if(!a)return;let e=(n?.value||"").trim();a.innerHTML=e?function(e){let t=eR(e).replace(/\s+/g,"");if(!t)return"";let n=0,a=()=>{let e=r();for(;;)if("+"===t[n])n++,e+="<mo>+</mo>"+r();else if("-"===t[n])n++,e+="<mo>−</mo>"+r();else break;return`<mrow>${e}</mrow>`},r=()=>{let e=i();for(;;)if("*"===t[n])n++,e+="<mo>\xd7</mo>"+i();else if("/"===t[n])n++,e=`<mfrac>${e}${i()}</mfrac>`;else if("√"===t[n]||"∛"===t[n]||"("===t[n]||"x"===t[n]||"X"===t[n]||/[0-9.]/.test(t[n]||""))e+=i();else break;return e},i=()=>{if("-"===t[n])return n++,`<mo>−</mo>${i()}`;if("+"===t[n])return n++,i();let e=s();for(;;)if("\xb2"===t[n])n++,e=`<msup>${e}<mn>2</mn></msup>`;else if("\xb3"===t[n])n++,e=`<msup>${e}<mn>3</mn></msup>`;else break;return"^"===t[n]?(n++,`<msup>${e}${i()}</msup>`):e},s=()=>{if("√"===t[n])return n++,`<msqrt>${s()}</msqrt>`;if("∛"===t[n])return n++,`<mroot>${s()}<mn>3</mn></mroot>`;if("("===t[n]){n++;let e=a();if(")"!==t[n])throw Error("math");return n++,`<mrow><mo>(</mo>${e}<mo>)</mo></mrow>`}if("x"===t[n]||"X"===t[n])return n++,"<mi>x</mi>";let e=/^\d+(?:\.\d+)?/.exec(t.slice(n));if(e)return n+=e[0].length,`<mn>${e[0]}</mn>`;throw Error("math")};try{let e=a();if(n!==t.length)throw Error("math");return`<math display="inline">${e}</math>`}catch{return`<span class="mp-raw">${tl(e)}</span>`}}(tc(e)):'<span class="mp-empty">输入算式</span>'},i=()=>{if(!P){var t;eb((t=tc(n?.value||""),e.answerRoots?function(e,t){let n=e.replace(/[xXyY]\s*=/g,"").split(/[,，;；、\s]+/).filter(Boolean);if(n.length!==t.length)return!1;let a=[];for(let e of n){let t=eU(e);if(null==t)return!1;a.push(t)}let r=a.slice().sort((e,t)=>e-t),i=t.slice().sort((e,t)=>e-t);return r.every((e,t)=>1e-6>Math.abs(e-i[t]))}(t,e.answerRoots):e.answerPoly?function(e,t){let n=function(e){let t=eR(e).replace(/[×∗]/g,"*").replace(/[（]/g,"(").replace(/[）]/g,")").replace(/[−–—]/g,"-").replace(/\s+/g,"").replace(/X/g,"x").replace(/x²/g,"x^2").replace(/x³/g,"x^3");if(!t)return null;let n=0,a=e=>/[0-9x(]/.test(e),r=(e,t,n=1)=>{let a=Math.max(e.length,t.length),r=Array(a).fill(0);for(let i=0;i<a;i++)r[i]=(e[i]||0)+n*(t[i]||0);return r},i=(e,t)=>{let n=Array(e.length+t.length-1).fill(0);return e.forEach((e,a)=>t.forEach((t,r)=>{n[a+r]+=e*t})),n},s=()=>{let e=l();for(;;)if("+"===t[n])n++,e=r(e,l(),1);else{if("-"!==t[n])return e;n++,e=r(e,l(),-1)}},l=()=>{let e=o();for(;;)if("*"===t[n])n++,e=i(e,o());else if("/"===t[n]){n++;let t=o(),a=t[0]||0;if(t.length>1||!a)throw Error("分母须为非零常数");e=e.map(e=>e/a)}else{if(!a(t[n]||""))return e;e=i(e,o())}},o=()=>{let e;if("-"===t[n])return n++,o().map(e=>-e);if("+"===t[n])return n++,o();if("("===t[n]){if(n++,e=s(),")"!==t[n])throw Error("括号不匹配");n++}else{let a=/^\d+(\.\d+)?/.exec(t.slice(n));if(a)n+=a[0].length,e=[parseFloat(a[0])];else if("x"===t[n]){let a=1;if("^"===t[++n]){n++;let e=/^\d+/.exec(t.slice(n));if(!e)throw Error("指数缺失");n+=e[0].length,a=parseInt(e[0],10)}let r=Array(a+1).fill(0);r[a]=1,e=r}else throw Error("无法解析")}if("^"===t[n]){n++;let a=/^\d+/.exec(t.slice(n));if(!a)throw Error("指数缺失");n+=a[0].length,e=((e,t)=>{let n=[1];for(let a=0;a<t;a++)n=i(n,e);return n})(e,parseInt(a[0],10))}return e};try{let e=s();if(n!==t.length)return null;let a=e.slice();for(;a.length>1&&1e-9>Math.abs(a[a.length-1]);)a.pop();return a}catch{return null}}(e);if(!n)return!1;let a=Math.max(n.length,t.length);for(let e=0;e<a;e++)if(Math.abs((n[e]||0)-(t[e]||0))>1e-6)return!1;return!0}(t,e.answerPoly):null!=e.answerValue&&ez(t,e.answerValue)))}};document.querySelector("#ansGo")?.addEventListener("click",i),n?.addEventListener("input",r),n?.addEventListener("keydown",e=>{"Enter"===e.key&&i()});let s=document.querySelector("#mpKeys");s?.addEventListener("click",e=>{if(P||!n)return;let t=e.target?.closest("[data-k]");if(!t)return;let a=t.dataset.k||"",i=n.selectionStart??n.value.length,s=n.selectionEnd??i;if("⌫"===a)i===s&&i>0?(n.value=n.value.slice(0,i-1)+n.value.slice(i),n.selectionStart=n.selectionEnd=i-1):(n.value=n.value.slice(0,i)+n.value.slice(s),n.selectionStart=n.selectionEnd=i);else if("清空"===a)n.value="",n.selectionStart=n.selectionEnd=0;else{let e="\xf7"===a?"/":"\xd7"===a?"*":a;n.value=n.value.slice(0,i)+e+n.value.slice(s),n.selectionStart=n.selectionEnd=i+e.length}n.focus(),r()}),n?.focus(),r()};eu(),ef(),e$(),em=requestAnimationFrame(eh),tA=()=>{R=!0,tI=null,en(),cancelAnimationFrame(em),z&&(z(),z=null)}}async function tR(){try{let e=await td("bank/rks.json");window.__rksQ=e.q||{}}catch{}}let tU="0.3.7",tz=t_(),tF={status:"idle",version:"",received:0,total:0,error:""},tZ=null,tJ="",tW=!1,tV=!1,tG=new Set;function t_(){return"u"<typeof window?"web":window.phirecyUpdate?"electron":window.PhirecyAndroidUpdate?"android":"web"}let tQ=e=>String(null==e?"":e).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function tK(e){return e instanceof Error?e.message:String(e)}function tX(e,t){let n=e.split(".").map(e=>Number(e)||0),a=t.split(".").map(e=>Number(e)||0);for(let e=0;e<Math.max(n.length,a.length);e++){let t=(n[e]||0)-(a[e]||0);if(t)return t}return 0}function tY(){tG.forEach(e=>{try{e()}catch{}})}function t0(e){let t=e;if("string"==typeof e)try{t=JSON.parse(e)}catch{return null}if(!t||"object"!=typeof t)return null;let n=t,a=n.status;return"idle"!==a&&"downloading"!==a&&"downloaded"!==a&&"error"!==a?null:{status:a,version:"string"==typeof n.version?n.version:"",received:"number"==typeof n.received?n.received:0,total:"number"==typeof n.total?n.total:0,error:"string"==typeof n.error?n.error:"",file:"string"==typeof n.file?n.file:void 0}}function t1(e){if(!e)return"0 B";let t=["B","KB","MB","GB"],n=e,a=0;for(;n>=1024&&a<t.length-1;)n/=1024,a+=1;return`${n>=100||0===a?Math.round(n):n.toFixed(1)} ${t[a]}`}function t2(e){"downloaded"===e.status&&(tV=!1),tF=e,"downloaded"===e.status&&(tZ=null),tY(),t9(),"android"===tz&&"downloading"===e.status&&t7()}function t7(){void 0===e&&(e=window.setTimeout(()=>{e=void 0;let t=window.PhirecyAndroidUpdate;if(!t||"android"!==tz)return;let n=t0(t.getState());n&&t2(n),n?.status==="downloading"&&t7()},1e3))}async function t3(e,t){tJ=e,tZ=t,tV=!1,tF={status:"downloading",version:e,received:0,total:t.bytes||0,error:""},tY(),t9();try{if("electron"===tz&&window.phirecyUpdate){let n=t0(await window.phirecyUpdate.start({url:t.url,version:e,bytes:t.bytes||0,sha256:t.sha256||""}));n&&t2(n)}else if("android"===tz&&window.PhirecyAndroidUpdate){let n=t0(window.PhirecyAndroidUpdate.startDownload(t.url,e,t.bytes||0));n?t2(n):t7()}}catch(n){t2({status:"error",version:e,received:0,total:t.bytes||0,error:tK(n)})}}async function t4(){let e=await eb();if(0>=tX(e.latest.version,tU))return e;let t="android"===tz?e.latest.android:"electron"===tz?e.latest.win:void 0;return t&&"web"!==tz&&(tF.version!==e.latest.version||"downloading"!==tF.status&&"downloaded"!==tF.status)&&t3(e.latest.version,t),e}async function t6(){try{if("electron"===tz&&window.phirecyUpdate)return!!await window.phirecyUpdate.install();if("android"===tz&&window.PhirecyAndroidUpdate)return!!window.PhirecyAndroidUpdate.install()}catch{}return!1}async function t5(){if(tZ&&tJ)return void await t3(tJ,tZ);try{await t4()}catch(e){t2({status:"error",version:tF.version,received:tF.received,total:tF.total,error:tK(e)})}}function t9(){let e,t;if("web"===tz)return;let n=((t=document.getElementById("updateCard"))||((t=document.createElement("div")).id="updateCard",t.className="update-card",t.hidden=!0,t.addEventListener("click",e=>{let t=e.target?.closest("[data-up]");if(t){if("install"===t.dataset.up)return void t6();if("retry"===t.dataset.up)return void t5();tV=!0,t9()}}),document.body.appendChild(t)),t);if("idle"===tF.status||"checking"===tF.status||tV){n.hidden=!0;return}if("downloading"===tF.status){let t=tF.total>0?Math.min(100,Math.round(tF.received/tF.total*100)):0;e=`<div class="update-bar"><i style="width:${t}%"></i></div>
      <div class="update-meta"><span>${tF.total>0?`${t}% \xb7 ${t1(tF.received)} / ${t1(tF.total)}`:`已下载 ${t1(tF.received)}`}</span><span>关闭应用后下次打开会继续下载</span></div>`}else e="downloaded"===tF.status?`<p>安装包已下载完成。点击安装会运行安装程序，应用将自动关闭。${"android"===tz?"首次安装需在系统设置中允许本应用安装未知应用。":""}</p>
      <div class="actions" style="margin-top:8px">
        <button class="btn" data-up="install">安装更新</button>
        <button class="btn ghost" data-up="close">稍后</button>
      </div>`:`<p>${tQ(tF.error||"下载失败")}</p>
      <div class="actions" style="margin-top:8px">
        <button class="btn" data-up="retry">重试</button>
        <button class="btn ghost" data-up="close">关闭</button>
      </div>`;let a="downloading"===tF.status?`正在下载 Phirecy v${tF.version}`:"downloaded"===tF.status?`Phirecy v${tF.version} 已就绪`:"更新下载失败";n.innerHTML=`<div class="update-card-head"><b>${tQ(a)}</b><button class="update-x" data-up="close" aria-label="关闭">\xd7</button></div>${e}`,n.hidden=!1}let t8="phirecy.theme.v1",ne={auto:"跟随系统",light:"浅色",dark:"深色"};function nt(){try{let e=localStorage.getItem(t8);return"light"===e||"dark"===e?e:"auto"}catch{return"auto"}}function nn(e=nt()){let t=document.documentElement;"auto"===e?t.removeAttribute("data-theme"):t.dataset.theme=e;let n=document.querySelector('meta[name="theme-color"]');n&&n.setAttribute("content","dark"===e||"light"!==e&&"function"==typeof matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"#0B1416":"#F4FAFA"),document.querySelectorAll("[data-theme-toggle]").forEach(t=>{t.textContent="auto"===e?"◐":"light"===e?"☀":"☾",t.title=`外观：${ne[e]}（点击切换）`,t.setAttribute("aria-label",`外观：${ne[e]}，点击切换`)}),document.querySelectorAll("[data-theme-mode]").forEach(t=>{t.classList.toggle("on",t.dataset.themeMode===e)})}function na(e){try{localStorage.setItem(t8,e)}catch{}nn(e)}let nr=document.getElementById("view"),ni=e=>String(null==e?"":e).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),ns=!1,nl=!1,no=!1,nc=!1,nd=!1,nu=[],np=!1,nf="",nm=null,nh=null;function nv(e){var t,n;let a=`${e.subject} \xb7 ${e.name}`,r="number"==typeof e.score?Math.floor(e.score).toLocaleString("zh-CN"):"—",i="exam"===e.kind&&"number"==typeof e.battery?`<span class="rr">+${e.battery.toFixed(2)} 电池 \xb7 +${e.coin||0} miaocoin</span>`:'<span class="rr">练习打卡</span>';return`<div class="rec">
    <span class="rt">${function(e){let t=new Date(e);if(Number.isNaN(t.getTime()))return"--";let n=e=>String(e).padStart(2,"0");return`${n(t.getMonth()+1)}-${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}`}(e.t)}</span>
    <span class="rn">${ni(a)}${i}</span>
    <b class="rg ${"exam"===e.kind?(t=e.grade,n=e.worst,!t?"t-white":o(t,n||"Perfect")):""}">${"exam"===e.kind?ni(e.grade||"—"):"练习"}</b>
    <span class="rs">${r}</span>
  </div>`}let nb=[["auto","跟随系统"],["light","浅色"],["dark","深色"]],ng=document.getElementById("view"),n$="phirecy.taskstate.v1",ny=["一","二","三","四","五","六","日"],nw=e=>String(null==e?"":e).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),nx=null,nk="",nE="",nS=!1,nM="",nL={},nj=null,nA=null,nI="";function nT(){try{let e=localStorage.getItem(n$),t=e?JSON.parse(e):{};return t&&"object"==typeof t&&!Array.isArray(t)?t:{}}catch{return{}}}function nN(e){try{localStorage.setItem(n$,JSON.stringify(e))}catch{}}async function nH(e){if(!crypto?.subtle)throw Error("当前环境不支持 SHA-256：请用 https 或 localhost 打开");let t=await e.arrayBuffer();return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",t))).map(e=>e.toString(16).padStart(2,"0")).join("")}async function nq(e,t){if(!nA)return;let n=[],a=0;try{for(let r of Array.from(e).slice(0,20)){let e=r.webkitRelativePath||r.name,i=function(e,t){let n=e.split("/").filter(Boolean),a=[n.join("/")];for(let e=1;e<Math.min(n.length,4);e++)a.push(n.slice(e).join("/"));let r=t.trim().replace(/^\/+|\/+$/g,"");for(let e of a)if((!r||e===r||e.startsWith(`${r}/`))&&(r||e in nL))return e;return r?null:a[a.length-1]||null}(e.replace(/\\/g,"/").replace(/^\.?\//,""),t.target);if(!i){a++;continue}let s=await nH(r),l=nL[i],o=l?l===s?"unchanged":"modified":"added";if("added"===t.kind&&"added"!==o||"modified"===t.kind&&"modified"!==o){a++;continue}n.push({path:i,sha256:s,change:o})}nA.files=n,nA.message=n.length?`识别 ${n.length} 个文件${a?`，跳过 ${a} 个不匹配`:""}`:`没有匹配目标 ${t.target||"（不限）"} 的新增 / 修改文件`}catch(e){nA.files=[],nA.message=e instanceof Error?e.message:String(e)}nC()}function nB(e){var t;let n=(t=e.id,nT()[t]||null),a=n?.status==="approved"?{text:"已通过",cls:"ok"}:n?.status==="rejected"?{text:"已驳回",cls:"bad"}:n?.status==="pending"?{text:"审核中",cls:"wait"}:"closed"===e.status?{text:"已关闭",cls:"off"}:{text:"可提交",cls:"open"},r="open"===e.status&&(!n||"rejected"===n.status),i=`奖励 ${e.reward.battery.toFixed(2)} 电池 \xb7 ${e.reward.coin} miaocoin`;return`<div class="taskitem ${"closed"===e.status?"closed":""}">
    <div class="tasktop"><b>${nw(e.title)}</b><span class="tasktag ${a.cls}">${a.text}</span></div>
    ${e.desc?`<p class="taskdesc">${nw(e.desc)}</p>`:""}
    <div class="taskmeta">
      <span>目标：${nw(e.target||"不限路径")}</span>
      <span>${nw(i)}</span>
      ${e.due?`<span>截止：${nw(e.due)}</span>`:""}
    </div>
    ${n?.status==="approved"&&n.reward?`<div class="taskdone">已发放 +${n.reward.battery.toFixed(2)} 电池 \xb7 +${Math.floor(n.reward.coin)} miaocoin</div>`:""}
    ${n?.status==="pending"?`<div class="taskdone">已提交 ${nw(n.t.slice(0,16).replace("T"," "))}，等待 Manager 审核</div>`:""}
    <div class="actions">
      ${r?`<button class="btn ${n?.status==="rejected"?"":"btn-ghost"}" data-evidence="${nw(e.id)}">${n?.status==="rejected"?"重新提交证据":"提交证据"}</button>`:""}
    </div>
    ${nj===e.id?function(){let e=nA;if(!e)return"";let t=e.files.filter(e=>"unchanged"!==e.change).length,n=t>0&&!e.busy;return`<div class="evidence">
    <label class="filepick"><span>选择 RENOTE 文件（可多选，或选择整个 RENOTE 文件夹）</span>
      <input type="file" id="evFiles" multiple ${e.busy?"disabled":""}>
    </label>
    ${e.files.length?`<div class="evlist">${e.files.map(e=>`<div class="evrow">
      <span class="evtag ${e.change}">${"added"===e.change?"新增":"modified"===e.change?"修改":"未变"}</span>
      <span class="evpath">${nw(e.path)}</span>
      <code>${e.sha256.slice(0,10)}</code>
    </div>`).join("")}</div>`:""}
    ${e.message?`<div class="evmsg ${t?"":"warnline"}">${nw(e.message)}</div>`:""}
    <textarea class="evnote" id="evNote" placeholder="补充说明（可选）：改了哪几节、依据哪次任务" ${e.busy?"disabled":""}>${nw(e.note)}</textarea>
    <div class="actions">
      <button class="btn" id="evSubmit" ${n?"":"disabled"}>${e.busy?"提交中…":"提交审核"}</button>
      <button class="btn btn-ghost" id="evCancel" ${e.busy?"disabled":""}>取消</button>
    </div>
    <p class="muted">基线：${nw(nM)}。新增 = 基线中没有该路径；修改 = 基线 hash 不同。token 缺失时无法提交。</p>
  </div>`}():""}
  </div>`}function nC(){let e,t,n,a=k(),r=new Set(a.days),i=(t=((e=new Date).getDay()+6)%7,n=g(e,-t),Array.from({length:7},(e,t)=>h(g(n,t)))),s=i[0===new Date().getDay()?6:new Date().getDay()-1],l=M(),o=Z(),c=!function(e=Z()){return!!(e.owner&&e.repo)}(o)?"未配置资源源":`${o.owner}/${o.repo} \xb7 匿名只读`,d=nS&&!nx?'<div class="empty">正在读取任务…</div>':nE?`<div class="warn">任务读取失败：${nw(nE)}</div><div class="actions"><button class="btn" id="taskRetry">重试</button></div>`:nx&&nx.tasks.length?nx.tasks.map(nB).join(""):'<div class="empty">暂无修缮任务。Manager 发布后会出现在这里；当前先完成打卡与练习。</div>',u=nx?.links.length?nx.links.map(e=>`<a class="link" href="${nw(e.url)}" target="_blank" rel="noreferrer">${nw(e.name)}</a>`).join(""):`<a class="link" href="obsidian://open?vault=RENOTE">Obsidian \xb7 RENOTE</a>
       <span class="link off" aria-disabled="true">QQ \xb7 SIMHUBS 群（在 tasks.json 配置 links）</span>
       <span class="link off" aria-disabled="true">SIMHUBS 论坛（在 tasks.json 配置 links）</span>`;ng.innerHTML=`<section class="page">
    <div class="page-head"><div>
      <div class="crumb"><a href="#/">主页</a> / 任务</div>
      <h1 class="title">任务</h1>
      <div class="sub">打卡、修缮任务与外链 \xb7 rks ${l.toFixed(2)}</div>
    </div></div>

    <div class="grid2">
      <div>
        <div class="card plain">
          <div class="card-head"><h4>RENOTE 笔记修缮</h4><span>${nw(nx?nk:c)}</span></div>
          ${nI?`<div class="tasklog">${nw(nI)}</div>`:""}
          ${!G()?'<div class="warn">未配置数据源 token：任务可浏览，证据只能在本机比对，无法提交。请到<a href="#/profile">个人中心 → GitHub 同步</a>填写。</div>':""}
          ${d}
        </div>
      </div>

      <div>
        <div class="card plain">
          <div class="card-head"><h4>打卡 \xb7 连续 ${a.streak} 天</h4><span>累计 ${a.totalDays} 天</span></div>
          <div class="week">
            ${i.map((e,t)=>`<div class="day ${e===s?"today":""}">
              <span>${ny[t]}</span>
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
  </section>`,document.querySelectorAll(".topnav [data-nav]").forEach(e=>{e.classList.toggle("on","tasks"===e.dataset.nav)}),document.getElementById("taskRetry")?.addEventListener("click",()=>{nE="",nx=null,nC(),nP()}),ng.querySelectorAll("[data-evidence]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.evidence;t&&(nA=(nj=nj===t?null:t)?{files:[],note:"",message:"",busy:!1}:null,nI="",nC())}));let p=document.getElementById("evFiles");p&&p.addEventListener("change",()=>{let e=nx?.tasks.find(e=>e.id===nj);e&&p.files?.length&&nq(Array.from(p.files),e)});let f=document.getElementById("evNote");f&&f.addEventListener("input",()=>{nA&&(nA.note=f.value)}),document.getElementById("evCancel")?.addEventListener("click",()=>{nj=null,nA=null,nC()}),document.getElementById("evSubmit")?.addEventListener("click",()=>{let e=nx?.tasks.find(e=>e.id===nj);e&&nA&&!nA.busy&&nD(e)})}async function nD(e){if(!nA)return;let t=$().uid;if(!G()){nA.message="请先在个人中心 → GitHub 同步里填写数据源 token",nC();return}let n={taskId:e.id,uid:t,t:new Date().toISOString(),files:nA.files.filter(e=>"unchanged"!==e.change),note:nA.note,status:"pending"};if(n.files.length){nA.busy=!0,nA.message="提交中…",nC();try{let a=await eg(t,n),r=nT();r[e.id]={status:"pending",t:n.t,files:n.files},nN(r),nj=null,nA=null,nI=`已提交 ${a}，等待 Manager 审核。`}catch(t){let e=t instanceof Error?t.message:String(t);nA&&(nA.busy=!1,nA.message=e),nI=`提交失败：${e}`}nC()}}async function nO(){if(!G()||!nx)return;let e=$().uid,t=nT();for(let n of nx.tasks)try{let a=await e$(e,n.id);a&&(t[n.id]={status:a.status,t:a.t,files:a.files,reward:a.reward})}catch{}nN(t)}async function nP(){nS=!0;try{let[e,t]=await Promise.all([ef(),em()]);nx=e.file,nk=e.source,nL=t.files,nM=t.source,nE="",await nO()}catch(e){nE=e instanceof Error?e.message:String(e)}finally{nS=!1,nC()}}let nR=0,nU=document.getElementById("view");function nz(e,t,n){return`<figure class="gshot">
    <img src="./guide/${e}" alt="${t}" loading="lazy">
    <figcaption>${n}</figcaption>
  </figure>`}let nF=new URL("./",document.baseURI),nZ=document.getElementById("view"),nJ="phirecy.practice.wrong.v1",nW=new Set,nV=null,nG=new Map,n_={q:"",cover:!0,tab:"all",poemTab:"text",elZ:null,elCover:!1,elReveal:[]},nQ=e=>String(null==e?"":e).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]);function nK(e){let t=0x811c9dc5,n=e.join("|");for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,0x1000193);return(t>>>0).toString(16)}function nX(e){return e instanceof Error?e.message:String(e)}function nY(e){return"string"==typeof e?e:void 0}function n0(e){return Array.isArray(e)?e.filter(e=>"string"==typeof e):[]}function n1(e){location.hash===e?ae():location.hash=e}function n2(){return"file:"!==location.protocol?"":'<div class="warn">当前以 file:// 打开，浏览器会拦截 JSON 读取。请在本目录启动本地静态服务（或 npm run dev）后访问。</div>'}function n7(e){document.querySelectorAll(".topnav [data-nav]").forEach(t=>{t.classList.toggle("on",t.dataset.nav===e)})}async function n3(e){if(nG.has(e))return nG.get(e);let t=await fetch(new URL(e,nF),{cache:"no-cache"});if(!t.ok)throw Error(`${e} 读取失败（HTTP ${t.status}）`);let n=await t.json();return nG.set(e,n),n}function n4(){try{let e=JSON.parse(localStorage.getItem(nJ)||"{}");return e&&"object"==typeof e&&!Array.isArray(e)?e:{}}catch{return{}}}function n6(e,t){return`${e.id}/${t.id}`}function n5(e,t){let n=n4()[n6(e,t)];if(!Array.isArray(n))return[];let a=[];return n.forEach(e=>{"string"==typeof e?a.push({id:e,fp:""}):e&&"object"==typeof e&&"string"==typeof e.id&&a.push({id:e.id,fp:"string"==typeof e.fp?e.fp:""})}),a}let n9=new Set(["content-words","function-words","literature"]);function n8(e){return"语文"===e.id?e.knowledge.filter(e=>!n9.has(e.id)):e.knowledge}function ae(){var e,t,n,a,i,s,l,c,p,m,h,b,g,k,S,A,I,T,H,q;let C,D,O,P;if(!nV)return;nZ.classList.remove("fade-in"),nZ.offsetWidth,nZ.classList.add("fade-in");let U=location.hash.replace(/^#\/?/,"").split("/").filter(Boolean).map(decodeURIComponent);if(!U.length)return void ac();if("tasks"===U[0]){n7("tasks"),document.title="Phirecy \xb7 任务",nj=null,nA=null,nI="",nC(),nx||nS||nP(),window.clearInterval(nR),nR=window.setInterval(()=>{location.hash.startsWith("#/tasks")?nS||nj||nP():window.clearInterval(nR)},3e4);return}if("guide"===U[0]){n7(""),document.title="Phirecy \xb7 使用指南",document.querySelectorAll(".topnav [data-nav]").forEach(e=>e.classList.remove("on")),nU.innerHTML=`<section class="page guide">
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
      ${nz("guide-1-home.png","主页","主页：四个常用入口 + 随机测试 + rks")}
    </section>

    <section class="guide-sec" id="g-practice">
      <h2>2 \xb7 练习</h2>
      <p>练习 → 学科 → 知识点，无计时、无分数。左右两侧竖排文字切换学科，骰子随机跳一个知识点。</p>
      ${nz("guide-2-practice.png","练习主选择","练习主选择：学科与知识点总览")}
      <p>卡片可“全部遮盖 / 全部显示”，按关键词筛选；右侧 ★ 加入错题本。化学元素表点任一元素，用 Canvas 圆环显示电子层；古诗文的注音、译文、注释、赏析分页，行内实词 / 虚词可点开。</p>
      ${nz("guide-3-pinyin.png","拼音练习","练习知识点：遮盖、筛选、错题本")}
    </section>

    <section class="guide-sec" id="g-exam">
      <h2>3 \xb7 考测</h2>
      <p>考测 → 学科 → 方式 →（仅数学再选 EZ / HD / IN / AT 档）→ 题数。上方文字颜色就是该方式的等级，数学随所选档变化。</p>
      ${nz("guide-4-exam.png","考测次选择","考测次选择：方式、固定等级、题数；数学四档")}
      <p>答题页有两条时间线：上为整轮总时间，下为本题时间，短竖线是 1/3、2/3、4/3 档位边界。结算停 1 秒，期间两条时间线一起冻结。</p>
      ${nz("guide-5-play.png","答题页","答题页：双时间线、本题时间条与档位竖线")}
      <p>单题按用时比例结算：≤1/3 Perfect（金）、≤2/3 Good（蓝）、≤4/3 Middle（绿）、更慢 Bad（黑），答错 Wrong（红），未答 Miss（褐）。总分百万分制，评级 φ / V / S / A–F；φ 要求全部 Perfect。<b>rks = 最高 20 次单次 rks 之和 \xf7 20</b>，不足 20 次也除以 20。</p>
      ${nz("guide-6-result.png","结果页","结果页：评级、得分、奖励、六档统计与逐题解析")}
    </section>

    <section class="guide-sec" id="g-sync">
      <h2>4 \xb7 任务与同步</h2>
      <p>任务页显示打卡周格、修缮任务与外链。修缮任务由 Manager 发布，客户端选择 RENOTE 文件后按 SHA-256 与基线比对，识别“新增 / 修改”，提交到自己的 <code>user/&lt;uid&gt;/submissions/</code>。</p>
      ${nz("guide-7-tasks.png","任务页","任务页：打卡、修缮任务与快捷入口")}
      <p>同步在个人中心 → GitHub 同步。填写 owner、repo、我的分支（默认 <code>user/&lt;uid&gt;</code>）、任务来源分支（默认 main）与细粒度 token（仅 Contents 读写）。客户端只写自己的分支，<code>main / master</code> 会被代码直接拒绝。</p>
      ${nz("guide-8-sync.png","同步设置","个人中心：同步设置与外观三选一")}
      <p>拉取策略只影响昵称：远端覆盖或保留本机；记录按行去重、资产取较大值、打卡取并集，多端不会互相清空进度。推送是一枚提交写三个文件，推送前会先合并远端。</p>
    </section>

    <section class="guide-sec" id="g-install">
      <h2>5 \xb7 外观与安装</h2>
      <p>外观三档：跟随系统 / 浅色 / 深色，顶栏 ◐ 循环切换。系统开启“减少动态效果”时，六边形背景停止移动，只保留淡入。</p>
      <p><b>Android / 桌面 Chrome</b>：地址栏右侧“安装”或菜单 → 安装应用，即可作为 PWA 离线使用。<b>iOS</b>：Safari 分享 → 添加到主屏幕。<b>Windows 壳</b>：<code>npm run build</code> 后 <code>npm i -D electron</code>，再 <code>npm run desktop</code>（壳内用本机 http 服务，题库可正常读取）。Manager 在 <code>manager.html</code>，仅建议在 Windows 桌面使用。</p>
      ${nz("guide-9-manager.png","Manager","Manager：注册审批、任务发布、提交审核")}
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
  </section>`,nU.querySelectorAll("[data-sec]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.sec?document.getElementById(e.dataset.sec):null;t?.scrollIntoView({behavior:"smooth",block:"start"})}));return}if("profile"===U[0]){n7(""),nh?.(),nh=null,ns=!1,nl=!1,no=!1,nc=!1,np=!1,nf="",nm=null,nn(),ej(),document.title="Phirecy \xb7 个人中心",function e(){var t;let n,a,r,i,s,l,o,c=$(),d=w(),p=x(),m=L(),h=M(),v=J(),b=nt(),g=eM(),k={...tF},E=ns?`<input class="input" id="nickInput" maxlength="12" value="${ni(c.nickname)}" placeholder="昵称（≤12 字）">`:`<div class="pf-name">${ni(c.nickname)}</div>`,S=ns?'<div class="actions" style="margin:0"><button class="btn" id="saveName">保存</button><button class="btn btn-ghost" id="cancelName">取消</button></div>':'<button class="btn btn-ghost" id="editProfile">编辑资料</button>',j=G(v)?`${v.owner}/${v.repo}@${v.branch||W(c.uid)}`:"仅本地使用 \xb7 题库匿名只读";nr.innerHTML=`<section class="page">
    <div class="crumb"><a href="#/">主页</a> / 个人中心</div>
    <div class="profile-head">
      <div class="big-avatar">${ni(y(c))}</div>
      <div class="pf-idbox">
        ${E}
        <div class="pf-id">@${ni(c.uid)} \xb7 rks <b>${h.toFixed(2)}</b></div>
        <div class="pf-badge ${c.approved?"ok":""}">${c.approved?"已通过 Manager 审批":"本地档案 \xb7 等待 Manager 审批"}</div>
      </div>
      <span class="spacer"></span>
      ${S}
    </div>

    <div class="assets">
      <div class="asset"><span>电池</span><b>${d.battery.toFixed(2)}</b></div>
      <div class="asset"><span>miaocoin</span><b>${d.miaocoin.toLocaleString("zh-CN")}</b></div>
      <div class="asset"><span>打卡</span><b>${p.totalDays} 天</b></div>
      <div class="asset"><span>连续</span><b>${p.streak} 天</b></div>
    </div>

    <div class="card plain">
      <div class="card-head"><h4>最近记录</h4><span>${m.length} / 100</span></div>
      ${m.length?`<div class="reclist">${m.map(nv).join("")}</div>`:'<div class="empty">还没有记录：<a href="#/exam">去考测一轮</a>，或先去练习。</div>'}
    </div>

    <div class="settings">
      <button class="setting" id="syncRow"><span title="GitHub 同步">GitHub 同步</span><span title="${ni(j)}">${ni(j)} ›</span></button>
      <div class="setting"><span>外观</span><div class="seg theme-seg">
        ${nb.map(([e,t])=>`<button data-theme-mode="${e}" class="${b===e?"on":""}">${t}</button>`).join("")}
      </div></div>
      <button class="setting" id="indicatorRow"><span title="答题框随等级变色">等级指示器</span><span>${g.indicator?"开 \xb7 随等级变色":"关 \xb7 统一黑/白"} ›</span></button>
      <button class="setting" id="footerRow"><span title="页面底部说明条">页脚提示</span><span>${g.footer?"显示":"隐藏"} ›</span></button>
      <a class="setting" href="#/guide"><span>使用指南</span><span>配图与基线测试 ›</span></a>
      <button class="setting" id="verRow"><span>版本信息与致谢</span><span>v${tU} ›</span></button>
      ${nl?`<div class="panel version-panel">
        <h4>版本信息与致谢</h4>
        <p>Phirecy v${tU} \xb7 M7 发布版。规格：Phirecy 实施计划 v0.3.3；设计：SIMHUBS 控制台；实现：RENOTE整理与配置。</p>
        <div class="actions">
          <button class="btn btn-ghost" id="checkUpdate" ${np?"disabled":""}>${np?"检查中…":"检查更新"}</button>
          <span class="muted">${ni(nf)}</span>
        </div>
        ${nm?`<div class="upd">
          <div>最新版本 <b>${ni(nm.latest.version)}</b> \xb7 ${ni(nm.channel)}${nm.latest.build?` \xb7 build ${nm.latest.build}`:""} \xb7 来源 ${ni(nm.source)}</div>
          ${nm.latest.notes?`<p>${ni(nm.latest.notes)}</p>`:""}
          ${"downloading"===k.status?`<div class="update-bar"><i id="updProgressBar" style="width:${k.total>0?Math.min(100,Math.round(k.received/k.total*100)):0}%"></i></div>
            <p class="muted" id="updProgressText">后台下载中；关闭应用后下次打开会继续下载，完成后在右下角提示安装。</p>`:""}
          <div class="actions">
            ${nm.latest.win?`<a class="btn btn-ghost" href="${ni(nm.latest.win.url)}" target="_blank" rel="noreferrer">Windows 安装包</a>`:""}
            ${nm.latest.android?`<a class="btn btn-ghost" href="${ni(nm.latest.android.url)}" target="_blank" rel="noreferrer">Android 安装包</a>`:""}
          </div>
        </div>`:""}
        <p>题库与数值表见 <code>bank/</code>：stdtime、level、rks、economy。本机数据保存在 localStorage，多端请用 GitHub 同步；完整说明见 <a href="#/guide">使用指南</a>。</p>
      </div>`:""}
      <button class="setting ${nc?"danger":""}" id="resetRow"><span>重置本地进度</span><span>${nc?"再次点击确认重置":"需二次确认"} ›</span></button>
    </div>

    ${no?(t=c.uid,a=(n=z()).resources,r=n.data,i=n.notes,s=r.branch||W(t),l=G(r),o=function(){try{return localStorage.getItem(B)||""}catch{return""}}(),`<div class="panel sync-panel">
    <h4>GitHub 同步 \xb7 三源</h4>
    ${o?`<div class="warn">${ni(o)} <button class="btn btn-ghost sm" id="syncNoticeOk">知道了</button></div>`:""}
    <div class="sync-source">
      <div class="sync-src-head"><b>资源源 \xb7 只读</b><span>${ni(a.owner)}/${ni(a.repo)}@${ni(a.branch||"main")}</span></div>
      <p class="muted">题库、任务、更新清单从这里匿名读取；无需 token，也不会上传任何数据。读取失败不影响练习与考测。</p>
    </div>
    <div class="sync-source">
      <div class="sync-src-head"><b>数据源 \xb7 个人数据</b><span>${ni(r.owner)}/${ni(r.repo)}@${ni(s)}</span></div>
      <div class="sync-grid">
        <label>Token（必填，仅存本机）<input class="input" id="syncDataToken" type="password" value="" placeholder="${r.token?"已保存，留空则不修改":"github_pat_…"}" autocomplete="off"></label>
        <label>拉取策略<select class="input" id="syncStrategy">
          <option value="remote"${"remote"===n.strategy?" selected":""}>远端覆盖本机昵称</option>
          <option value="local"${"local"===n.strategy?" selected":""}>保留本机昵称</option>
        </select></label>
      </div>
      <p class="muted">档案、记录、rks、错题与任务提交只写 ${ni(r.repo)} 的 ${ni(s)} 分支；main / master 会被代码拒绝。</p>
    </div>
    <div class="sync-source">
      <div class="sync-src-head"><b>笔记源 \xb7 可选</b><span>${ni(i.owner)}/${ni(i.repo)}</span></div>
      <div class="sync-grid">
        <label>Token（可选，RENOTE 需单独授权）<input class="input" id="syncNotesToken" type="password" value="" placeholder="${i.token?"已保存，留空则不修改":"github_pat_…"}" autocomplete="off"></label>
      </div>
      <p class="muted">笔记同步与修缮取证写 RENOTE；不填也不影响练习、考测与个人数据同步。</p>
    </div>
    <div class="actions">
      <button class="btn" id="syncSave" ${nd?"disabled":""}>保存配置</button>
      <button class="btn" id="syncPull" ${!l||nd?"disabled":""}>拉取</button>
      <button class="btn" id="syncPush" ${!l||nd?"disabled":""}>推送</button>
      <button class="btn btn-ghost" id="syncClear" ${nd?"disabled":""}>清除 token</button>
    </div>
    <p class="muted">token 只保存在本机 localStorage。资产与打卡按“取较优”合并，记录按行去重，避免多端互相覆盖。</p>
    <pre class="sync-log">${ni(nu.length?nu.join("\n"):l?"数据源已配置，可拉取或推送。":"当前仅本地使用：不填 token 也能练习、考测与读取题库。")}</pre>
  </div>`):""}

    <div class="foot-hint"><span>记录保留最近 100 条</span><span>\xb7</span><span>随机测试同样计入 rks 与奖励</span><span>\xb7</span><span>重置只清本地档案，不动题库与错题本</span></div>
  </section>`,document.getElementById("editProfile")?.addEventListener("click",()=>{ns=!0,e()}),document.getElementById("cancelName")?.addEventListener("click",()=>{ns=!1,e()}),document.getElementById("saveName")?.addEventListener("click",()=>{var t;let n,a=document.getElementById("nickInput");t=a?.value||"",(n=$()).nickname=t.trim()||n.nickname,f(u.profile,n),ns=!1,N(),e()}),document.getElementById("nickInput")?.addEventListener("keydown",e=>{"Enter"===e.key&&document.getElementById("saveName")?.click()}),document.getElementById("syncRow")?.addEventListener("click",()=>{no=!no,nu=[],e()}),document.getElementById("indicatorRow")?.addEventListener("click",()=>{eL({indicator:!eM().indicator}),e()}),document.getElementById("footerRow")?.addEventListener("click",()=>{eL({footer:!eM().footer}),e()}),document.querySelectorAll("[data-theme-mode]").forEach(t=>t.addEventListener("click",()=>{let n=t.dataset.themeMode;("auto"===n||"light"===n||"dark"===n)&&(na(n),e())})),document.getElementById("syncNoticeOk")?.addEventListener("click",()=>{try{localStorage.removeItem(B)}catch{}e()}),document.getElementById("syncSave")?.addEventListener("click",()=>{var t;let n,a=e=>document.getElementById(e)?.value.trim()||"",r=a("syncDataToken"),i=a("syncNotesToken");t=document.getElementById("syncStrategy")?.value==="local"?"local":"remote",(n=z()).strategy=t,R(n),r&&F("data",{token:r}),i&&F("notes",{token:i}),nu=[`配置已保存：数据源 ${J().owner}/${J().repo} \xb7 笔记源 ${z().notes.owner}/${z().notes.repo}`],e()}),document.getElementById("syncClear")?.addEventListener("click",()=>{F("data",{token:""}),F("notes",{token:""}),nu=["已清除本机数据源 / 笔记源 token"],e()}),document.getElementById("checkUpdate")?.addEventListener("click",()=>{np||(np=!0,nf="正在读取更新清单…",e(),t4().then(e=>{nm=e;let t={...tF};nf=0>=tX(e.latest.version,tU)?`已是最新（v${tU}）`:"downloading"===t.status?`发现新版本 ${e.latest.version}，正在后台下载…`:"downloaded"===t.status?`发现新版本 ${e.latest.version}，安装包已就绪，可在右下角安装`:"error"===t.status?`发现新版本 ${e.latest.version}，下载失败：${t.error}`:`发现新版本 ${e.latest.version}`}).catch(e=>{nm=null,nf=`检查失败：${e instanceof Error?e.message:String(e)}`}).finally(()=>{np=!1,e()}))});let A=t=>{nd||(nd=!0,nu=["pull"===t?"正在从 GitHub 拉取…":"正在推送到 GitHub…"],e(),("pull"===t?eo():ec()).then(e=>{nu=[e],N()}).catch(e=>{nu=[e instanceof Error?e.message:String(e)]}).finally(()=>{nd=!1,e()}))};document.getElementById("syncPull")?.addEventListener("click",()=>A("pull")),document.getElementById("syncPush")?.addEventListener("click",()=>A("push")),document.getElementById("verRow")?.addEventListener("click",()=>{nl=!nl,e()}),document.getElementById("resetRow")?.addEventListener("click",()=>{if(!nc){nc=!0,e();return}nc=!1,ns=!1,nl=!1,no=!1,nu=[],Object.values(u).forEach(e=>{try{localStorage.removeItem(e)}catch{}}),N(),e()})}(),e=()=>{let e=document.getElementById("updProgressBar"),t=document.getElementById("updProgressText");if(!e||!t)return;let n={...tF},a=n.total>0?Math.min(100,Math.round(n.received/n.total*100)):0;if("downloaded"===n.status)e.style.width="100%",t.textContent="安装包已下载完成，可在右下角安装。";else if("error"===n.status)t.textContent=`下载失败：${n.error}`;else{e.style.width=`${a}%`;let r=e=>(e/1048576).toFixed(1);t.textContent=n.total>0?`后台下载中 ${a}% \xb7 ${r(n.received)} / ${r(n.total)} MB；关闭应用后下次打开会继续下载。`:`已下载 ${r(n.received)} MB；关闭应用后下次打开会继续下载。`}},tG.add(e),nh=()=>{tG.delete(e)};return}if("exam"===U[0])return"play"===U[1]&&U[2]?void tP(U[2],U[3]||"na",U[4]||"1",U[5]||""):"result"===U[1]?void function(){th(),document.title="Phirecy \xb7 考测 \xb7 结果";let e=tj;if(!e){ts.innerHTML='<section class="page"><div class="warn">没有可显示的本轮成绩。</div><a class="btn" href="#/exam">去考测</a></section>';return}let t=r.map(t=>e.tiers.filter(e=>e===t).length),n=e.rewardBattery,a=e.rewardCoin,i=e.mode===tr?"":tb(e.mode),s=i?`#/exam/${encodeURIComponent(e.subject)}/${encodeURIComponent(i)}`:e.mode===tr?"#/exam":`#/exam/${encodeURIComponent(e.subject)}`;ts.innerHTML=`<section class="page">
    <div class="crumb"><a href="#/">主页</a> / <a href="#/exam">考测</a> / 结果</div>
    <div class="result">
      <div class="rleft">
        <h3>${tl(e.name)}</h3>
        <p>目标 ≤ ${tl(String(e.total/1e3/e.count))} 秒 / 题${e.level?` \xb7 ${e.level} 档`:e.mode===tr?" \xb7 混合方式":""}</p>
        <p>定数 ${e.mode===tr?e.levelValue.toFixed(2):e.levelValue}</p>
        <p style="margin-top:14px">题目数</p>
        <h3 style="margin:0">${e.count}</h3>
      </div>
      <div>
        <div class="gradebox">
          <div class="grade-badge ${o(e.grade,e.worst)}">
            <svg viewBox="0 0 100 100"><rect x="18" y="18" width="64" height="64" rx="2"/><rect x="18" y="18" width="64" height="64" rx="2" transform="rotate(45 50 50)"/></svg>
            <span>${e.grade}</span>
          </div>
          <div>
            <div class="score ${o(e.grade,e.worst)}">${Math.floor(e.score)}</div>
            <div class="rewards"><span>+${n.toFixed(2)} 电池</span><span>+${a} miaocoin</span><span>打卡 \xb7 连续 ${e.checkinStreak} 天</span></div>
            <div class="rewards"><span>本次 rks +${e.rksSingle.toFixed(2)}</span><span>累计 rks ${e.rksTotal.toFixed(2)}</span></div>
          </div>
        </div>

        <div class="tiers">
          ${r.map((e,n)=>`<div class="${tN[e]}">${e.toUpperCase()}<b>${t[n]}</b></div>`).join("")}
        </div>

        <div class="stats">
          <div>完成题目<b>${e.done} / ${e.count}</b></div>
          <div>正确题目<b>${e.correct} / ${e.count}</b></div>
          <div>完成时间<b>${d(e.elapsed)} / ${d(e.total)}</b></div>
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
              <div class="dp">${tl(e.prompt)}</div>
              <div class="da">答案：${tl(e.answer||"—")}</div>
              <div class="dr">${tl(e.reveal)}</div>
            </div>
            <b class="dt ${tN[e.tier]}">${e.tier.toUpperCase()}</b>
          </div>`).join("")}
        </div>
      </div>
    </div>
  </section>`}():"random"===U[1]?void tL():U[1]?void tM(U[1],U[2]||""):void t$();if("practice"!==U[0])return void ac();if("语文"===U[1]&&"custom"===U[2]){location.hash=`#/practice/自定义背诵/custom${U[3]?`/${encodeURIComponent(U[3])}`:""}`;return}let Z=(t=U[1],nV.subjects.find(e=>e.id===t)||nV.subjects[0]),V=U[2]?(n=U[2],Z.knowledge.find(e=>e.id===n)||null):null;if(!V)return void function(e){n7("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${e.name}`;let t=nV.subjects.map(e=>e.id),n=t.indexOf(e.id),a=t[(n-1+t.length)%t.length],r=t[(n+1)%t.length],i=ar||function(e,t){if(!aa)return null;let n=t.indexOf(aa),a=t.indexOf(e);if(n<0||a<0||n===a)return null;let r=t.length;return a===(n+1)%r?"right":a===(n-1+r)%r?"left":null}(e.id,t);ar=null,aa=e.id,nZ.innerHTML=`<section class="page">
    <div class="pick">
      <div class="rail">
        <button class="back" data-go="#/" aria-label="返回主页">‹</button>
        <button class="dice" id="dice" aria-label="本页随机">🎲</button>
      </div>
      <button class="side-label" data-go="#/practice/${a}">${nQ(a)}</button>
      <div class="pick-main">
        <div class="subject">
          <div class="subject-cn">${nQ(e.name)}</div>
          <div class="subject-en">${nQ(e.en)}</div>
        </div>
        <div class="vline"></div>
        <div class="kp-grid">${n8(e).map(t=>{let n="poems"===t.type?"篇":"overview"===t.type?"块":"custom"===t.type?"篇":"条",a="语文"===e.id&&"gushiwen"===t.id?" \xb7 实词/虚词/常识":"";return`<button class="kp" data-go="#/practice/${e.id}/${t.id}">
            <span>${nQ(t.name)}</span>
            <b>${nQ(t.en)}</b>
            <em>${t.pending?"部分接入 \xb7 ":""}${nQ(null==t.count?"—":t.count)} ${n}${a}</em>
          </button>`}).join("")}</div>
      </div>
      <button class="side-label" data-go="#/practice/${r}">${nQ(r)}</button>
    </div>
    <div class="foot-hint"><span id="diceHint">骰子：在全部学科的一级分项中随机一个知识点</span><span>\xb7</span><span>正常随机不会进入下一级页面，也不会自动开始测试</span><span>\xb7</span><span>10 秒内连点 10 次 → 随机测试</span></div>
    ${n2()}
  </section>`,nZ.classList.remove("fade-in","dir-left","dir-right"),nZ.offsetWidth,i?nZ.classList.add(`dir-${i}`):nZ.classList.add("fade-in");let s=document.getElementById("dice"),l=document.getElementById("diceHint"),o=[];if(s?.addEventListener("click",()=>{let a=performance.now();for(;o.length&&a-o[0]>1e4;)o.shift();if(o.push(a),o.length>=10){o.length=0,n1("#/exam/random");return}let r=[];if(nV.subjects.forEach(e=>n8(e).forEach(t=>r.push({sid:e.id,kpId:t.id,name:t.name}))),!r.length)return;let i=r[Math.floor(Math.random()*r.length)];if(i.sid!==e.id){ar=t.indexOf(i.sid)>n?"right":"left",ai=i.kpId,n1(`#/practice/${i.sid}`);return}let s=Array.from(nZ.querySelectorAll(".kp"));if(!s.length)return;s.forEach(e=>e.classList.remove("picked"));let c=nZ.querySelector(`.kp[data-go="#/practice/${e.id}/${i.kpId}"]`);c&&(c.classList.add("picked"),l&&(l.textContent=`已随机：${i.name}（再点换一个；10 秒内连点 10 次 → 随机测试）`))}),ai){let t=ai;ai=null;let n=nZ.querySelector(`.kp[data-go="#/practice/${e.id}/${t}"]`);n&&(n.classList.add("picked"),l&&(l.textContent=`已随机：${e.name} \xb7 ${n.querySelector("span")?.textContent||""}（再点换一个；10 秒内连点 10 次 → 随机测试）`))}}(Z);if(a=Z.id,i=V.id,s=V.name,E(),C=v(),(D=L()).some(e=>"practice"===e.kind&&e.mode===i&&e.day===C)||(D.unshift({t:new Date().toISOString(),day:C,kind:"practice",subject:a,mode:i,name:s}),j(D)),"poems"===V.type){let e,t,n;return"poems"===U[3]?void aE(Z,V):U[3]?void aA(Z,V,U[3]):(l=Z,c=V,n7("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${l.name} \xb7 ${c.name}`,e=nV?.subjects.find(e=>e.id===l.id),t=["content-words","function-words","literature"].map(t=>e?.knowledge.find(e=>e.id===t)).filter(e=>!!e),n=[{name:"篇目",en:"VERSE",href:`#/practice/${l.id}/${c.id}/poems`,unit:"篇",count:c.count},...t.map(e=>({name:e.name,en:e.en,href:`#/practice/${l.id}/${e.id}`,unit:"条",count:e.count}))],nZ.innerHTML=`<section class="page">
    ${au(l,c,"原文与实词 / 虚词 / 文学常识已合并到本页")}
    <div class="kp-grid">${n.map(e=>`
      <button class="kp" data-go="${e.href}">
        <span>${nQ(e.name)}</span>
        <b>${nQ(e.en)}</b>
        <em>${nQ(null==e.count?"—":e.count)} ${e.unit}</em>
      </button>`).join("")}</div>
    <div class="foot-hint"><span>篇目：逐篇原文、注音、译文、注释、赏析与背诵</span><span>\xb7</span><span>实词 / 虚词 / 文学常识：按标签或卡片练习</span></div>
  </section>`,void 0)}if("grouped-cards"===V.type)return U[3]?void ax(Z,V,U[3]):void aw(Z,V);if("custom"===V.type)return void aU(Z,V,U[3]||"");if("special"===V.type){if("nested"===U[3]||"sqrt"===U[3]){let e,t,n,a,r,i,s,l,o,c,d,u,f,v;return"method"===U[4]?void(p=Z,m=V,h=U[3],n7("practice"),e=aF[h],document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 方法说明`,t="sqrt"===h?`<h3>定义与适用条件</h3>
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
       <p>\xb7 m、n 取反或乘积对不上，导致平方后与原式不符。</p>`,nZ.innerHTML=`<section class="page">
    ${au(p,m,`${e.name} \xb7 方法说明`,e.name)}
    <article class="panel drill-method">${t}</article>
    <div class="actions"><button class="btn" data-go-drill>去做练习</button><a class="btn btn-ghost" href="#/practice/${p.id}/${m.id}">返回专项练习</a></div>
  </section>`,nZ.querySelector("[data-go-drill]")?.addEventListener("click",()=>n1(`#/practice/${p.id}/${m.id}/${h}`))):(b=Z,g=V,k=U[3],n7("practice"),n=aF[k],document.title=`Phirecy \xb7 练习 \xb7 ${n.name}`,a=100,r=20,i=!0,s=!1,l=[],o=-1,c=null,d=!1,u=0,f=()=>{nZ.innerHTML=`<section class="page">
      ${au(b,g,`${n.name} \xb7 不计时、不计分`,n.name)}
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
          <a class="btn btn-ghost" href="#/practice/${b.id}/${g.id}/${k}/method">方法说明</a>
          <a class="btn btn-ghost" href="#/practice/${b.id}/${g.id}">返回专项练习</a>
        </div>
      </div>
      <div class="foot-hint"><span>题目保证可化简</span><span>\xb7</span><span>答案支持最简根式（如 6√2）或等值小数</span><span>\xb7</span><span>不写入任何记录</span></div>
    </section>`,nZ.querySelectorAll("[data-max]").forEach(e=>e.addEventListener("click",()=>{a=Number(e.dataset.max)||100,f()})),nZ.querySelectorAll("[data-count]").forEach(e=>e.addEventListener("click",()=>{r=Number(e.dataset.count)||20,f()}));let e=document.getElementById("drillCount");e?.addEventListener("input",()=>{r=Math.max(1,Math.min(100,Number(e.value)||1))});let t=document.getElementById("drillSteps");t?.addEventListener("change",()=>{i=!!t.checked});let p=document.getElementById("drillOrder");p?.addEventListener("change",()=>{s=!!p.checked}),document.getElementById("drillStart")?.addEventListener("click",()=>{if(l=Array.from({length:Math.max(1,Math.min(100,r))},()=>"nested"===k?function(){let e=2,t=1;for(let n=0;n<60&&(e=eZ(2,30),t=eZ(1,e),!(e*t<=100)||!(e+t<=100));n++);let n=e+t,a=e*t,r=0===eA(2)&&e!==t,i=r?`${eW(e)} − ${eW(t)}`:`${eW(e)} + ${eW(t)}`;return{prompt:`√(${n} ${r?"−":"+"} 2√${a})`,answerText:i,value:r?Math.sqrt(e)-Math.sqrt(t):Math.sqrt(e)+Math.sqrt(t),steps:[`把 ${n} 拆成 ${e}+${t}、${a} 拆成 ${e}\xd7${t}`,`验证 ${n}\xb2 − 4\xd7${a} = ${(e-t)**2} = ${Math.abs(e-t)}\xb2`,`所以 ${n} ${r?"−":"+"} 2√${a} = (√${e} ${r?"−":"+"} √${t})\xb2`,`结论：√(${n} ${r?"−":"+"} 2√${a}) = ${i}`]}}():function(e){let t=Math.max(10,Math.floor(e)),n=1,a=1,r=1;for(let e=0;e<40&&!((r=(n=eZ(2,Math.max(2,Math.floor(Math.sqrt(t)))))*n*(a=0===eA(4)?1:eI(e8)))<=t);e++);r>t&&(a=1,r=(n=Math.max(2,Math.floor(Math.sqrt(t))))*n);let i=1===a?String(n):`${n}√${a}`;return{prompt:`√${r}`,answerText:i,value:Math.sqrt(r),steps:[`把 ${r} 写成「平方数 \xd7 无平方因子」：${r} = ${n}\xb2 \xd7 ${a}`,1===a?`${r} 是完全平方，√${r} = ${n}`:`平方因子 ${n}\xb2 开出来：√${r} = ${n}√${a}`,`结论：√${r} = ${i}`]}}(a)),s)for(let e=l.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[l[e],l[t]]=[l[t],l[e]]}o=0,u=0,c=null,d=!1,v()})},v=()=>{if(o<0)return;if(o>=l.length){nZ.innerHTML=`<section class="page">
        ${au(b,g,`${n.name} \xb7 不计时、不计分`,n.name)}
        <div class="panel drill-done">
          <b>本组完成</b>
          <p>共 ${l.length} 题，完成 ${u} 题。专项练习不计分、不计时，也不写入记录与资产。</p>
          <div class="actions" style="justify-content:flex-start">
            <button class="btn" id="drillAgain">再来一组</button>
            <a class="btn btn-ghost" href="#/practice/${b.id}/${g.id}">返回专项练习</a>
          </div>
        </div>
      </section>`,document.getElementById("drillAgain")?.addEventListener("click",()=>{o=-1,f()});return}let e=l[o];nZ.innerHTML=`<section class="page">
      ${au(b,g,`${n.name} \xb7 第 ${o+1} / ${l.length} 题 \xb7 不计时、不计分`,n.name)}
      <div class="panel drill-q">
        <div class="drill-prompt">${nQ(e.prompt)}</div>
        <div class="drill-line">
          <input class="input drill-input" id="drillInput" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="如 6√2、√3+√2，也可填等值小数">
          <button class="btn" id="drillCheck">提交</button>
        </div>
        ${c?`<div class="drill-feedback ${c}">${"ok"===c?"正确":"未答对，可继续修改或看答案"}</div>`:""}
        ${d?`<div class="drill-answer">答案：<b>${nQ(e.answerText)}</b></div>`:""}
        ${d||i&&c?`<ol class="drill-steps">${e.steps.map(e=>`<li>${nQ(e)}</li>`).join("")}</ol>`:""}
        <div class="actions">
          <button class="btn btn-ghost" id="drillShow">${d?"隐藏答案":"看答案"}</button>
          <button class="btn" id="drillNext">${o+1<l.length?"下一题":"完成本组"}</button>
          <a class="btn btn-ghost" href="#/practice/${b.id}/${g.id}/${k}/method">方法说明</a>
        </div>
      </div>
      <div class="foot-hint"><span>共 ${l.length} 题</span><span>\xb7</span><span>答错不扣分，可随时看答案</span><span>\xb7</span><span>不写入记录</span></div>
    </section>`;let t=document.getElementById("drillInput"),a=()=>{if(!t)return;let n=t.value.trim();n&&("ok"==(c=ez(n,e.value)?"ok":"bad")&&u++,v())};document.getElementById("drillCheck")?.addEventListener("click",a),t?.addEventListener("keydown",e=>{"Enter"===e.key&&a()}),document.getElementById("drillShow")?.addEventListener("click",()=>{d=!d,v()}),document.getElementById("drillNext")?.addEventListener("click",()=>{o++,c=null,d=!1,v()})},f(),void 0)}return S=Z,A=V,n7("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${S.name} \xb7 ${A.name}`,nZ.innerHTML=`<section class="page">
    ${au(S,A,"数学专项练习 \xb7 只在练习模式 \xb7 不计时、不计分、不影响 rks 与电池")}
    <div class="drill-grid">${Object.keys(aF).map(e=>`
      <div class="drill-card">
        <b>${aF[e].name}</b>
        <em>${aF[e].en}</em>
        <p>${aF[e].desc}</p>
        <div class="actions" style="margin-top:10px">
          <button class="btn" data-drill="${e}">开始练习</button>
          <a class="btn btn-ghost" href="#/practice/${S.id}/${A.id}/${e}/method">方法说明</a>
        </div>
      </div>`).join("")}</div>
    <div class="foot-hint"><span>题目保证可化简，答案按最简根式或等值小数判定</span><span>\xb7</span><span>不写入记录、rks、最佳成绩与资产</span></div>
  </section>`,nZ.querySelectorAll("[data-drill]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.drill;("nested"===t||"sqrt"===t)&&n1(`#/practice/${S.id}/${A.id}/${t}`)})),void 0}I=Z,"trig"===(T=V).type?(H=I,q=T,n7("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${H.name} \xb7 ${q.name}`,O=new Set,(P=()=>{nZ.innerHTML=`<section class="page">
      ${au(H,q,"特殊角三角函数值 \xb7 可遮盖，遮盖后点格子单独揭示")}
      <div class="toolbar"><button class="btn btn-ghost" id="cover">${n_.cover?"全部显示":"全部遮盖"}</button></div>
      <div class="table-wrap"><table class="trig">
        <thead><tr><th>角度</th><th>sin</th><th>cos</th><th>tan</th></tr></thead>
        <tbody>${az.map((e,t)=>`<tr><td>${e.a}</td>${["sin","cos","tan"].map((n,a)=>`<td class="${n_.cover&&!O.has(`${t}-${a}`)?"hide revealable":""}" data-r="${t}" data-c="${a}">${e[n]}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>
      <div class="foot-hint"><span>记忆口径：sin 对边/斜边，cos 邻边/斜边，tan 对边/邻边。</span><span>\xb7</span><span>遮盖时点单个格子可揭示该格。</span></div>
    </section>`,document.getElementById("cover")?.addEventListener("click",()=>{n_.cover=!n_.cover,O.clear(),P()}),nZ.querySelectorAll("td[data-r]").forEach(e=>e.addEventListener("click",()=>{n_.cover&&e.classList.contains("hide")&&(O.add(`${e.dataset.r}-${e.dataset.c}`),P())}))})()):"overview"===T.type?function(e,t){if(n7("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 ${t.name}`,nZ.innerHTML=ap(e,t),!t.data){nZ.innerHTML=af(e,t,Error("缺少 data 字段"));return}n3(t.data).then(n=>{if(!am(e,t))return;let a=Array.isArray(n.sections)?n.sections:[],r=Array.isArray(n.numbers)?n.numbers:[];nZ.innerHTML=`<section class="page">
      ${au(e,t,`${a.length} 块要点 \xb7 ${r.length} 条数字清单`)}
      ${a.map(e=>`<div class="ov-group">
        <h4>${nQ(e.title||"")}</h4>
        ${(e.items||[]).map(e=>`<div class="ov-item">
          <button class="ov-btn"><span class="ov-t">${nQ(e.t||"")}</span><span class="ov-ref">${nQ(e.ref||"")}</span></button>
          <div class="ov-ex">${nQ(e.ex||"")}</div>
        </div>`).join("")}
      </div>`).join("")}
      ${r.length?`<div class="ov-group"><h4>数字清单</h4>${r.map(e=>`<div class="ov-item">
        <button class="ov-btn"><span class="ov-t"><b>${nQ(e.v||"")}</b> \xb7 ${nQ(e.k||"")}</span><span class="ov-ref">${nQ(e.ref||"")}</span></button>
        <div class="ov-ex">${nQ(e.ex||"")}</div>
      </div>`).join("")}</div>`:""}
    </section>`,nZ.querySelectorAll(".ov-btn").forEach(e=>e.addEventListener("click",()=>{e.closest(".ov-item")?.classList.toggle("open")}))}).catch(n=>{nZ.innerHTML=af(e,t,n)})}(I,T):"elements"===T.type?function(e,t){if(n7("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 ${t.name}`,nZ.innerHTML=ap(e,t),!t.data){nZ.innerHTML=af(e,t,Error("缺少 data 字段"));return}n3(t.data).then(n=>{if(!am(e,t))return;let a=[],r=new Set,i=0;(Array.isArray(n)?n:[]).forEach(e=>{let t=function(e){if(!e||"object"!=typeof e||"string"!=typeof e.id||"string"!=typeof e.symbol||"string"!=typeof e.name||!Number.isInteger(e.z))return null;let t=e.z,n=Array.isArray(e.config)?e.config.filter(e=>"number"==typeof e):void 0,a=e.ion,r=a&&"object"==typeof a&&"string"==typeof a.symbol&&"number"==typeof a.charge?{symbol:a.symbol,charge:a.charge,config:Array.isArray(a.config)?a.config.filter(e=>"number"==typeof e):void 0,outer:"number"==typeof a.outer?a.outer:void 0}:void 0;return{id:e.id,z:t,symbol:e.symbol,name:e.name,category:nY(e.category),period:"number"==typeof e.period||"string"==typeof e.period?e.period:void 0,group:"number"==typeof e.group||"string"==typeof e.group?e.group:void 0,groupName:nY(e.groupName),config:n,outer:"number"==typeof e.outer?e.outer:void 0,ion:r}}(e);!t||r.has(t.z)?i++:(r.add(t.z),a.push(t))}),a.sort((e,t)=>e.z-t.z);let s=e=>{let t=e.groupName||"";return t.includes("镧")?8:9*!!t.includes("锕")},l=()=>{let n=a.find(e=>e.z===n_.elZ)||null,r=new Set(n_.elReveal),o=a.map(e=>{if(s(e))return"";let t=Number(e.period)||0,a=Number(e.group)||0;if(!t||t<1||t>7||a<1||a>18)return"";let i=n_.elCover&&!r.has(e.z);return`<button class="pel${i?" covered":""}${n&&n.z===e.z?" on":""}" data-z="${e.z}" style="grid-row:${t+1};grid-column:${a+1}" title="${i?"点按揭示":`${e.z} ${e.symbol} ${e.name}`}">
          <small>${e.z}</small><b>${i?"?":nQ(e.symbol)}</b><span>${i?"点按揭示":nQ(e.name)}</span>
        </button>`}).join(""),c=a.filter(e=>s(e)).map(e=>{let t=s(e),a=4+(e.z-(8===t?57:89)),i=n_.elCover&&!r.has(e.z);return`<button class="pel small${i?" covered":""}${n&&n.z===e.z?" on":""}" data-z="${e.z}" style="grid-row:${8===t?9:10};grid-column:${a}" title="${i?"点按揭示":`${e.z} ${e.symbol} ${e.name}`}">
          <small>${e.z}</small><b>${i?"?":nQ(e.symbol)}</b><span>${i?"?":nQ(e.name)}</span>
        </button>`}).join(""),d=Array.from({length:18},(e,t)=>`<div class="pg-label" style="grid-row:1;grid-column:${t+2}">${t+1}</div>`).join(""),u=[1,2,3,4,5,6,7].map(e=>`<div class="pg-label" style="grid-row:${e+1};grid-column:1">${e}</div>`).join("");if(nZ.innerHTML=`<section class="page">
        ${au(e,t,`${a.length} 种元素 \xb7 标准周期表 \xb7 原子 / 离子结构`)}
        ${t.pending?`<div class="warn">${nQ(t.pending)}</div>`:""}
        ${i?`<div class="warn">已跳过 ${i} 条坏数据。</div>`:""}
        <div class="el-toolbar">
          <button class="btn ${n_.elCover?"":"btn-ghost"}" id="elCover">${n_.elCover?"结束遮挡 \xb7 显示全部":"遮挡背诵"}</button>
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
          <div class="el-modal" role="dialog" aria-modal="true" aria-label="${nQ(n.symbol)} 元素说明">
            <button class="el-close" id="elClose" aria-label="关闭">\xd7</button>
            <div class="el-modal-head">
              <div class="el-badge"><small>${n.z}</small><b>${nQ(n.symbol)}</b><span>${nQ(n.name)}</span></div>
              <div>
                <div class="subject-cn" style="font-size:22px">${nQ(n.symbol)} \xb7 ${nQ(n.name)}</div>
                <div class="sub">Z=${n.z} \xb7 ${nQ(n.category||"")} \xb7 第 ${nQ(n.period??"")} 周期 ${nQ(n.groupName||(n.group??""))}</div>
              </div>
            </div>
            <div class="el-modal-body">
              <div class="el-struct"><canvas class="atom-canvas" data-atom width="220" height="220" aria-label="${nQ(n.symbol)} 原子结构示意"></canvas><small>原子结构 \xb7 ${(n.config||[]).join(",")||"—"}</small></div>
              ${n.ion?`<div class="el-struct"><canvas class="atom-canvas" data-ion width="220" height="220" aria-label="${nQ(n.ion.symbol)} 离子结构示意"></canvas><small>${nQ(n.ion.symbol)} 离子结构 \xb7 ${(n.ion.config||[]).join(",")||"—"}</small></div>`:'<div class="el-struct none"><small>该元素无常见离子数据</small></div>'}
              <div class="el-info">
                <p><b>电子层</b>：${(n.config||[]).map((e,t)=>`第 ${t+1} 层 ${e}`).join(" \xb7 ")||"—"}</p>
                <p><b>最外层电子</b>：${null==n.outer?"—":n.outer}</p>
                <p><b>常见离子</b>：${n.ion?`${nQ(n.ion.symbol)}（${n.ion.charge>0?"+":""}${n.ion.charge}）${null==n.ion.outer?"":` \xb7 最外层 ${n.ion.outer}`}`:"—"}</p>
              </div>
            </div>
          </div>
        </div>`:""}
      </section>`,n){let e=nZ.querySelector("[data-atom]");e&&aZ(e,n.config||[],n.z);let t=nZ.querySelector("[data-ion]");t&&n.ion&&aZ(t,n.ion.config||[],n.z)}nZ.querySelectorAll("[data-z]").forEach(e=>e.addEventListener("click",()=>{let t=Number(e.dataset.z);if(n_.elCover&&!n_.elReveal.includes(t)){n_.elReveal.push(t),l();return}n_.elZ=t,l()})),document.getElementById("elCover")?.addEventListener("click",()=>{n_.elCover=!n_.elCover,n_.elReveal=[],n_.elZ=null,l()});let p=document.getElementById("elMask");p?.addEventListener("click",e=>{let t=e.target;(t===p||t.closest("#elClose"))&&(n_.elZ=null,l())})};l()}).catch(n=>{nZ.innerHTML=af(e,t,n)})}(I,T):"grouped-cards"===T.type?aw(I,T):"custom"===T.type?aU(I,T,""):ax(I,T)}let at=location.hash,an=!1;window.addEventListener("hashchange",()=>{let e=at,t=location.hash;if(!an&&/^#\/exam\/play/.test(e)&&t!==e&&tI&&tI.active()){history.replaceState(null,"",e),tI?.pause(),function(e){if(document.querySelector(".modal-mask"))return;let t=document.createElement("div");t.className="modal-mask",t.innerHTML=`<div class="modal">
    <h4>离开考测？</h4>
    <p>本轮尚未结算，退出后成绩作废。确认期间计时已暂停。</p>
    <div class="modal-actions">
      <button class="btn ghost" data-m="stay">继续答题</button>
      <button class="btn" data-m="leave">退出考测</button>
    </div>
  </div>`,document.body.appendChild(t),t.addEventListener("click",n=>{let a=n.target?.closest("[data-m]");a&&("stay"===a.dataset.m?(t.remove(),tI?.resume()):(t.remove(),an=!0,location.hash=e))})}(t);return}an=!1,at=t,tT(),ao(),n_.q="",n_.tab="all",n_.poemTab="text",n_.elZ=null,n_.elCover=!1,n_.elReveal=[],as=!1,ae()}),nn(),document.addEventListener("click",e=>{let t=e.target;if(t?.closest("[data-theme-toggle]")){na(function(e=nt()){return"auto"===e?"light":"light"===e?"dark":"auto"}()),location.hash.startsWith("#/practice")&&ae();return}let n=t?.closest(".topnav [data-nav]"),a=n?.dataset.nav;if("practice"===a)return void n1("#/practice");if("exam"===a)return void n1("#/exam");if("tasks"===a)return void n1("#/tasks");if(t?.closest(".avatar"))return void n1("#/profile");let r=t?.closest("[data-go]"),i=r?.dataset.go;if(r&&i){if(i.startsWith("#/exam")&&ex()){e.preventDefault(),alert("账户未通过审批或已被禁用，当前只允许练习。请联系 Manager 处理。");return}e.preventDefault(),n1(i)}});let aa=null,ar=null,ai=null,as=!1,al=null;function ao(){al&&(al(),al=null),aL()}function ac(){n7(""),document.title="Phirecy \xb7 主页",aa=null;let e=w(),t=x(),n=t.days.includes(v());nZ.innerHTML=`<section class="page home-page">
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
      <span>rks ${M().toFixed(2)} \xb7 <a href="#/guide" style="color:var(--accent)">使用指南</a></span>
    </div>
    ${n2()}
  </section>`}function ad(e){let t=document.getElementById("subDice"),n=document.getElementById("subDiceHint"),a=[];t?.addEventListener("click",()=>{let t=performance.now();for(;a.length&&t-a[0]>1e4;)a.shift();if(a.push(t),a.length>=10){a.length=0,n1("#/exam/random");return}let r=e();n&&r&&(n.textContent=`${r}（再点换一个；10 秒内连点 10 次 → 随机测试）`)})}function au(e,t,n="",a=""){let r=a?`<a href="#/practice/${e.id}/${t.id}">${nQ(t.name)}</a> / ${nQ(a)}`:nQ(t.name);return`<div class="page-head"><div>
    <div class="crumb"><a href="#/">主页</a> / <a href="#/practice/${e.id}">${nQ(e.name)}</a> / ${r}</div>
    <h1 class="title">${nQ(t.name)}${a?` \xb7 ${nQ(a)}`:""}</h1>
    <div class="sub">${nQ(n)}</div>
  </div></div>`}function ap(e,t,n=""){return`<section class="page">${au(e,t,"载入中…",n)}<div class="empty">正在读取数据…</div></section>`}function af(e,t,n,a=""){return`<section class="page">${au(e,t,"读取失败",a)}
    <div class="warn">数据加载失败：${nQ(nX(n))}</div>
    <a class="btn" href="#/practice/${e.id}">返回</a></section>`}function am(e,t,n=""){let a=`#/practice/${e.id}/${t.id}`+(n?`/${n}`:"");return decodeURIComponent(location.hash)===a}function ah(e){if(!e||"object"!=typeof e||"string"!=typeof e.id||!e.id)return null;if("string"==typeof e.word&&Array.isArray(e.targets)&&e.targets.length){let t=e.targets.map(e=>e&&"object"==typeof e?nY(e.pinyin):void 0).filter(e=>!!e).join(" / ");return t?{id:e.id,front:e.word,back:t,context:nY(e.context)||"",explain:"",tags:n0(e.tags),fp:nK([e.id,e.word,t])}:null}if("string"==typeof e.prompt&&null!=e.correct){let t=String(e.correct);return{id:e.id,front:e.prompt,back:t,context:nY(e.context)||nY(e.source)||"",explain:nY(e.explain)||"",tags:n0(e.tags),fp:nK([e.id,e.prompt,t])}}return null}async function av(e){if(!e.data)throw Error("知识点缺少 data 字段");let t=await n3(e.data),n=[],a=new Set,r=0;return(Array.isArray(t)?t:[]).forEach(e=>{let t=ah(e);!t||a.has(t.id)?r++:(a.add(t.id),n.push(t))}),{cards:n,bad:r}}function ab(e,t){return nV?.subjects.find(t=>t.id===e)?.knowledge.find(e=>e.id===t)?.data}function ag(e){return nV?.subjects.find(t=>t.id===e)?.knowledge.find(e=>"poems"===e.type)?.id}async function a$(e){let t=ag(e),n=t?ab(e,t):void 0;if(!n)return[];try{let e=await n3(n);return(Array.isArray(e)?e:[]).map(ak).filter(e=>!!e)}catch{return[]}}async function ay(e){let t=[];for(let[n,a]of[["content-words","实词"],["function-words","虚词"]]){let r=ab("语文",n);if(r)try{let n=await n3(r);(Array.isArray(n)?n:[]).forEach(n=>{let r=ah(n);r&&(r.tags[0]||"")===e&&t.push({kind:a,card:r})})}catch{}}return t}async function aw(e,t){let n;n7("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 ${t.name}`,nZ.innerHTML=ap(e,t);try{n=await av(t)}catch(n){nZ.innerHTML=af(e,t,n);return}if(!am(e,t))return;let a=new Map;n.cards.forEach(e=>{let t=e.tags[0]||"未分组";a.set(t,(a.get(t)||0)+1)});let r=Array.from(a.entries()).sort((e,t)=>t[1]-e[1]);nZ.innerHTML=`<section class="page">
    <div class="sel">
      <div class="sel-list">
        <div class="sel-head">
          <button class="back" data-go="#/practice/${e.id}" aria-label="返回学科">‹</button>
          <b>${nQ(t.name)}</b><span class="spacer"></span>
          <button class="dice" id="subDice" aria-label="本页随机">🎲</button>
        </div>
        ${n.bad?`<div class="warn">已跳过 ${n.bad} 条坏数据</div>`:""}
        ${r.map(([e,t],n)=>`
          <button class="mrow ${0===n?"on":""}" data-group="${nQ(e)}">
            <span>${nQ(e)}</span><span class="grade-none">${t} 条</span>
          </button>`).join("")}
      </div>
      <div class="sel-detail preview" id="preview"></div>
    </div>
    <div class="foot-hint"><span id="subDiceHint">先选篇目，再进入内容</span><span>\xb7</span><span>骰子：随机高亮一个篇目</span><span>\xb7</span><span>10 秒内连点 10 次 → 随机测试</span></div>
  </section>`;let i=r=>{let i=a.get(r)||0,s=n.cards.filter(e=>(e.tags[0]||"未分组")===r).slice(0,3).map(e=>e.front),l=document.getElementById("preview");l&&(l.innerHTML=`<h3>${nQ(r)}</h3>
      <div class="byline">${i} 条 \xb7 知识点「${nQ(t.name)}」</div>
      <div class="excerpt">${s.map(e=>nQ(e)).join(" / ")}</div>
      <div class="go-wrap"><button class="go2" data-go="#/practice/${e.id}/${t.id}/${encodeURIComponent(r)}">›</button></div>`)},s=e=>{nZ.querySelectorAll(".mrow").forEach(e=>e.classList.remove("on")),e.classList.add("on"),i(e.dataset.group||"")};nZ.querySelectorAll("[data-group]").forEach(e=>e.addEventListener("click",()=>s(e))),i(r[0]?.[0]||""),ad(()=>{let e=Array.from(nZ.querySelectorAll("[data-group]"));if(!e.length)return"没有可随机的篇目";let t=e[Math.floor(Math.random()*e.length)];return s(t),`已随机：${t.dataset.group||""}`})}async function ax(e,t,n=""){let a;n7("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 ${t.name}${n?` \xb7 ${n}`:""}`,nZ.innerHTML=ap(e,t,n);try{a=await av(t)}catch(a){nZ.innerHTML=af(e,t,a,n);return}if(!am(e,t,n))return;let r=a.cards,i=a.bad;if(n&&(r=r.filter(e=>(e.tags[0]||"")===n)),!r.length){nZ.innerHTML=`<section class="page">${au(e,t,"没有可用条目",n)}
      <div class="warn">该${n?"分组":"知识点"}没有可渲染的条目（坏数据 ${i} 条）。</div>
      <a class="btn" href="#/practice/${e.id}">返回</a></section>`;return}let s=()=>{let n=new Set(n5(e,t).map(e=>e.id)),a=n_.q.trim().toLowerCase(),i=r.filter(e=>("wrong"!==n_.tab||!!n.has(e.id))&&(!a||`${e.front} ${e.back} ${e.context}`.toLowerCase().includes(a))),s=document.getElementById("cardList");if(!s)return;let l="content-words"===t.id||"function-words"===t.id,o="pinyin"===t.id;s.innerHTML=i.map(a=>{let r=`${e.id}/${t.id}/${a.id}`,i=!n_.cover||nW.has(r);return`<article class="carditem${o?" pinyin-card":""}">
        <div class="body">
          <div class="front">${nQ(a.front)}</div>
          ${!o&&a.context?`<div class="context">${nQ(a.context)}</div>`:""}
          <div class="back ${i?"":"hidden"}" data-reveal="${nQ(r)}">${i?nQ(a.back):"点此显示"}</div>
          ${i&&a.explain?`<div class="explain">${nQ(a.explain)}</div>`:""}
          ${a.tags.length?`<div class="tags">${a.tags.map(e=>l?`<button class="chip chip-link" data-poem="${nQ(e)}" title="跳到该篇正文">${nQ(e)} →</button>`:`<span class="chip">${nQ(e)}</span>`).join("")}</div>`:""}
        </div>
        <button class="star ${n.has(a.id)?"on":""}" data-star="${nQ(a.id)}" title="加入 / 移出错题本">★</button>
      </article>`}).join("")||`<div class="empty">${"wrong"===n_.tab?"错题本还是空的：点卡片右侧的 ★ 加入。":"没有匹配的条目"}</div>`},l=()=>{nZ.innerHTML=`<section class="page">
      ${au(e,t,`${r.length} 条 \xb7 可遮盖 / 可筛选 / 错题本`,n)}
      ${i?`<div class="warn">已跳过 ${i} 条不符合 schema 的坏数据，其余条目不受影响。</div>`:""}
      <div class="toolbar">
        <input class="input" id="q" placeholder="筛选：关键词" value="${nQ(n_.q)}">
        <div class="seg">
          <button data-tab="all" class="${"all"===n_.tab?"on":""}">全部</button>
          <button data-tab="wrong" class="${"wrong"===n_.tab?"on":""}">错题本</button>
        </div>
        <button class="btn btn-ghost" id="cover">${n_.cover?"全部显示":"全部遮盖"}</button>
      </div>
      <div class="list" id="cardList"></div>
    </section>`,s();let a=document.getElementById("q");if(a){let e=()=>{n_.q=a.value,s()};a.addEventListener("input",e),a.addEventListener("change",e),a.addEventListener("compositionend",e)}nZ.querySelectorAll("[data-tab]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.tab;("all"===t||"wrong"===t)&&(n_.tab=t,l())})),document.getElementById("cover")?.addEventListener("click",()=>{n_.cover=!n_.cover,nW.clear(),l()}),document.getElementById("cardList")?.addEventListener("click",n=>{let a=n.target,i=a?.closest("[data-reveal]"),l=i?.dataset.reveal;if(i&&l){nW.add(l),s();return}let o=a?.closest("[data-poem]"),c=o?.dataset.poem;if(o&&c){let t=ag(e.id);if(!t)return;a$(e.id).then(n=>{let a=n.find(e=>e.title===c);a?location.hash=`#/practice/${e.id}/${t}/${a.id}`:o.textContent=`${c}（未收录正文）`});return}let d=a?.closest("[data-star]"),u=d?.dataset.star;if(d&&u){let n=r.find(e=>e.id===u);n&&(!function(e,t,n){let a=n4(),r=n6(e,t),i=n5(e,t),s=i.findIndex(e=>e.id===n.id);s>=0?i.splice(s,1):i.push({id:n.id,fp:n.fp}),a[r]=i;try{localStorage.setItem(nJ,JSON.stringify(a))}catch{}}(e,t,n),s())}})};l()}function ak(e){return e&&"object"==typeof e?"string"!=typeof e.id||"string"!=typeof e.title||"string"!=typeof e.file?null:{id:e.id,title:e.title,file:e.file,dynasty:nY(e.dynasty),author:nY(e.author),folder:nY(e.folder)}:null}async function aE(e,t){let n;if(n7("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 ${t.name}`,nZ.innerHTML=ap(e,t),!t.data){nZ.innerHTML=af(e,t,Error("缺少 data 字段"));return}try{n=await n3(t.data)}catch(n){nZ.innerHTML=af(e,t,n);return}if(decodeURIComponent(location.hash)!==`#/practice/${e.id}/${t.id}/poems`)return;let a=[],r=new Set,i=0;(Array.isArray(n)?n:[]).forEach(e=>{let t=ak(e);!t||r.has(t.id)?i++:(r.add(t.id),a.push(t))}),nZ.innerHTML=`<section class="page">
    <div class="sel">
      <div class="sel-list">
        <div class="sel-head">
          <button class="back" data-go="#/practice/${e.id}/${t.id}" aria-label="返回古诗文">‹</button>
          <b>${nQ(t.name)} \xb7 篇目</b><span class="spacer"></span>
          <button class="dice" id="subDice" aria-label="本页随机">🎲</button>
        </div>
        ${i?`<div class="warn">已跳过 ${i} 条坏索引</div>`:""}
        ${a.map((e,t)=>`
          <button class="mrow ${0===t?"on":""}" data-pid="${nQ(e.id)}">
            <span>${nQ(e.title)}</span><span class="grade-none">${nQ(e.dynasty||"")}</span>
          </button>`).join("")}
      </div>
      <div class="sel-detail preview" id="preview"></div>
    </div>
    <div class="foot-hint"><span id="subDiceHint">先选篇目，再进入正文</span><span>\xb7</span><span>骰子：随机高亮一个篇目</span><span>\xb7</span><span>10 秒内连点 10 次 → 随机测试</span></div>
  </section>`;let s=t.data.slice(0,t.data.lastIndexOf("/")+1),l=async n=>{let a=document.getElementById("preview");if(!a)return;a.dataset.pid=n.id;let r=`${n.dynasty||""}${n.dynasty&&n.author?" \xb7 ":""}${n.author||""}`,i=`#/practice/${e.id}/${t.id}/${encodeURIComponent(n.id)}`;a.innerHTML=`<h3>${nQ(n.title)}</h3><div class="byline">${nQ(r)}</div><div class="excerpt">载入中…</div>
      <div class="go-wrap"><button class="go2" data-go="${i}">›</button></div>`;let l="（无法读取正文）";try{l=((await n3(s+n.file)).lines||[]).map(e=>nQ(e.text)).join("\n")}catch{}a.dataset.pid===n.id&&(a.innerHTML=`<h3>${nQ(n.title)}</h3><div class="byline">${nQ(r)}</div><div class="excerpt">${l}</div>
      <div class="go-wrap"><button class="go2" data-go="${i}">›</button></div>`)},o=e=>{nZ.querySelectorAll(".mrow").forEach(e=>e.classList.remove("on")),e.classList.add("on");let t=a.find(t=>t.id===e.dataset.pid);t&&l(t)};nZ.querySelectorAll("[data-pid]").forEach(e=>e.addEventListener("click",()=>o(e))),a[0]&&l(a[0]),ad(()=>{let e=Array.from(nZ.querySelectorAll("[data-pid]"));if(!e.length)return"没有可随机的篇目";let t=e[Math.floor(Math.random()*e.length)];return o(t),`已随机：${t.querySelector("span")?.textContent||""}`})}let aS=/^[\s，。！？；：、“”‘’（）《》〈〉…—·,.!?;:"'()\[\]{}<>【】]$/;function aM(e){let t,n=/[A-Za-z0-9][A-Za-z0-9'_\-]*|[^A-Za-z0-9]/g,a=[];for(;null!==(t=n.exec(e));){let e=t[0];e&&!/[\s\n\r\t]/.test(e)&&a.push(e)}return a}function aL(){document.querySelectorAll(".qdock").forEach(e=>e.remove()),document.body.classList.remove("dock-open")}function aj(e,t,n,a="退出背诵"){var r;let i,s=0,l=[],o=[],c=-1,d=!1,u=-1,p=[],f=!1,m=(r=`
    <div class="recite-opts" id="reciteOpts"></div>
    <div class="recite-tools">
      <button class="btn btn-ghost" data-r="hint">提示</button>
      <button class="btn btn-ghost" data-r="del">删除</button>
      <button class="btn btn-ghost" data-r="retry">重试本句</button>
      <button class="btn btn-ghost" data-r="next">下一句</button>
      <button class="btn btn-ghost" data-r="all">重试整篇</button>
      <button class="btn" data-r="exit">${nQ(a)}</button>
    </div>
    <div class="recite-hint">1 / 2 / 3 选字 \xb7 Backspace 删除 \xb7 Enter 下一句 \xb7 ← → 切换句子</div>`,aL(),(i=document.createElement("div")).className="qdock",i.innerHTML=`<div class="qdock-inner">${r}</div>`,document.body.appendChild(i),document.body.classList.add("dock-open"),i),h=m.querySelector("#reciteOpts"),v=()=>{d=l.length>0&&!l.some((e,t)=>t>0&&"covered"===e.status)},b=e=>{for(let t=1;t<l.length;t++){let n=(e+t)%l.length;if(n>0&&"covered"===l[n].status)return n}return -1},g=()=>{if(f)return;e.innerHTML=`<div class="recite-progress">第 ${t.length?s+1:0} / ${t.length} 句</div>
      <div class="recite-sentence">${l.map((e,t)=>{let n="real"===e.status||"revealed"===e.status?e.text:"covered"===e.status?"":e.user;return`<span class="unit ${e.status}${t===c?" active":""}" data-u="${t}">${n?nQ(n):"&nbsp;"}</span>`}).join("")}</div>
      <div class="recite-tip">${d?"本句已完成：可重试本句或进入下一句":"点击格子定位 \xb7 再点当前格可直接显示（变黄）"}</div>`,(()=>{if(h){if(c<0||d){h.innerHTML="",u=-1;return}if(u!==c){let e=l[c].text;p=[e,...((e,n)=>{let a=new Set;t.forEach(t=>aM(t).forEach(t=>{aS.test(t)||t===e||a.add(t)})),l.forEach((t,r)=>{r===n||t.text===e||aS.test(t.text)||a.add(t.text)});let r=Array.from(a);for(let e=r.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[r[e],r[t]]=[r[t],r[e]]}let i=r.slice(0,2),s=["▔","◆","◇"],o=0;for(;i.length<2;)i.push(s[o++%s.length]);return i})(e,c)];for(let e=p.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[p[e],p[t]]=[p[t],p[e]]}u=c}h.innerHTML=p.map((e,t)=>`<button class="choice" data-o="${t}"><b>${t+1}</b><span>${nQ(e)}</span></button>`).join("")}})();let n=m.querySelector('[data-r="next"]');n&&(n.disabled=!(d&&s<t.length-1));let a=m.querySelector('[data-r="all"]');a&&(a.disabled=t.length<2)},$=()=>{l.forEach((e,t)=>{t>0&&"filled"===e.status&&(e.status=e.user===e.text?"correct":"wrong")}),g()},y=()=>{l=aM(t[s]||"").map((e,t)=>({text:e,user:"",status:0===t||aS.test(e)?"real":"covered"})),o=[],c=l.findIndex((e,t)=>t>0&&"covered"===e.status),d=!1,u=-1,g()},w=e=>{if(c<0||d)return;let t=l[c];t.user=p[e]||"",t.status="filled",o.includes(c)||o.push(c);let n=c;v(),c=d?-1:b(n),g(),d&&$()},x=e=>{!(e<=0)&&(l[e].status="revealed",l[e].user="",o.includes(e)||o.push(e),v(),c=d?-1:b(e),g(),d&&$())},k=()=>{for(;o.length;){let e=o.pop();if(e<=0)continue;let t=l[e];if("covered"!==t.status){t.status="covered",t.user="",c=e,d=!1,g();return}}},E=e=>{let n=s+e;n<0||n>=t.length||(s=n,y())},S=e=>{if(f)return;let t=e.target?.closest("[data-u]");if(!t)return;let n=Number(t.dataset.u);if(Number.isFinite(n)&&!(n<=0)){if(c===n&&"covered"===l[n].status)return void x(n);if("covered"===l[n].status){c=n,u=-1,g();return}l[n].status="covered",l[n].user="",o=o.filter(e=>e!==n),c=n,d=!1,u=-1,g()}},M=e=>{if(f)return;let t=e.target?.closest("[data-o]");t&&w(Number(t.dataset.o))},L=e=>{if(f)return;let t=e.target?.closest("[data-r]")?.dataset.r;t&&("hint"===t?c>0&&!d&&x(c):"del"===t?k():"retry"===t?y():"next"===t?d&&E(1):"all"===t?(s=0,y()):"exit"===t&&n())},j=e=>{if(f)return;let n=e.target;!(n&&/^(INPUT|TEXTAREA|SELECT)$/.test(n.tagName))&&("1"===e.key||"2"===e.key||"3"===e.key?c>=0&&!d&&(e.preventDefault(),w(Number(e.key)-1)):"Backspace"===e.key?(e.preventDefault(),k()):"Enter"===e.key?d&&s<t.length-1&&(e.preventDefault(),E(1)):"ArrowRight"===e.key?(e.preventDefault(),E(1)):"ArrowLeft"===e.key&&(e.preventDefault(),E(-1)))};return e.addEventListener("click",S),h&&h.addEventListener("click",M),m.addEventListener("click",L),document.addEventListener("keydown",j),y(),()=>{f||(f=!0,e.removeEventListener("click",S),h&&h.removeEventListener("click",M),m.removeEventListener("click",L),document.removeEventListener("keydown",j),m.remove(),document.body.classList.remove("dock-open"))}}async function aA(e,t,n){let a;if(n7("practice"),nZ.innerHTML=`<section class="page">${au(e,t,"载入中…")}<div class="empty">正在读取篇目…</div></section>`,!t.data){nZ.innerHTML=af(e,t,Error("缺少 data 字段"));return}try{let e=await n3(t.data),r=(Array.isArray(e)?e:[]).map(ak).filter(e=>!!e).find(e=>e.id===n);if(!r)throw Error("找不到该篇目");let i=t.data.slice(0,t.data.lastIndexOf("/")+1);a=await n3(i+r.file)}catch(n){nZ.innerHTML=af(e,t,n);return}let r=`#/practice/${e.id}/${t.id}/${n}`;if(decodeURIComponent(location.hash)!==r)return;n7("practice"),document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 ${t.name} \xb7 ${a.title||n}`;let i=a.title?await ay(a.title):[],s=(a.lines||[]).map(e=>String(e.text||"").trim()).filter(Boolean),l=()=>{ao();let r=n_.poemTab,o=as,c="";if("text"===r)c=(a.lines||[]).map(e=>`<span class="line">${nQ(e.text)}</span>`).join("");else if("pinyin"===r)c=(a.lines||[]).map(e=>{let t=Array.from(String(e.text||""));return`<span class="line">${t.map((t,n)=>`<span class="ch"><i>${nQ((e.pinyin||[])[n]||"")}</i><b class="${n_.cover?"cover":""}">${nQ(t)}</b></span>`).join("")}</span>`}).join("");else{let e="translation"===r?a.translation:"notes"===r?a.notes:a.appreciation;c=`<div class="note-block"><h4>${"translation"===r?"译文":"notes"===r?"注释":"赏析"}</h4><p>${nQ(e||"（暂无）")}</p></div>`}let d=i.length?`<details class="rel-block">
      <summary>本篇相关实词 / 虚词（${i.length}）</summary>
      ${i.map(({kind:e,card:t})=>`<div class="rel-word">
        <span class="rel-kind">${e}</span>
        <b>${nQ(t.front)}</b>
        <span>${nQ(t.back)}</span>
        ${t.context?`<i>${nQ(t.context)}</i>`:""}
      </div>`).join("")}
    </details>`:"";if(nZ.innerHTML=`<section class="page">
      <div class="crumb"><a href="#/">主页</a> / <a href="#/practice/${e.id}">${nQ(e.name)}</a> / <a href="#/practice/${e.id}/${t.id}">${nQ(t.name)}</a> / <a href="#/practice/${e.id}/${t.id}/poems">篇目</a> / ${nQ(a.title||n)}</div>
      ${o?"":`<div class="poem-tabs">
        ${[["text","原文"],["pinyin","注音"],["translation","译文"],["notes","注释"],["appreciation","赏析"]].map(([e,t])=>`<button data-tab="${e}" class="${r===e?"on":""}">${t}</button>`).join("")}
        ${"pinyin"===r?`<button id="cover">${n_.cover?"全部显示":"全部遮盖"}</button>`:""}
      </div>`}
      <div class="poem-body">
        <div class="poem-title">${nQ(a.title||"")}</div>
        <div class="poem-meta">${nQ(a.dynasty||"")}${a.dynasty&&a.author?" \xb7 ":""}${nQ(a.author||"")}</div>
        ${o?'<div class="reciter-host" id="reciterHost"></div>':`${c}${d}${a.source?`<div class="note-block"><h4>出处</h4><p>${nQ(a.source)}</p></div>`:""}`}
      </div>
      ${o?"":'<div class="recite-bar"><button class="btn" id="recite">逐字背诵（不限时）</button></div>'}
    </section>`,o){let e=document.getElementById("reciterHost");e&&(s.length?al=aj(e,s,()=>{as=!1,l()},"退出背诵"):e.innerHTML='<div class="empty">本篇暂无正文。</div>');return}nZ.querySelectorAll("[data-tab]").forEach(e=>e.addEventListener("click",()=>{let t=e.dataset.tab;("text"===t||"pinyin"===t||"translation"===t||"notes"===t||"appreciation"===t)&&(n_.poemTab=t,l())})),document.getElementById("cover")?.addEventListener("click",()=>{n_.cover=!n_.cover,l()}),document.getElementById("recite")?.addEventListener("click",()=>{as=!0,l()})};l()}let aI="phirecy.customtext.v1",aT="phirecy.customlib.v1";function aN(e,t){try{let n=JSON.parse(localStorage.getItem(aI)||"{}");null==t?delete n[e]:n[e]=t,localStorage.setItem(aI,JSON.stringify(n))}catch{}}function aH(){try{let e=JSON.parse(localStorage.getItem(aT)||"{}"),t=(Array.isArray(e.folders)?e.folders:[]).filter(e=>"string"==typeof e&&!!e.trim()).map(e=>e.trim()),n=[];return(Array.isArray(e.files)?e.files:[]).forEach(e=>{!e||"object"!=typeof e||"string"==typeof e.file&&e.file&&n.push({title:"string"==typeof e.title?e.title:e.file,file:e.file})}),{folders:[...new Set(t)],files:n}}catch{return{folders:[],files:[]}}}function aq(e){try{localStorage.setItem(aT,JSON.stringify(e))}catch{}}function aB(e){return e.trim().replace(/[\\/:*?"<>|]/g,"＿").replace(/\s+/g," ").slice(0,40).trim()}function aC(e,t){let n=e.map(e=>({name:e.name,files:[...e.files]})),a=e=>{let t=n.find(t=>t.name===e);return t||(t={name:e,files:[]},n.push(t)),t};return t.folders.forEach(a),t.files.forEach(e=>{let t=e.file.indexOf("/"),n=a(t>=0?e.file.slice(0,t):"");n.files.some(t=>t.file===e.file)||n.files.push(e)}),n}async function aD(e){let t=await fetch(encodeURI(e));if(!t.ok)throw Error(`读取失败（${t.status}）`);return t.text()}let aO=!1,aP=!1,aR="";async function aU(e,t,n){let a;if(n7("practice"),!t.data){nZ.innerHTML=af(e,t,Error("缺少 data 字段"));return}let r=t.data.slice(0,t.data.lastIndexOf("/")+1),i=[];try{var s;let e,n;e=(s=await n3(t.data))&&"object"==typeof s?s:{},n=[],(Array.isArray(e.groups)?e.groups:[]).forEach(e=>{if(!e||"object"!=typeof e)return;let t=[];(Array.isArray(e.files)?e.files:[]).forEach(e=>{!e||"object"!=typeof e||"string"==typeof e.file&&e.file&&t.push({title:"string"==typeof e.title?e.title:e.file,file:e.file})}),t.length&&n.push({name:"string"==typeof e.name?e.name:"",files:t})}),i=n}catch(n){nZ.innerHTML=af(e,t,n);return}let l=n?decodeURIComponent(n):"";if(aO=!1,aP=!1,aR="",!l){document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 ${t.name}`;let n=()=>{let a=aH(),r=aC(i,a),s=new Set(a.files.map(e=>e.file));nZ.innerHTML=`<section class="page">
        <div class="crumb"><a href="#/">主页</a> / <a href="#/practice/${e.id}">${nQ(e.name)}</a> / ${nQ(t.name)}</div>
        <div class="poem-title">${nQ(t.name)}</div>
        <div class="poem-meta">内置篇目来自 <code>bank/自定义背诵/</code>；新建与编辑保存在本机，不会改动原文件。</div>
        <div class="custom-lib">
          <div class="custom-lib-head">
            <div><b>本机篇目库</b><div class="muted">新建文件夹 / 文件后可直接练，内容随时可编辑。</div></div>
            <div class="actions" style="margin:0">
              <button class="btn btn-ghost" id="cfNewFolder">${aO?"收起":"新建文件夹"}</button>
              <button class="btn" id="cfNewFile">${aP?"收起":"新建文件"}</button>
            </div>
          </div>
          ${aO?`<div class="custom-new">
            <label>文件夹名称<input class="input" id="cfFolderName" maxlength="40" placeholder="如：新增篇目"></label>
            <div class="actions" style="justify-content:flex-start;margin-top:8px">
              <button class="btn" id="cfSaveFolder">创建文件夹</button>
            </div>
          </div>`:""}
          ${aP?`<div class="custom-new">
            <div class="custom-new-grid">
              <label>保存到<select class="input" id="cfFolder"><option value="">未分组</option>${r.filter(e=>e.name).map(e=>`<option value="${nQ(e.name)}">${nQ(e.name)}</option>`).join("")}</select></label>
              <label>标题<input class="input" id="cfTitle" maxlength="40" placeholder="如：将进酒"></label>
            </div>
            <label>正文<textarea class="input" id="cfText" rows="6" placeholder="每行一句；创建后仍可继续编辑"></textarea></label>
            <div class="actions" style="justify-content:flex-start;margin-top:8px">
              <button class="btn" id="cfSaveFile">创建并打开</button>
              <button class="btn ghost" id="cfCancelFile">取消</button>
            </div>
          </div>`:""}
          ${aR?`<div class="warn">${nQ(aR)}</div>`:""}
        </div>
        ${r.length?r.map(e=>`
          <div class="tagline" style="margin:12px 0 6px">${nQ(e.name||"未分组")}</div>
          ${e.files.length?e.files.map(e=>`<button class="mrow" data-cf="${nQ(e.file)}">
            <span>${nQ(e.title)}<small class="bestline">${nQ(e.file)}${s.has(e.file)?" \xb7 本机":""}</small></span>
            <i class="badge t-white">篇</i>
          </button>`).join(""):'<div class="empty" style="margin:4px 0">此文件夹还没有篇目。</div>'}`).join(""):'<div class="empty">还没有自定义背诵文件，点上方「新建文件夹」或「新建文件」开始。</div>'}
      </section>`,nZ.querySelectorAll("[data-cf]").forEach(n=>n.addEventListener("click",()=>{let a=n.dataset.cf||"";n1(`#/practice/${e.id}/${t.id}/${encodeURIComponent(a)}`)})),document.getElementById("cfNewFolder")?.addEventListener("click",()=>{aO=!aO,aP=!1,aR="",n()}),document.getElementById("cfNewFile")?.addEventListener("click",()=>{aP=!aP,aO=!1,aR="",n()}),document.getElementById("cfCancelFile")?.addEventListener("click",()=>{aP=!1,n()}),document.getElementById("cfSaveFolder")?.addEventListener("click",()=>{let e=aB(document.getElementById("cfFolderName")?.value||"");if(!e){aR='请填写文件夹名称（不能包含 \\ / : * ? " < > |）。',n();return}if(r.some(t=>t.name===e)){aR=`文件夹「${e}」已存在。`,n();return}let t=aH();t.folders.push(e),aq(t),aO=!1,aR=`已创建文件夹「${e}」。`,n()}),document.getElementById("cfSaveFile")?.addEventListener("click",()=>{let a=document.getElementById("cfFolder")?.value||"",r=aB(document.getElementById("cfTitle")?.value||"");if(!r){aR='请填写篇目标题（不能包含 \\ / : * ? " < > |）。',n();return}let s=document.getElementById("cfText")?.value||"",l=aH(),o=function(e,t,n){let a=e.replace(/\.txt$/i,"").trim()||"未命名",r=`${t?`${t}/`:""}${a}.txt`,i=2;for(;n.some(e=>e.file===r);)r=`${t?`${t}/`:""}${a}-${i}.txt`,i+=1;return r}(r,a,aC(i,l).flatMap(e=>e.files));l.files.push({title:r,file:o}),aq(l),aN(o,s),aP=!1,aR="",n1(`#/practice/${e.id}/${t.id}/${encodeURIComponent(o)}`)})};n();return}let o=aH(),c=aC(i,o).flatMap(e=>e.files),d=o.files.some(e=>e.file===l),u=c.find(e=>e.file===l);if(!u){nZ.innerHTML=af(e,t,Error("找不到该背诵文件"));return}let p=`#/practice/${e.id}/${t.id}/${encodeURIComponent(l)}`;if(location.hash!==p&&decodeURIComponent(location.hash)!==`#/practice/${e.id}/${t.id}/${l}`)return;let f=r+l,m=function(e){try{let t=JSON.parse(localStorage.getItem(aI)||"{}");return"string"==typeof t[e]?t[e]:null}catch{return null}}(l);if(null==m)try{a=await aD(f)}catch(n){nZ.innerHTML=af(e,t,n);return}else a=m;document.title=`Phirecy \xb7 练习 \xb7 ${e.name} \xb7 ${u.title}`;let h=()=>{ao();let n=(a.replace(/\r/g,"").match(/(?:[^。！？!?…\n]*[。！？!?…]+)|(?:[^。！？!?…\n]+)(?=\n|$)/g)||[]).map(e=>e.trim()).filter(Boolean);nZ.innerHTML=`<section class="page">
      <div class="crumb"><a href="#/">主页</a> / <a href="#/practice/${e.id}">${nQ(e.name)}</a> / <a href="#/practice/${e.id}/${t.id}">${nQ(t.name)}</a> / ${nQ(u.title)}</div>
      <div class="poem-body">
        <div class="poem-title">${nQ(u.title)}</div>
        <div class="poem-meta">${nQ(l)} \xb7 逐句背诵 \xb7 不限时${d?" \xb7 本机新建":""}</div>
        ${n.length?'<div class="reciter-host" id="reciterHost"></div>':'<div class="empty">文件为空。</div>'}
      </div>
      <details class="custom-editor">
        <summary>编辑文本（保存到本机${d?" \xb7 本机新建":""}；原文件：${nQ(l)}）</summary>
        <textarea id="customEdit" rows="8">${nQ(a)}</textarea>
        <div class="actions" style="justify-content:flex-start">
          <button class="btn" id="customApply">应用并保存</button>
          ${d?"":'<button class="btn ghost" id="customReload">从文件重载</button>'}
        </div>
      </details>
    </section>`;let r=document.getElementById("reciterHost");r&&n.length&&(al=aj(r,n,()=>{ao(),n1(`#/practice/${e.id}/${t.id}`)},"返回列表")),document.getElementById("customApply")?.addEventListener("click",()=>{let e=document.getElementById("customEdit");e&&(aN(l,a=e.value),h())}),document.getElementById("customReload")?.addEventListener("click",async()=>{aN(l,null);try{a=await aD(f)}catch{return}h()})};h()}let az=[{a:"0\xb0",sin:"0",cos:"1",tan:"0"},{a:"30\xb0",sin:"1/2",cos:"√3/2",tan:"√3/3"},{a:"45\xb0",sin:"√2/2",cos:"√2/2",tan:"1"},{a:"60\xb0",sin:"√3/2",cos:"1/2",tan:"√3"},{a:"90\xb0",sin:"1",cos:"0",tan:"不存在"},{a:"120\xb0",sin:"√3/2",cos:"-1/2",tan:"-√3"},{a:"135\xb0",sin:"√2/2",cos:"-√2/2",tan:"-1"},{a:"150\xb0",sin:"1/2",cos:"-√3/2",tan:"-√3/3"},{a:"180\xb0",sin:"0",cos:"-1",tan:"0"}],aF={nested:{name:"嵌套根式",en:"NESTED RADICAL",desc:"√(a \xb1 2√b) 化为 √m \xb1 √n，先找 m+n 与 mn"},sqrt:{name:"开平方根",en:"SQUARE ROOT",desc:"把 √n 化为最简根式 a√b（b 不含平方因子）"}};function aZ(e,t,n){let a,r=Math.min(window.devicePixelRatio||1,2),i=e.clientWidth||240,s=e.clientHeight||240;e.width=Math.round(i*r),e.height=Math.round(s*r);let l=e.getContext("2d");if(!l)return;l.setTransform(r,0,0,r,0,0),l.clearRect(0,0,i,s);let o=i/2,c=s/2,d={accent:(a=getComputedStyle(document.documentElement)).getPropertyValue("--accent").trim()||"#008888",line:a.getPropertyValue("--line").trim()||"#BFE3E3"},u=Math.min(i,s)/2-8;l.beginPath(),l.arc(o,c,15,0,2*Math.PI),l.fillStyle=d.accent,l.fill(),l.fillStyle="#fff",l.font=`700 ${n>99?10:12}px system-ui, sans-serif`,l.textAlign="center",l.textBaseline="middle",l.fillText(String(n),o,c+.5);let p=t.length;if(!p)return;let f=(u-15-10)/p;t.forEach((e,t)=>{let n=25+f*(t+1);l.beginPath(),l.arc(o,c,n,0,2*Math.PI),l.strokeStyle=d.line,l.lineWidth=1.5,l.stroke();for(let t=0;t<e;t++){let a=-Math.PI/2+2*Math.PI*t/e;l.beginPath(),l.arc(o+Math.cos(a)*n,c+Math.sin(a)*n,e>20?2:2.6,0,2*Math.PI),l.fillStyle=d.accent,l.fill()}})}ej(),function(e){if("function"!=typeof matchMedia)return;let t=matchMedia("(prefers-color-scheme: dark)");"function"==typeof t.addEventListener&&t.addEventListener("change",()=>{"auto"===nt()&&(nn("auto"),e())})}(()=>{location.hash.startsWith("#/practice")&&ae()}),"serviceWorker"in navigator&&/^https?:$/.test(location.protocol)&&window.addEventListener("load",()=>{navigator.serviceWorker.register(new URL("sw.js",document.baseURI)).catch(()=>{})}),n3("bank/manifest.json").then(e=>{if(!e||!Array.isArray(e.subjects)||!e.subjects.length)throw Error("清单缺少 subjects");nV=e,k(),N(),ek(),ae()}).catch(e=>{nZ.innerHTML=`<section class="page"><div class="warn">清单读取失败：${nQ(nX(e))}</div>${n2()}</section>`}),function(){if(!tW&&(tW=!0,"web"!==(tz=t_()))){let e;if("electron"===tz&&(e=window.phirecyUpdate)&&(e.onState(e=>{let t=t0(e);t&&t2(t)}),e.getState().then(e=>{let t=t0(e);t&&t2(t)}).catch(()=>{})),"android"===tz&&window.PhirecyAndroidUpdate){let e=t0(window.PhirecyAndroidUpdate.getState());e&&t2(e)}window.setTimeout(()=>{t4().catch(()=>{})},2500)}}()})();