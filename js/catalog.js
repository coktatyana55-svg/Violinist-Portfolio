// Load catalogue data safely / Безпечне завантаження каталогу
const root=document.querySelector('[data-catalog]');
/* Create elements using safe text content / Створення елементів із безпечним текстом */
const node=(tag,value,cls)=>{const el=document.createElement(tag);if(value!==undefined)el.textContent=value;if(cls)el.className=cls;return el;};
if(root){
 const type=root.dataset.catalog,output=document.querySelector('#catalog-output'),status=document.querySelector('#catalog-status'),search=document.querySelector('#catalog-search'),filter=document.querySelector('#catalog-filter');
 /* Build album and track list / Створення альбому та списку композицій */
const albumCard=a=>{const card=node('article',undefined,'album-card');card.append(node('div',a.title,'album-cover'),node('p','DEMO RELEASE','demo-label'),node('h2',a.title),node('p',a.year+' · '+a.genre));const details=node('details'),summary=node('summary','Track list'),list=node('ol');a.tracks.forEach(t=>list.append(node('li',t)));details.append(summary,list);card.append(details);return card;};
 /* Build concert entry / Створення запису концерту */
const eventCard=e=>{const row=node('article',undefined,'event-row'),time=node('time',new Intl.DateTimeFormat('en-GB',{dateStyle:'long',timeZone:'UTC'}).format(new Date(e.date+'T00:00:00Z')));time.dateTime=e.date;const info=node('div');info.append(node('strong',e.city+', '+e.country),node('p',e.venue));row.append(time,info,node('span','DEMO — no tickets','demo-label'));return row;};
 // Search and filter / Пошук і фільтрація
 // Local-file fallback mirrors demo JSON / Резервні демодані для локального відкриття
 const demoData={"music":[{"id":"demo-classical","title":"Classical Sessions","year":2026,"genre":"classical","tracks":["Demo track 01","Demo track 02"]},{"id":"demo-crossover","title":"Beyond Strings","year":2025,"genre":"crossover","tracks":["Demo track 01","Demo track 02"]},{"id":"demo-live","title":"Live Sessions","year":2024,"genre":"live","tracks":["Demo track 01"]}],"live":[{"date":"2027-05-15","city":"Kyiv","country":"Ukraine","venue":"Demo venue","status":"demo"},{"date":"2027-06-12","city":"Lviv","country":"Ukraine","venue":"Demo venue","status":"demo"},{"date":"2026-01-15","city":"Kyiv","country":"Ukraine","venue":"Demo archive","status":"demo"}]};
 const loadItems=()=>location.protocol==='file:'?Promise.resolve(demoData[type]):fetch('../data/'+(type==='music'?'albums':'concerts')+'.json').then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json();});
 loadItems().then(items=>{
 /* Apply search, filter and sorting / Застосування пошуку, фільтрації та сортування */
const render=()=>{const q=search.value.trim().toLowerCase(),f=filter.value,today=new Date().toISOString().slice(0,10);const results=items.filter(a=>{const match=(type==='music'?a.title+' '+a.year+' '+a.genre:a.city+' '+a.country+' '+a.venue).toLowerCase().includes(q);return match&&(f==='all'||(type==='music'?a.genre===f:f==='upcoming'?a.date>=today:a.date<today));});results.sort((a,b)=>type==='music'?b.year-a.year:a.date.localeCompare(b.date));output.replaceChildren(...results.map(type==='music'?albumCard:eventCard));status.textContent=results.length?results.length+' demo entries':'No matching entries';};search.addEventListener('input',render);filter.addEventListener('change',render);render();
 }).catch(()=>{status.textContent='Catalogue unavailable. Run the local HTTP server and try again.';});
}