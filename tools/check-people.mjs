#!/usr/bin/env node
// Checks people/*.json: opens every web link and confirms the quoted words are on the page, then builds data/newpeople.js.
//   node tools/check-people.mjs people/jane-doe.json     check one file (no arguments = every file)
//   node tools/check-people.mjs --build                  rebuild data/newpeople.js without opening links
// Options: --report FILE (plain-language result). Exit code 1 = something needs fixing. No packages needed; PDFs need pdftotext.
import fs from "node:fs";import path from "node:path";import vm from "node:vm";import {execFileSync} from "node:child_process";import {fileURLToPath} from "node:url";
import "../people/rules.js";
const R=globalThis.PersonRules,ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),".."),at=(...p)=>path.join(ROOT,...p);
const HEAD="// Decision Wheel data: people added with the form (newperson.html). Built from people/*.json by tools/check-people.mjs, so don't edit this file by hand.\n";
export function appData(){const c={};vm.createContext(c);
  vm.runInContext(["topics","people","churches"].map(f=>fs.readFileSync(at("data",f+".js"),"utf8")).join("\n")+"\n;this.D={topics:TOPICS,families:CHURCHES.map(f=>({id:f.id,n:f.n})),names:PEOPLE.filter(p=>!p.user).map(p=>p.name)}",c);
  return JSON.parse(JSON.stringify(c.D))}
