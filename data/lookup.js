// Decision Wheel: finds a person from just a name, then gathers base facts (dates, church, schools, books). Free sources only: Wikipedia, Wikidata, Open Library.
// Used by "Add a person" in index.html and by newperson.html. These facts say who someone is. Views always need their own quote and link.
const PersonLookup=(()=>{
const WP="https://en.wikipedia.org/w/api.php?format=json&origin=*&",WD="https://www.wikidata.org/w/api.php?format=json&origin=*&",OL="https://openlibrary.org/",enc=encodeURIComponent;
const key=n=>String(n||"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// null = that source couldn't be reached; the others still count
async function get(url,max=20000){const end=Date.now()+max;for(const pause of [1500,4000,0]){const left=end-Date.now();if(left<300)return null;try{const r=await fetch(url,{signal:AbortSignal.timeout(Math.min(12000,left))});if(r.ok)return await r.json();if(r.status!==429&&r.status<500)return null}catch(e){}if(pause)await wait(Math.min(pause,Math.max(0,end-Date.now())))}return null}
const LIB=9000; // Open Library is often slow or down, so don't wait long for it
const vals=(e,p)=>{const c=((e.claims||{})[p]||[]).filter(x=>x.rank!=="deprecated"&&x.mainsnak.datavalue),best=c.filter(x=>x.rank==="preferred");return (best.length?best:c).map(x=>x.mainsnak.datavalue.value)};
const year=v=>{const m=v&&/^([+-])0*(\d+)-/.exec(v.time||"");return m&&m[1]==="+"?{y:+m[2],about:v.precision<9}:null},show=d=>d?(d.about?"c. ":"")+d.y:"";
const lifeOf=(b,d,dead)=>b&&d?`${show(b)}–${show(d)}`:b?(dead?"born ":"b. ")+show(b):d?"d. "+show(d):"";
// A before 1900, H 1900 to 2005, M since 2005
function eras(b,d){if(d&&d<1900)return["A"];if(b&&b<1870)return["A","H"];if(b&&b<1955)return d&&d<2005?["H"]:["H","M"];return["M"]}
const FAITH=/theolog|pastor|preacher|minister|clergy|priest|bishop|christian|bible|biblical|church|evangel|missionar|apolog|puritan|reformer|rabbi|monk|friar|saint|hymn|religio/i;
// church families, matched only on the stated religion and the short description, never on the longer text (which may name churches they disagreed with)
const TRAD=[["baptist",/baptist/i,"Baptist"],["reformed",/presbyterian|church of scotland|reformed (church|christian)|calvinis/i,"Reformed"],["anglican",/anglican|church of england|episcopal/i,"Anglican"],["lutheran",/lutheran/i,"Lutheran"],["methodist",/methodis|wesleyan|nazarene/i,"Methodist"],["catholic",/catholic/i,"Roman Catholic"],["orthodox",/(eastern|greek|russian) orthodox/i,"Eastern Orthodox"],["pentecostal",/pentecostal|assemblies of god/i,"Pentecostal"],["charismatic",/charismatic|vineyard/i,"Charismatic"],["calvary",/calvary chapel/i,"Calvary Chapel"],["messianic",/messianic/i,"Messianic Jewish"],["anabaptist",/mennonite|anabaptis/i,"Anabaptist"],["brethren",/brethren/i,"Brethren"],["congregational",/congregationalis/i,"Congregationalist"],["restoration",/adventis|churches of christ/i,"Restorationist"]];
const bare=s=>String(s||"").replace(/\s*\([^()]*\d{3,4}[^()]*\)\s*/g," ").trim(); // dates are shown separately
// what the article's first sentence calls them, e.g. "Australian Anglican priest and theologian". Only this phrase, never the rest of the article
const roleOf=x=>{const m=/\b(?:is|was) (?:an?|the) (.+?[a-z0-9)]{2})(?:\.(?=\s|$)|,? (?:who|whose|which|known|best known|where|and (?:is|was))\b|$)/.exec(bare(x).slice(0,600));return m?cut(m[1].replace(/[,;]\s*$/,""),120):""};
// "Dr. Craig Keener", "Keener, Craig S" and "Craig S. Keener" are one author
const plain=n=>{const s=String(n||"").replace(/^\s*(dr|rev|prof|sir)\.?\s+/i,""),c=s.split(",");return key(c.length===2?c[1]+" "+c[0]:s)},
  ends=k=>{const w=k.split(" ");return w[0]+" "+w[w.length-1]},
  // could the first names be the same? "D." fits "Donald", but "Johnny" doesn't fit "D."
  alike=(a,b)=>{const x=a.split(" ")[0],y=b.split(" ")[0];return x===y||(x.length===1||y.length===1)&&x[0]===y[0]},
  sameish=(a,b)=>a.split(" ").pop()===b.split(" ").pop()&&alike(a,b);
const cut=(t,n)=>{t=String(t||"").replace(/[<>\s]+/g," ").replace(/[‘’]{2,}/g,"").trim();if(t.length<=n)return t;const s=t.slice(0,n),i=s.lastIndexOf(". ");return i>40?s.slice(0,i+1):s.slice(0,s.lastIndexOf(" "))+"…"};
// early (optional) gets the matches as soon as Wikipedia and Wikidata have answered, if the library is still being checked
// name -> {people:[best first], pages:[other Wikipedia pages, e.g. books], failed:true if nothing could be reached, partial:true if Wikipedia or Wikidata couldn't, so matches may be missing}
async function find(name,hint,early){const q=enc(name),nk=key(name),pk=plain(name),last=nk.split(" ").pop(),hk=key(hint);let lib;
  const books=get(OL+`search/authors.json?q=${q}&limit=20`,LIB).then(o=>lib=o||null);
  const [w,d]=await Promise.all([get(WP+`action=query&generator=search&gsrsearch=${q}&gsrlimit=8&prop=pageprops|description|extracts|info&ppprop=wikibase_item&exintro=1&explaintext=1&exsentences=3&exlimit=8&inprop=url`),
    get(WD+`action=wbsearchentities&search=${q}&language=en&type=item&limit=8`)]);
  const pages=Object.values(w&&w.query&&w.query.pages||{}).sort((a,b)=>a.index-b.index).map(p=>({title:p.title,desc:p.description||"",extract:p.extract||"",url:p.fullurl,id:(p.pageprops||{}).wikibase_item})),
    direct=new Set((d&&d.search||[]).map(x=>x.id)),ids=[...new Set([...pages.map(p=>p.id),...direct].filter(Boolean))].slice(0,16);
  const E=ids.length?await get(WD+`action=wbgetentities&ids=${ids.join("|")}&props=claims|labels|descriptions|sitelinks/urls&languages=en&sitefilter=enwiki`):null,ent=E&&E.entities||{},human=e=>vals(e,"P31").some(v=>v.id==="Q5");
  const build=o=>{const auth=(o&&o.docs||[]).map(a=>({key:String(a.key).replace("/authors/",""),name:a.name||"",birth:a.birth_date||"",death:a.death_date||"",top:a.top_work||"",count:a.work_count||0}));let people=[];const used=new Set(),born=a=>+((/\d{4}/.exec(a.birth)||[])[0]||0),clash=(x,y)=>!!x&&!!y&&x!==y;
    ids.forEach(id=>{const e=ent[id],p=pages.find(x=>x.id===id);if(!e||!human(e))return;const label=((e.labels||{}).en||{}).value||(p&&p.title)||"";
      if(!direct.has(id)&&!key(label).includes(last)&&!key(p&&p.title).includes(last))return; // the search also returns people who are only mentioned
      const b=year(vals(e,"P569")[0]),dd=year(vals(e,"P570")[0]),dead=!!((e.claims||{}).P570||[]).length,olk=vals(e,"P648").find(x=>/^OL\d+A$/.test(x)),a=auth.find(x=>x.key===olk),site=(e.sitelinks||{}).enwiki;if(olk)used.add(olk);
      people.push({id,name:label,desc:bare(((e.descriptions||{}).en||{}).value||(p&&p.desc)),life:lifeOf(b,dd,dead),birth:b&&b.y,death:dd&&dd.y,dead,extract:p?p.extract:"",
        wiki:p?{title:p.title,url:p.url}:site?{title:site.title,url:site.url}:null,ol:olk?a||{key:olk,name:label,top:""}:null,e})});
    // someone who only shares the surname and has no church or Bible link is left out, unless nobody else is found
    if(nk.includes(" ")){const near=people.filter(p=>direct.has(p.id)||alike(key(p.name),nk)||alike(key(p.wiki&&p.wiki.title),nk)||FAITH.test(p.desc));if(near.length)people=near}
    // the library often lists one author several times: join entries with the same name and no clash of birth year, best-known first
    const groups=[];auth.filter(a=>!used.has(a.key)&&a.count&&(plain(a.name)===pk||pk.includes(" ")&&!/ and |,.*,/.test(a.name)&&ends(plain(a.name))===ends(pk))).sort((a,b)=>b.count-a.count)
      .forEach(a=>{const g=groups.find(g=>!g.some(x=>clash(born(x),born(a))));g?g.push(a):groups.push([a])});
    // and join them to the matching person. If that link is only a guess it's kept as olMaybe
    let same=people.filter(p=>sameish(key(p.name),pk));if(same.length>1){const s=same.filter(p=>FAITH.test(p.desc+" "+p.extract));if(s.length===1)same=s}
    const rest=groups.filter(g=>{if(same.length!==1)return true;const p=same[0];if(p.olKeys||g.some(a=>clash(born(a),p.birth)))return true;p.olKeys=g.map(a=>a.key);if(!p.ol)p.olMaybe=g[0];return false});
    rest.slice(0,same.length?1:3).forEach(g=>{const a=g[0],dated=g.find(x=>x.birth)||a;people.push({id:null,name:a.name,desc:a.top?`Author of ${a.top}`:"Author",life:(y=>y[0]&&y[1]?y.join("–"):y[0]?"b. "+y[0]:y[1]?"d. "+y[1]:"")([dated.birth,dated.death].map(x=>(/\d{3,4}/.exec(x)||[""])[0])),birth:null,death:null,extract:"",wiki:null,ol:a,olKeys:g.map(x=>x.key),books:a.count})});
    const score=p=>(key(p.name)===nk?3:0)+(FAITH.test(p.desc+" "+p.extract)?4:0)+(p.e&&(p.e.claims||{}).P140?1:0)+(p.id?3:0)+(p.wiki?1:0)+(hk&&key(p.extract+" "+((p.ol||p.olMaybe||{}).top||"")).includes(hk)?5:0);
    people.forEach(p=>p.score=score(p));people.sort((a,b)=>b.score-a.score);
    return {people:people.slice(0,6),pages:pages.filter(p=>!(ent[p.id]&&human(ent[p.id]))),failed:!w&&!d&&!o,partial:!w||!d||!!ids.length&&!E}};
  if(early&&lib===undefined){const x=build(null);if(x.people.length)early(x)}
  return build(await books)}
// the chosen match -> base facts, ready to show and edit. early (optional) gets them before the book list has arrived
async function facts(p,early){const e=p.e||{},Q=P=>vals(e,P).map(v=>v.id).filter(Boolean).slice(0,6),want=[...new Set([...Q("P140"),...Q("P69"),...Q("P108")])];
  const libs=[...new Set([(p.ol||p.olMaybe||{}).key,...(p.olKeys||[])].filter(Boolean))].slice(0,5);let B;
  const list=(libs.length?get(OL+`search.json?${libs.length>1?`q=${enc(`author_key:(${libs.join(" OR ")})`)}`:`author_key=${libs[0]}`}&limit=30&fields=title,first_publish_year,language,author_name&sort=editions`,LIB):Promise.resolve(null)).then(x=>B=x||null);
  const [L,W]=await Promise.all([want.length?get(WD+`action=wbgetentities&ids=${want.join("|")}&props=labels&languages=en`):null,
    p.wiki&&!p.extract?get(WP+`action=query&titles=${enc(p.wiki.title)}&redirects=1&prop=extracts&exintro=1&explaintext=1&exsentences=3`):null]);
  const name=P=>Q(P).map(i=>(((L&&L.entities||{})[i]||{}).labels||{}).en).filter(Boolean).map(x=>x.value).filter((x,i,a)=>a.findIndex(y=>key(y)===key(x))===i),extract=p.extract||(W?(Object.values(W.query&&W.query.pages||{})[0]||{}).extract||"":"");
  const stated=name("P140").join("; ")+"; "+p.desc,T=TRAD.filter(t=>t[1].test(stated)),seen=new Set(),me=key(p.name),old=p.death&&p.death<1517,role=p.id?roleOf(extract):"",site=vals(e,"P856").map(String).find(u=>/^https?:\/\//.test(u))||"";
  // books in English and mainly by them come first; translations and other people's books they added to are left out
  const mine=b=>{const A=(b.author_name||[]).map(plain);return !A.length||A.slice(0,2).some(x=>sameish(x,me))},eng=b=>(!b.language||b.language.includes("eng"))&&!/[à-öø-ÿ]/i.test(b.title);
  const pickBooks=()=>{seen.clear();const D=B&&B.docs||[],best=D.filter(b=>mine(b)&&eng(b));return (best.length>2?best:D).filter(b=>{const k=key(String(b.title).split(/[:(]/)[0]);if(!k||seen.has(k)||k.includes(me))return false;seen.add(k);return true}).slice(0,8).map(b=>[b.title,String(b.first_publish_year||"")])};
  const out=()=>({life:p.life,eras:p.birth||p.death?eras(p.birth,p.death):[],old:!!old,known:cut(extract,480)||p.desc,church:p.id&&p.desc?p.desc[0].toUpperCase()+p.desc.slice(1):"",
    trad:T.map(t=>t[2]),family:T.length===1&&!old?T[0][0]:"",religion:name("P140").join(", "),studied:name("P69").slice(0,4).join("; "),worked:name("P108").slice(0,3).join("; "),wiki:p.wiki,wd:p.id||"",books:pickBooks(),
    // extra hints for the form: from the first sentence, and their website
    role:role?role[0].toUpperCase()+role.slice(1):"",tradHint:[...new Set([...T,...TRAD.filter(t=>t[1].test(role))].map(t=>t[2]))],site});
  if(early&&B===undefined)early(out());
  await list;return out()}
return {find,facts,eras,key}})();
globalThis.PersonLookup=PersonLookup;
