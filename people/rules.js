// Rules for a new person's file (people/<name>.json). Used by newperson.html (the form) and tools/check-people.mjs (the checker), so both always agree.
// PersonRules.check(person, ctx) -> {errors:[[where,text]], warnings:[[where,text]]}; where = "who" or a topic name. ctx = {topics, families, names}
(function(g){
const ERAS={A:"Before 1900",H:"1900 to 2005",M:"Since 2005"};
const BASIS={own:"Their own words",signed:"A statement of faith they wrote or signed",others:"Someone else describing their view"};
const KINDS={web:"Web page or PDF",book:"Printed book",media:"Video or audio"};
const BLANK={held:"No single view",na:"Doesn't apply",nf:"Searched, not found"};
const STATUS={m:"Member or leader",p:"Partial ties",l:"Left",b:"Background"};
const str=x=>typeof x==="string"?x.replace(/\s+/g," ").trim():"";
const words=s=>str(s).split(" ").filter(w=>/[\p{L}\p{N}]/u.test(w)).length;
const key=n=>str(n).normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const link=u=>{try{const x=new URL(u);return !/["\s]/.test(u)&&/^https?:$/.test(x.protocol)&&/\.[a-z][a-z0-9-]*$/i.test(x.hostname)&&!x.username&&!x.password?x:null}catch(e){return null}};
const NOT_SOURCE=/(^|\.)(chatgpt\.com|openai\.com|claude\.ai|gemini\.google\.com|perplexity\.ai|copilot\.microsoft\.com|bing\.com|duckduckgo\.com)$/;
const isSearch=x=>NOT_SOURCE.test(x.hostname)||/(^|\.)google\.[a-z.]+$/.test(x.hostname)&&x.pathname.startsWith("/search");
// sites that turn GitHub's checker away, so someone has to look at the page and tick that they did
const BLOCKED=/(^|\.)(substack\.com|blogspot\.com|christianpost\.com|thingsabove\.us)$/,blocked=u=>{const x=link(str(u));return !!x&&BLOCKED.test(x.hostname)};
function check(p,ctx){const errors=[],warnings=[],E=(w,t)=>errors.push([w,t]),W=(w,t)=>warnings.push([w,t]);
  if(!p||typeof p!=="object"||Array.isArray(p)){E("who","This isn't a person file.");return {errors,warnings}}
  if(/[<>]/.test(JSON.stringify(p)))E("who","Remove any < or > signs from the text.");
  const long=(v,n,l)=>{if(str(v).length>n)E("who",`${l} is too long (keep it under ${n} letters).`)};
  const name=str(p.name);if(name.split(" ").length<2&&name.length<4)E("who","Add their full name.");long(name,80,"The name");
  if(name&&!key(name))E("who","The name needs some letters from A to Z.");
  if((ctx.names||[]).some(n=>key(n)===key(name)))E("who",`${name} is already in the app.`);
  const ends=n=>{const w=key(n).split("-");return w.length>1?w[0]+" "+w[w.length-1]:""},like=(ctx.names||[]).filter(n=>key(n)!==key(name)&&ends(n)&&ends(n)===ends(name));
  if(like.length)W("who",`${like.join(" and ")} ${like.length>1?"are":"is"} already in the app with a similar name. Make sure this is someone else.`);
  const eras=Array.isArray(p.eras)?p.eras:[];if(!eras.length||eras.some(e=>!ERAS[e]))E("who","Tick when they lived or taught.");
  if(!str(p.known))E("who","Say who they are in a sentence.");long(p.known,500,"Who they are");long(p.church,160,"Church or role");long(p.life,80,"Dates");
  if(!Array.isArray(p.tradition)||!p.tradition.some(str))E("who","Add at least one tradition (e.g. Baptist).");
  else if(p.tradition.length>5||p.tradition.some(t=>typeof t!=="string"||t.length>40))E("who","Use up to five short traditions.");
  long(p.studied,200,"Studied at");if(p.books!==undefined&&(!Array.isArray(p.books)||p.books.length>10||p.books.some(b=>typeof b!=="string"||b.length>140)))E("who","List up to ten books, one on each line.");
  // someone's own page backs up who they are; Wikipedia is only a cross-check
  const ab=str(p.about)?link(str(p.about)):null;if(!ab)E("who","Add a link to their own page (their website, church or school).");
  else if(/(^|\.)(wikipedia|wikidata|wikimedia)\.org$/.test(ab.hostname))E("who","Wikipedia is only a cross-check. Link their own page, or their church's or school's.");
  else if(isSearch(ab))E("who","That's a search or AI chat page. Link their own page.");
  else if(blocked(p.about)&&p.aboutSeen!==true)E("who","GitHub can't open their page's site. Look at it yourself, then tick \"This page says who they are\".");
  if(str(p.about2)){const a2=link(str(p.about2));if(!a2)E("who","The second page's link doesn't look right. Start with https://");
    else if(/(^|\.)(wikipedia|wikidata|wikimedia)\.org$/.test(a2.hostname)||isSearch(a2))E("who","The second page can't be Wikipedia, a search or an AI chat.");
    else if(ab&&a2.href===ab.href)E("who","The second page is the same as the first.")}
  if(p.wiki&&!(link(p.wiki)&&/^https:\/\/[a-z-]+\.wikipedia\.org\/wiki\//.test(p.wiki)))E("who","The Wikipedia link doesn't look right.");
  if(p.beforeReformation&&!eras.includes("A"))E("who","Someone from before the Reformation needs \"Before 1900\" ticked.");
  if(p.family){if(!(ctx.families||[]).some(f=>f.id===p.family.id))E("who","That church family isn't in the app.");if(!STATUS[p.family.status])E("who","Say how they relate to that church family.")}
  if(!["yes","no","unsure"].includes(p.christian))E("who","Answer whether they say they're a Christian.");
  else if(p.christian!=="yes")W("who",p.christian==="no"?"Not a professing Christian. Decide whether they belong here or under Scholars.":"It isn't clear whether they're a professing Christian.");
  const views=p.views&&typeof p.views==="object"&&!Array.isArray(p.views)?p.views:{};let placed=0;
  Object.entries(views).forEach(([t,v])=>{const T=ctx.topics.find(x=>x.name===t);if(!T){E(t,"This topic isn't in the app.");return}
    if(!v||typeof v!=="object"){E(t,"Nothing was filled in.");return}
    if(v.blank){if(typeof v.blank!=="string"||!Object.hasOwn(BLANK,v.blank))E(t,"Choose a view or a reason.");if(!str(v.note))E(t,v.blank==="nf"?"Say where you looked.":"Say why in a short note.")}
    else{placed++;if(!T.opts.some(o=>o.n===v.pick))E(t,"Choose one of the listed views.");if(!BASIS[v.basis])E(t,"Say whose words these are.")}
    if(str(v.note).length>300)E(t,"Keep the note under 300 letters.");
    const S=Array.isArray(v.sources)?v.sources:[];if(!S.length&&!v.blank)E(t,"Add a source.");if(S.length>4)E(t,"Use up to four sources.");
    const seen=new Set();S.slice(0,4).forEach((s,i)=>{const n=S.length>1?`Source ${i+1}: `:"";if(!s||!KINDS[s.kind]){E(t,n+"say what kind of source it is.");return}
      if(!str(s.title))E(t,n+"add a title.");else if(str(s.title).length>140)E(t,n+"shorten the title.");
      const q=words(s.quote);if(q<5)E(t,n+"copy at least five of the exact words.");else if(q>70)E(t,n+"shorten the quote to 70 words or fewer.");
      const u=str(s.url)?link(s.url):null;
      if(s.kind!=="book"||str(s.url)){if(!u)E(t,n+"add the full link, starting with https://");else{
        if(isSearch(u))E(t,n+"that's a search or AI chat page. Link the page where the words appear.");
        else if(/(^|\.)wikipedia\.org$/.test(u.hostname))E(t,n+"Wikipedia can't be a source. Link the page it quotes.");
        if(seen.has(u.href))E(t,n+"the same link is used twice.");seen.add(u.href);
        if(s.kind==="web"&&blocked(s.url)&&s.seen!==true)E(t,n+"GitHub can't open this site. Check the words are on the page, then tick \"I saw these words on the page\".")}}
      if(s.kind!=="web"){if(!str(s.where))E(t,n+(s.kind==="book"?"add the page number or chapter.":"add the time in the recording (e.g. 12:40)."));
        if(s.seen!==true)E(t,n+"tick that you checked the words yourself. This kind can't be checked automatically.")}})});
  if(!placed)E("who","Add at least one view with a source.");else if(placed<3)W("who",`Only ${placed} view${placed>1?"s":""}. People on the wheel usually need three or more.`);
  return {errors,warnings}}
// the note shown in the app: the words themselves first, so it can't drift from the source
function note(v){const q=str(((v.sources||[])[0]||{}).quote).replace(/^["'“‘]+|["'”’]+$/g,""),n=str(v.note);
  if(v.blank)return [n,q&&`'${q}'`].filter(Boolean).join(" ");
  return (v.basis==="signed"?"(inferred) From a statement of faith they wrote or signed: ":v.basis==="others"?"As others describe it: ":"")+`'${q}'`+(n?(/[.!?…]$/.test(q)?" ":". ")+n:"")}
g.PersonRules={blocked,ERAS,BASIS,BLANK,KINDS,STATUS,str,words,key,link,check,note};
})(globalThis);
