// Decision Wheel: finds a person from just a name, then gathers base facts (dates, church, schools, books). Free sources only: Wikipedia, Wikidata, Open Library.
// Used by "Add a person" in index.html and by newperson.html. These facts say who someone is. Views always need their own quote and link.
const PersonLookup=(()=>{
const WP="https://en.wikipedia.org/w/api.php?format=json&origin=*&",WD="https://www.wikidata.org/w/api.php?format=json&origin=*&",OL="https://openlibrary.org/",enc=encodeURIComponent;
const key=n=>String(n||"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const wait=ms=>new Promise(r=>setTimeout(r,ms));
// null = that source couldn't be reached; the others still count
async function get(url){for(const pause of [1500,4000,0]){try{const r=await fetch(url,{signal:AbortSignal.timeout(12000)});if(r.ok)return await r.json();if(r.status!==429&&r.status<500)return null}catch(e){}if(pause)await wait(pause)}return null}
const vals=(e,p)=>{const c=((e.claims||{})[p]||[]).filter(x=>x.rank!=="deprecated"&&x.mainsnak.datavalue),best=c.filter(x=>x.rank==="preferred");return (best.length?best:c).map(x=>x.mainsnak.datavalue.value)};
const year=v=>{const m=v&&/^([+-])0*(\d+)-/.exec(v.time||"");return m&&m[1]==="+"?{y:+m[2],about:v.precision<9}:null},show=d=>d?(d.about?"c. ":"")+d.y:"";
const lifeOf=(b,d,dead)=>b&&d?`${show(b)}–${show(d)}`:b?(dead?"born ":"b. ")+show(b):d?"d. "+show(d):"";
// A before 1900, H 1900 to 2005, M since 2005
function eras(b,d){if(d&&d<1900)return["A"];if(b&&b<1870)return["A","H"];if(b&&b<1955)return d&&d<2005?["H"]:["H","M"];return["M"]}
const FAITH=/theolog|pastor|preacher|minister|clergy|priest|bishop|christian|bible|biblical|church|evangel|missionar|apolog|puritan|reformer|rabbi|monk|friar|saint|hymn|religio/i;
// church families, matched only on the stated religion and the short description, never on the longer text (which may name churches they disagreed with)
const TRAD=[["baptist",/baptist/i,"Baptist"],["reformed",/presbyterian|church of scotland|reformed (church|christian)|calvinis/i,"Reformed"],["anglican",/anglican|church of england|episcopal/i,"Anglican"],["lutheran",/lutheran/i,"Lutheran"],["methodist",/methodis|wesleyan|nazarene/i,"Methodist"],["catholic",/catholic/i,"Roman Catholic"],["orthodox",/(eastern|greek|russian) orthodox/i,"Eastern Orthodox"],["pentecostal",/pentecostal|assemblies of god/i,"Pentecostal"],["charismatic",/charismatic|vineyard/i,"Charismatic"],["calvary",/calvary chapel/i,"Calvary Chapel"],["messianic",/messianic/i,"Messianic Jewish"],["anabaptist",/mennonite|anabaptis/i,"Anabaptist"],["brethren",/brethren/i,"Brethren"],["congregational",/congregationalis/i,"Congregationalist"],["restoration",/adventis|churches of christ/i,"Restorationist"]];
const bare=s=>String(s||"").replace(/\s*\([^()]*\d{3,4}[^()]*\)\s*/g," ").trim(); // dates are shown separately
const cut=(t,n)=>{t=String(t||"").replace(/[<>\s]+/g," ").replace(/[‘’]{2,}/g,"").trim();if(t.length<=n)return t;const s=t.slice(0,n),i=s.lastIndexOf(". ");return i>40?s.slice(0,i+1):s.slice(0,s.lastIndexOf(" "))+"…"};
// name -> {people:[best first], pages:[other Wikipedia pages, e.g. books], failed:true if nothing could be reached, partial:true if Wikipedia or Wikidata couldn't, so matches may be missing}
async function find(name,hint){const q=enc(name),nk=key(name),last=nk.split(" ").pop(),hk=key(hint);
  const [w,d,o]=await Promise.all([get(WP+`action=query&generator=search&gsrsearch=${q}&gsrlimit=8&prop=pageprops|description|extracts|info&ppprop=wikibase_item&exintro=1&explaintext=1&exsentences=3&exlimit=8&inprop=url`),
    get(WD+`action=wbsearchentities&search=${q}&language=en&type=item&limit=8`),get(OL+`search/authors.json?q=${q}&limit=8`)]);
  const pages=Object.values(w&&w.query&&w.query.pages||{}).sort((a,b)=>a.index-b.index).map(p=>({title:p.title,desc:p.description||"",extract:p.extract||"",url:p.fullurl,id:(p.pageprops||{}).wikibase_item})),
    direct=new Set((d&&d.search||[]).map(x=>x.id)),ids=[...new Set([...pages.map(p=>p.id),...direct].filter(Boolean))].slice(0,16),auth=(o&&o.docs||[]).map(a=>({key:String(a.key).replace("/authors/",""),name:a.name||"",birth:a.birth_date||"",death:a.death_date||"",top:a.top_work||"",count:a.work_count||0}));
  const E=ids.length?await get(WD+`action=wbgetentities&ids=${ids.join("|")}&props=claims|labels|descriptions|sitelinks/urls&languages=en&sitefilter=enwiki`):null,ent=E&&E.entities||{},human=e=>vals(e,"P31").some(v=>v.id==="Q5"),people=[],used=new Set();
  ids.forEach(id=>{const e=ent[id],p=pages.find(x=>x.id===id);if(!e||!human(e))return;const label=((e.labels||{}).en||{}).value||(p&&p.title)||"";
    if(!direct.has(id)&&!key(label).includes(last)&&!key(p&&p.title).includes(last))return; // the search also returns people who are only mentioned
    const b=year(vals(e,"P569")[0]),dd=year(vals(e,"P570")[0]),dead=!!((e.claims||{}).P570||[]).length,olk=vals(e,"P648").find(x=>/^OL\d+A$/.test(x)),a=auth.find(x=>x.key===olk),site=(e.sitelinks||{}).enwiki;if(olk)used.add(olk);
    people.push({id,name:label,desc:bare(((e.descriptions||{}).en||{}).value||(p&&p.desc)),life:lifeOf(b,dd,dead),birth:b&&b.y,death:dd&&dd.y,dead,extract:p?p.extract:"",
      wiki:p?{title:p.title,url:p.url}:site?{title:site.title,url:site.url}:null,ol:olk?a||{key:olk,name:label,top:""}:null,e})});
  // authors Wikidata doesn't link to. If one author and one person share the exact name and their dates don't clash, it's probably them (olMaybe)
  let rest=auth.filter(a=>!used.has(a.key)&&key(a.name)===nk&&a.count);const same=people.filter(p=>key(p.name)===nk),born=a=>+((/\d{4}/.exec(a.birth)||[])[0]||0);
  if(rest.length===1&&same.length===1&&!same[0].ol&&(!born(rest[0])||!same[0].birth||born(rest[0])===same[0].birth)){same[0].olMaybe=rest[0];rest=[]}
  rest.slice(0,same.length?1:3).forEach(a=>people.push({id:null,name:a.name,desc:a.top?`Author of ${a.top}`:"Author",life:[a.birth,a.death].filter(Boolean).join("–"),birth:null,death:null,extract:"",wiki:null,ol:a,books:a.count}));
  const score=p=>(key(p.name)===nk?3:0)+(FAITH.test(p.desc+" "+p.extract)?4:0)+(p.e&&(p.e.claims||{}).P140?1:0)+(p.id?3:0)+(p.wiki?1:0)+(hk&&key(p.extract+" "+((p.ol||p.olMaybe||{}).top||"")).includes(hk)?5:0);
  people.forEach(p=>p.score=score(p));people.sort((a,b)=>b.score-a.score);
  return {people:people.slice(0,6),pages:pages.filter(p=>!(ent[p.id]&&human(ent[p.id]))),failed:!w&&!d&&!o,partial:!w||!d||!!ids.length&&!E}}
// the chosen match -> base facts, ready to show and edit
async function facts(p){const e=p.e||{},Q=P=>vals(e,P).map(v=>v.id).filter(Boolean).slice(0,6),want=[...new Set([...Q("P140"),...Q("P69"),...Q("P108")])];
  const [L,W,B]=await Promise.all([want.length?get(WD+`action=wbgetentities&ids=${want.join("|")}&props=labels&languages=en`):null,
    p.wiki&&!p.extract?get(WP+`action=query&titles=${enc(p.wiki.title)}&redirects=1&prop=extracts&exintro=1&explaintext=1&exsentences=3`):null,
    p.ol||p.olMaybe?get(OL+`search.json?author_key=${(p.ol||p.olMaybe).key}&limit=20&fields=title,first_publish_year&sort=editions`):null]);
  const name=P=>Q(P).map(i=>(((L&&L.entities||{})[i]||{}).labels||{}).en).filter(Boolean).map(x=>x.value),extract=p.extract||(W?(Object.values(W.query&&W.query.pages||{})[0]||{}).extract||"":"");
  const stated=name("P140").join("; ")+"; "+p.desc,T=TRAD.filter(t=>t[1].test(stated)),seen=new Set(),me=key(p.name),old=p.death&&p.death<1517;
  const books=(B&&B.docs||[]).filter(b=>{const k=key(String(b.title).split(/[:(]/)[0]);if(!k||seen.has(k)||k.includes(me))return false;seen.add(k);return true}).slice(0,8).map(b=>[b.title,String(b.first_publish_year||"")]);
  return {life:p.life,eras:p.birth||p.death?eras(p.birth,p.death):[],old:!!old,known:cut(extract,480)||p.desc,church:p.desc?p.desc[0].toUpperCase()+p.desc.slice(1):"",
    trad:T.map(t=>t[2]),family:T.length===1&&!old?T[0][0]:"",religion:name("P140").join(", "),studied:name("P69").slice(0,4).join("; "),worked:name("P108").slice(0,3).join("; "),wiki:p.wiki,wd:p.id||"",books}}
return {find,facts,eras,key}})();
globalThis.PersonLookup=PersonLookup;
