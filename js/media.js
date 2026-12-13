// Filter and view gallery items / Фільтрація та перегляд галереї
const figures=[...document.querySelectorAll('.gallery figure')];
const filters=document.querySelector('.filters');
const dialog=document.querySelector('#lightbox');
let visible=figures.slice(),index=0,trigger=null;
if(filters&&dialog){
 filters.hidden=false;
 /* Apply selected gallery category / Застосування вибраної категорії галереї */
filters.addEventListener('click',event=>{
 const button=event.target.closest('[data-filter]');if(!button)return;
 filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 visible=figures.filter(f=>button.dataset.filter==='all'||f.dataset.category===button.dataset.filter);
 figures.forEach(f=>f.hidden=!visible.includes(f));
 document.querySelector('#gallery-status').textContent=visible.length+' items';
 });
 /* Update modal image and counter / Оновлення зображення та лічильника */
const show=i=>{index=(i+visible.length)%visible.length;const f=visible[index],img=f.querySelector('img');document.querySelector('#viewer-image').src=img.src;document.querySelector('#viewer-image').alt=img.alt;document.querySelector('#viewer-caption').textContent=f.querySelector('figcaption').textContent;document.querySelector('#viewer-count').textContent=(index+1)+' / '+visible.length;};
 figures.forEach(f=>f.querySelector('a').addEventListener('click',e=>{if(typeof dialog.showModal!=='function')return;e.preventDefault();trigger=e.currentTarget;show(visible.indexOf(f));dialog.showModal();document.querySelector('#viewer-close').focus();}));
 document.querySelector('#viewer-close').addEventListener('click',()=>dialog.close());
 document.querySelector('#viewer-prev').addEventListener('click',()=>show(index-1));
 document.querySelector('#viewer-next').addEventListener('click',()=>show(index+1));
 dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(index+(e.key==='ArrowLeft'?-1:1));}});
 dialog.addEventListener('close',()=>trigger?.focus());
}
// Local video preview and optional configured file / Локальний перегляд та налаштоване відео
document.querySelectorAll('[data-player]').forEach(player=>{
 const video=player.querySelector('video'),input=player.querySelector('[data-video-file]'),status=player.querySelector('[data-video-status]'),reset=player.querySelector('[data-video-reset]');
 let url=null,revision=0;
 /* Release local video resources / Звільнення ресурсів локального відео */
const clear=()=>{video.pause();video.removeAttribute('src');video.load();if(url){URL.revokeObjectURL(url);url=null;}video.hidden=true;};
 /* Check configured video availability / Перевірка доступності налаштованого відео */
const configured=async()=>{const token=++revision; if(!player.dataset.src?.trim()){status.textContent='No performance video supplied. Choose a local file.';return;}try{const response=await fetch(player.dataset.src,{method:'HEAD'});if(token!==revision)return;if(response.ok&&response.headers.get('content-type')?.startsWith('video/')){video.src=player.dataset.src;video.hidden=false;status.textContent='Performance video';}else{status.textContent='No performance video supplied. Choose a local file.';}}catch{if(token===revision)status.textContent='Video unavailable. Choose a local file.';}};
 /* Preview selected file without uploading / Перегляд вибраного файлу без завантаження */
input.addEventListener('change',()=>{const file=input.files[0];if(!file)return;++revision;clear();url=URL.createObjectURL(file);video.src=url;video.hidden=false;reset.hidden=false;status.textContent='Local preview: '+file.name+' (not uploaded)';});
 reset.addEventListener('click',()=>{++revision;clear();input.value='';reset.hidden=true;configured();});
 video.addEventListener('error',()=>{if(video.hasAttribute('src'))status.textContent='Cannot play this video. Try a supported MP4 or WebM file.';});
 configured();
});