// ---- text matching ----
const ENT={amp:"&",lt:"<",gt:">",quot:'"',apos:"'",nbsp:" ",rsquo:"'",lsquo:"'",rdquo:'"',ldquo:'"',ndash:"-",mdash:"-",hellip:"...",shy:""};
const cp=n=>{try{return String.fromCodePoint(n)}catch(e){return " "}};
const decode=s=>s.replace(/&#x([0-9a-f]{1,6});/gi,(_,h)=>cp(parseInt(h,16))).replace(/&#(\d{1,7});/g,(_,d)=>cp(+d)).replace(/&([a-z]+);/gi,(m,n)=>ENT[n.toLowerCase()]??m);
export const norm=s=>s.normalize("NFKD").replace(/[\u0300-\u036f\u00ad\u200b-\u200d\ufeff]/g,"").toLowerCase().replace(/['’‘ʼ]/g,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();
export function pageText(html){const x=html.replace(/<!--[\s\S]*?-->/g," ").replace(/<(script|style|noscript|svg)\b[\s\S]*?<\/\1\s*>/gi," ").replace(/<sup\b[\s\S]*?<\/sup\s*>/gi," ");
  // tags become spaces in one copy and vanish in the other, so words split by a tag still match
  return [decode(x.replace(/<[^>]+>/g," ")),decode(x.replace(/<\/?(p|div|br|li|h\d|td|tr|blockquote|section|article)\b[^>]*>/gi," ").replace(/<[^>]+>/g,""))]}
// a quote may skip words with "..." or change one with [brackets]; every remaining part must be there, in order
export function findQuote(texts,quote){const parts=quote.split(/\.\.\.|…|\[[^\]]*\]/).map(norm).filter(Boolean);if(!parts.length)return false;
  if(parts.reduce((a,b)=>a+b.split(" ").length,0)<5)return false;
  return texts.some(t=>{const n=" "+norm(t)+" ";let i=0;return parts.every(p=>{const j=n.indexOf(" "+p+" ",i);if(j<0)return false;i=j+p.length+1;return true})})}
export function nearest(text,quote){const T=text.replace(/\s+/g," ").trim().split(" "),Q=norm(quote).split(" "),want=new Set(Q),L=Q.length;let best=0,b=-1,n=T.map(norm),cnt=new Map(),hit=0;
  const add=w=>{if(want.has(w)){const c=(cnt.get(w)||0)+1;cnt.set(w,c);if(c===1)hit++}},del=w=>{if(want.has(w)){const c=cnt.get(w)-1;cnt.set(w,c);if(!c)hit--}};
  for(let i=0;i<n.length;i++){add(n[i]);if(i>=L)del(n[i-L]);if(hit>best){best=hit;b=Math.max(0,i-L+1)}}
  return best/want.size>=.6?T.slice(b,b+L+2).join(" "):null}
// ---- fetching ----
const UA="Mozilla/5.0 (compatible; quote-checker)",MAX=2e7;
async function get(url){for(let k=0;k<2;k++){try{const r=await fetch(url,{headers:{"user-agent":UA,accept:"text/html,application/pdf,*/*"},redirect:"follow",signal:AbortSignal.timeout(20000)});
    if(!r.ok){if(k||r.status<500)return {why:`the site answered "${r.status}"`};continue}
    const buf=Buffer.from(await r.arrayBuffer());if(buf.length>MAX)return {why:"the file is very large"};
    if(buf.subarray(0,5).toString()==="%PDF-"){try{return {texts:[execFileSync("pdftotext",["-","-"],{input:buf,maxBuffer:MAX,timeout:20000,stdio:["pipe","pipe","ignore"]}).toString()]}}catch(e){return {why:"the PDF couldn't be read"}}}
    const cs=/charset=["']?([\w-]+)/i.exec(r.headers.get("content-type")||"")||/<meta[^>]+charset=["']?([\w-]+)/i.exec(buf.subarray(0,3000).toString("latin1"));let html;
    try{html=new TextDecoder(cs?cs[1]:"utf-8").decode(buf)}catch(e){html=buf.toString()}
    return {texts:pageText(html)}}catch(e){if(k)return {why:e.name==="TimeoutError"?"the site didn't answer in time":"the site couldn't be reached"}}}}
const enough=g=>g.texts&&norm(g.texts[0]).length>400;
const cache=new Map(),page=u=>{if(!cache.has(u))cache.set(u,(async()=>{const a=await get(u);if(enough(a))return a;
  const w=await get("https://web.archive.org/web/2id_/"+u);return enough(w)?{...w,archived:true}:{why:a.why||"the page has almost no readable text"}})());return cache.get(u)};
// -> {ok, how, detail}
export async function checkSource(s,name){
  if(s.kind!=="web")return {ok:true,how:"hand"};
  const g=await page(s.url);
  if(!g.texts)return s.seen===true?{ok:true,how:"hand",detail:g.why}:{ok:false,detail:`Couldn't open the page (${g.why}). Open it yourself: if the words are there, tick "I saw these words on the page".`};
  if(!findQuote(g.texts,s.quote)){const near=nearest(g.texts[0],s.quote);return {ok:false,detail:"The page opened, but those exact words aren't on it."+(near?` The closest text is: "${near}"`:"")}}
  const last=norm(name).split(" ").pop();return {ok:true,how:g.archived?"archive":"page",detail:norm(g.texts[0]).includes(last)?"":"Their name isn't on this page, so make sure it's really them."}}
// their own page must name them; facts it doesn't mention are listed so they can be checked by hand
export async function checkAbout(p){const g=await page(p.about),two=R.str(p.about2),g2=two?await page(two):null;if(!g.texts&&!(g2&&g2.texts))return p.aboutSeen===true?{ok:true,how:"hand",detail:g.why,not:[]}:{ok:false,detail:`Couldn't open their page (${g.why}). Open it yourself: if it says who they are, tick "This page says who they are".`};
  const pad=x=>x.texts.map(t=>" "+norm(t)+" "),n=norm(p.name).split(" "),names=T=>T.some(t=>t.includes(` ${n[n.length-1]} `)&&(n[0].length<2||t.includes(" "+n[0])));let T=g.texts?pad(g):[],also=g.texts?"":`Only the second page was used, because the first couldn't be opened (${g.why}).`;if(g.texts&&!names(T))return {ok:false,detail:"Their name isn't on that page."};
  if(g2&&g2.texts){const U=pad(g2);if(!names(U))return {ok:false,detail:"Their name isn't on the second page."};T=T.concat(U);also=also||"The second page names them too."}else if(g2)also=`The second page couldn't be opened (${g2.why}), so it wasn't used.`;
  const has=x=>T.some(t=>t.includes(" "+norm(x)+" ")),bare=x=>x.replace(/^.*\b(?:at|of) (?=[A-Z])/,"");
  const facts=[...(R.str(p.life).match(/\d{3,4}/g)||[]).map(y=>["Dates",y]),...R.str(p.studied).split(";").map(x=>["Studied at",x.replace(/\(.*?\)/g,"").trim()]),...(has(bare(R.str(p.church)))?[bare(R.str(p.church))]:R.str(p.church).split(/[,;()]/).map(x=>x.trim()).filter(Boolean).map(x=>has(x)?x:bare(x))).map(x=>["Church or role",x])].filter(x=>x[1]);
  return {ok:true,also,not:facts.filter(x=>!has(x[1])).map(x=>x.join(": ")),yes:facts.filter(x=>has(x[1])).map(x=>x.join(": "))}}
// ---- files ----
export const files=()=>fs.existsSync(at("people"))?fs.readdirSync(at("people")).filter(f=>f.endsWith(".json")).sort():[];
export function build(list,D){const out=list.map(p=>{const views={},blanks={};
    Object.entries(p.views||{}).forEach(([t,v])=>{const i=D.topics.findIndex(x=>x.name===t),S=v.sources||[],ref=x=>R.str(x.title)+(x.where?`, ${R.str(x.where)}`:""),s=S.filter(x=>R.str(x.url)).map(x=>[ref(x),R.str(x.url)]),
        books=S.filter(x=>!R.str(x.url)).map(ref),n=R.note(v)+(books.length?` (${books.join("; ")})`:""); // a printed book has no link, so it's named in the note
      if(v.blank)blanks[i]=[v.blank,n,s];else views[i]={c:D.topics[i].opts.findIndex(o=>o.n===v.pick),n,s,k:S.length}});
    return {name:R.str(p.name),trad:p.tradition.map(R.str).filter(Boolean),church:R.str(p.church),life:R.str(p.life),known:R.str(p.known),eras:p.eras,...(p.beforeReformation?{old:true}:{}),about:R.str(p.about),...(R.str(p.about2)?{about2:R.str(p.about2)}:{}),...(p.wiki?{wiki:p.wiki}:{}),...(R.str(p.studied)?{studied:R.str(p.studied)}:{}),...(p.books&&p.books.length?{books:p.books.map(R.str).filter(Boolean)}:{}),...(p.family?{family:[p.family.id,p.family.status,R.str(p.family.note)]}:{}),views,blanks}});
  return HEAD+"const NEWPEOPLE=["+out.map(p=>"\n "+JSON.stringify(p).replace(/</g,"\\u003c").replace(/\u2028|\u2029/g," ")).join(",")+"\n];\n"}
// text from a file goes into a GitHub comment, so switch off mentions, links and formatting
const md=s=>String(s).replace(/[\r\n]+/g," ").replace(/@/g,"@\u200b").replace(/[\\`*_[\]<>|#]/g,c=>"\\"+c);
async function main(){const a=process.argv.slice(2),ri=a.indexOf("--report"),rep=ri>=0?a.splice(ri,2)[1]:null,onlyBuild=a.includes("--build"),pick=a.filter(x=>!x.startsWith("--")).map(x=>path.basename(x));
  const D=appData(),all=files(),bad=[],list=[],L=[];let fails=0;
  for(const f of all){let p;try{p=JSON.parse(fs.readFileSync(at("people",f),"utf8"))}catch(e){bad.push(f);if(!pick.length||pick.includes(f)){L.push(`### ❌ ${md(f)}`,"This file can't be read. Copy it again from the form.","");fails++}continue}
    const c=R.check(p,{...D,names:[...D.names,...list.map(x=>x.name)]});
    if(f!==R.key(p.name)+".json")c.errors.push(["who",`Name the file ${R.key(p.name)}.json`]);
    if(c.errors.length)bad.push(f);else list.push(p);
    if(onlyBuild&&!c.errors.length||pick.length&&!pick.includes(f)&&!c.errors.length)continue;
    const rows=[];let n=0,no=c.errors.length;if(!onlyBuild&&!no){const a=await checkAbout(p);if(!a.ok)no++;rows.push(`- ${!a.ok?"❌":a.how==="hand"?"✋":"✅"} **Their own page:** ${!a.ok?md(a.detail):a.how==="hand"?"Not checked automatically. You ticked that it says who they are.":"names them"+(a.yes.length?" and confirms "+md(a.yes.join("; ")):"")+"."}${a.also?" "+md(a.also):""}`,...(a.not||[]).map(x=>`- ⚠️ Not on ${R.str(p.about2)?"either page":"their own page"}, so check it or take it out: ${md(x)}`))}
    if(!onlyBuild&&!c.errors.length)for(const [t,v] of Object.entries(p.views||{})){const S=await Promise.all((v.sources||[]).map(s=>checkSource(s,p.name)));
      S.forEach((r,i)=>{n++;if(!r.ok)no++;const s=v.sources[i];
        rows.push(`- ${!r.ok?"❌":r.how==="hand"?"✋":r.detail?"⚠️":"✅"} **${md(t)}: ${md(v.pick||R.BLANK[v.blank])}** (${md(s.title)}). ${!r.ok?md(r.detail):r.how==="hand"?"Not checked automatically"+(r.detail?` (${md(r.detail)})`:"")+". You ticked that you saw the words yourself.":(r.how==="archive"?"The words are on a saved copy of the page. ":"The words are on the page. ")+md(r.detail)}`)})}
    fails+=no?1:0;L.push(`### ${no?"❌":"✅"} ${md(p.name||f)}`,no?"Not ready yet. Fix the ❌ lines, then save the file again.":`Ready: ${n} source${n===1?"":"s"} checked.`,"",...c.errors.map(([w,t])=>`- ❌ ${w==="who"?"":`**${md(w)}:** `}${md(t)}`),...rows,...c.warnings.map(([w,t])=>`- ⚠️ ${w==="who"?"":`**${md(w)}:** `}${md(t)}`),"")}
  if(!bad.length&&!fails){const t=build(list,D),o=at("data","newpeople.js"),same=fs.existsSync(o)&&fs.readFileSync(o,"utf8")===t;if(!same)fs.writeFileSync(o,t);L.push(same?"The app's data is already up to date.":"The app's data has been built.")}
  else if(!fails)L.push("The app's data wasn't built, because another person's file has a problem."),fails++;
  L.push("","This only confirms the words are really there. Check for yourself that they mean the view you chose.");
  const text=L.join("\n")+"\n";if(rep)fs.writeFileSync(rep,text);console.log(text);process.exitCode=fails?1:0}
if(process.argv[1]&&fs.realpathSync(process.argv[1])===fileURLToPath(import.meta.url))await main();
