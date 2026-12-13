const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const load=async n=>{try{const r=await fetch('/data/'+n+'.json',{cache:'no-cache'});return await r.json()}catch(e){return null}};
const ROLES=['Roam','EXP','Gold','Jungle','Mid'];
const body=document.body,PAGE=body.dataset.page||'';let SEC=body.dataset.sec||'enc';
if(PAGE==='scrims'&&new URLSearchParams(location.search).get('s')==='vk'){SEC='vk';body.className='t-vk';document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="/css/vk.css"><link href="https://fonts.googleapis.com/css2?family=Syncopate:wght@400;700&family=Manrope:wght@400;600;700&display=swap" rel="stylesheet">')}
const NAV={enc:[['/enc/','Accueil','home'],['/enc/tryouts.html','Tryouts 16 déc.','tryouts'],['/enc/matchs.html','Matchs','matchs'],['/enc/joueurs.html','Joueurs','joueurs'],['/enc/calendrier.html','Calendrier','cal'],['/scrims/?s=enc','Recherche de scrims','scrims']],
vk:[['/vk/','VK Academy','vkhome'],['/vk/#programme','Programme','p'],['/vk/#parcours','Parcours','pa'],['/scrims/?s=vk','Recherche de scrims','scrims']]};
function chrome(){
 const logo=SEC==='vk'?'<img src="/assets/vk-logo.png" alt="" style="height:46px">':'<img src="/assets/logo-enc-france.png" alt="" style="height:46px">';
 const name=SEC==='vk'?'VK Academy':'ENC France';
 $('#top').outerHTML=(SEC==='enc'?'<div class="tricolor"></div>':'')+`<header class="top"><div class="wrap"><a class="brand" href="/${SEC}/">${logo}<span>${name}</span></a>
 <nav class="main" id="nav" aria-label="Navigation">${NAV[SEC].map(([h,t,k])=>`<a href="${h}"${k===PAGE?' aria-current="page"':''}>${t}</a>`).join('')}</nav>
 <div class="switch" role="group" aria-label="Choisir l'espace"><a href="/enc/" class="${SEC==='enc'?'on':''}">ENC France</a><a href="/vk/" class="${SEC==='vk'?'on':''}">VK Academy</a></div>
 <button class="burger" aria-expanded="false" aria-controls="nav">Menu</button></div></header>`;
 $('.burger').onclick=e=>{const o=$('#nav').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
 const f=$('#foot');if(f)f.outerHTML=`<footer><div class="wrap"><div>${SEC==='enc'?'<img src="/assets/logo-enc-france.png" alt="Logo ENC France" style="height:70px;margin-bottom:12px"><br><b>Ensemble, pour la France.</b><br>Site de suivi de la sélection MLBB, ENC 2027. Projet indépendant, non affilié à l\'organisateur officiel de l\'ENC.':'<img src="/assets/vk-logo.png" alt="Logo VK Esport" style="height:90px;margin-bottom:6px"><br><b>VK Academy</b><br>Build the next generation. Un projet VK Esport.'}</div><div><a href="/">Choisir un autre espace</a><br><a href="/admin/">Espace staff</a></div></div></footer>`;
}
const sc=(m)=>m.resultat&&m.resultat.scores?m.resultat.scores:null;
function stats(matches,joueurs){
 const S={};joueurs.forEach(p=>S[p.nom]={...p,m:0,v:0,k:0,d:0,a:0,dmg:0,dm:0});
 matches.forEach(m=>{const r=m.resultat;if(!r||!r.scores)return;m.equipes.forEach((t,i)=>{const w=r.scores[i]>r.scores[1-i];t.joueurs.forEach(p=>{const s=S[p.nom];if(!s)return;s.m++;if(w)s.v++;const x=(r.stats||{})[p.nom];if(x){s.k+=+x.k||0;s.d+=+x.d||0;s.a+=+x.a||0;if(x.dmg){s.dmg+=+x.dmg;s.dm++}}})})});
 return Object.values(S).map(s=>({...s,kda:s.d?(s.k+s.a)/s.d:(s.k+s.a),avg:s.dm?Math.round(s.dmg/s.dm):0}));
}
const fmt=n=>n?n.toLocaleString('fr-FR'):'0';
function teamHtml(t,win){return `<div><div class="thead"><h3 class="${win?'win':''}">${esc(t.nom)}</h3></div><div class="team">${t.joueurs.map(p=>`<div class="p"><span>${p.role}</span><b>${esc(p.nom)}</b></div>`).join('')}</div></div>`}
function matchSummary(m){const s=sc(m);return `${m.debut} à ${m.fin}`}
/* ---------- pages ---------- */
const P={};
P.home=async()=>{
 const [J,M,E]=await Promise.all([load('joueurs'),load('matchs'),load('equipe')]);
 const done=M.filter(m=>sc(m)).length,pj=J.filter(p=>p.statut!=='elimine').length;
 $('#stats').innerHTML=`<div><b>${J.length}</b><span>candidats</span></div><div><b>4</b><span>places à prendre</span></div><div><b>${E.qualifies.length}</b><span>joueurs déjà qualifiés</span></div><div><b>${done}/${M.length}</b><span>matchs des tryouts joués</span></div>`;
 $('#roster').innerHTML=E.qualifies.map(p=>`<div class="panel"><h3>${esc(p.nom)}</h3><span class="badge">${esc(p.role)}</span></div>`).join('');
 const lead=stats(M,J).filter(p=>p.m).sort((a,b)=>b.kda-a.kda).slice(0,5);
 $('#lead').innerHTML=lead.length?`<div class="tw"><table><thead><tr><th>Joueur</th><th>Rôle</th><th class="n">Matchs</th><th class="n">KDA</th><th class="n">Dégâts moy.</th></tr></thead><tbody>${lead.map(p=>`<tr><td><b>${esc(p.nom)}</b></td><td>${p.role}</td><td class="n">${p.m}</td><td class="n">${p.kda.toFixed(2)}</td><td class="n">${fmt(p.avg)}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">Le classement apparaît après les premiers matchs des tryouts, le 16 décembre.</div>';
 const T=new Date('2026-12-16T19:00:00+01:00'),c=$('#count');
 const tick=()=>{let d=T-Date.now();if(d<=0){c.innerHTML='<b style="font:800 1.6rem var(--head)">Les tryouts sont lancés</b>';return}
  const u=[['jours',864e5],['heures',36e5],['min',6e4],['sec',1e3]];c.innerHTML=u.map(([l,v])=>{const n=Math.floor(d/v);d-=n*v;return `<div><b>${String(n).padStart(2,'0')}</b><small>${l}</small></div>`}).join('')};
 tick();setInterval(tick,1000);
};
P.tryouts=async()=>{
 const [R,M]=await Promise.all([load('rotations'),load('matchs')]);
 $('#rots').innerHTML=R.map(r=>`<article class="rot"><header><h3>Rotation ${r.numero}</h3><span class="muted">${r.debut} à ${r.fin}</span></header>
 ${M.filter(m=>m.rotation===r.numero).map(m=>{const s=sc(m);return `<div class="panel" style="margin-bottom:16px"><div class="thead"><h3>Scrim ${m.scrim}</h3>${s?`<span class="badge ok">Terminé</span>`:'<span class="badge wait">À jouer</span>'} </div>
 <div class="vs">${teamHtml(m.equipes[0],s&&s[0]>s[1])}<div class="mid">${s?`<span class="score">${s[0]} - ${s[1]}</span>`:'contre'}</div>${teamHtml(m.equipes[1],s&&s[1]>s[0])}</div>
 <p style="margin:14px 0 0"><a href="/enc/matchs.html#${m.id}">Voir la fiche du match</a></p></div>`}).join('')}
 <p class="rest"><b>Au repos :</b> ${r.repos.map(esc).join(', ')}</p></article>`).join('');
};
P.matchs=async()=>{
 const [M,J]=await Promise.all([load('matchs'),load('joueurs')]);
 $('#list').innerHTML=M.map(m=>{const s=sc(m),r=m.resultat;
  const tbl=(t,i)=>`<div><div class="thead"><h3 class="${s&&s[i]>s[1-i]?'win':''}">${esc(t.nom)} ${s?`(${s[i]})`:''}</h3></div><div class="tw"><table><thead><tr><th>Joueur</th><th>Rôle</th><th class="n">K</th><th class="n">D</th><th class="n">A</th><th class="n">KDA</th><th class="n">Dégâts</th></tr></thead><tbody>${t.joueurs.map(p=>{const x=(r&&r.stats||{})[p.nom]||{};const kda=x.d!==undefined&&x.d!==''?(((+x.k||0)+(+x.a||0))/Math.max(1,+x.d)).toFixed(2):'';return `<tr><td><b>${esc(p.nom)}</b></td><td>${p.role}</td><td class="n">${x.k??''}</td><td class="n">${x.d??''}</td><td class="n">${x.a??''}</td><td class="n">${kda}</td><td class="n">${x.dmg?fmt(+x.dmg):''}</td></tr>`}).join('')}</tbody></table></div></div>`;
  return `<details class="match" id="${m.id}"><summary><b>Rotation ${m.rotation}, scrim ${m.scrim}</b><span class="muted">${m.debut} à ${m.fin}</span><span class="badge ${s?'ok':'wait'}">${s?s[0]+' - '+s[1]:'À jouer'}</span></summary><div class="body"><div class="grid g2">${tbl(m.equipes[0],0)}${tbl(m.equipes[1],1)}</div>
  ${r&&r.captures&&r.captures.length?`<div class="shots">${r.captures.map(c=>`<a href="${esc(c)}"><img loading="lazy" src="${esc(c)}" alt="Capture du match"></a>`).join('')}</div>`:'<p class="muted" style="margin-top:16px">Pas encore de captures pour ce match.</p>'}</div></details>`}).join('');
 if(location.hash){const d=$(location.hash);if(d)d.open=true}
};
P.joueurs=async()=>{
 const [J,M,E]=await Promise.all([load('joueurs'),load('matchs'),load('equipe')]);
 let role='Tous',key='nom',dir=1;const S=stats(M,J);
 const lab={en_lice:['En lice',''],retenu:['Retenu','ok'],elimine:['Éliminé','no'],liste:['Liste d\'attente','wait']};
 $('#chips').innerHTML=['Tous',...ROLES].map(r=>`<button class="chip" aria-pressed="${r==='Tous'}">${r}</button>`).join('');
 const draw=()=>{let L=S.filter(p=>role==='Tous'||p.role===role).sort((a,b)=>{const x=a[key],y=b[key];return(typeof x==='string'?x.localeCompare(y):y-x)*(key==='nom'?dir:1)});
  $('#tbl').innerHTML=`<table><thead><tr><th data-k="nom">Joueur</th><th data-k="role">Rôle</th><th class="n" data-k="m">Matchs</th><th class="n" data-k="v">Victoires</th><th class="n" data-k="kda">KDA</th><th class="n" data-k="avg">Dégâts moy.</th><th>Statut</th></tr></thead><tbody>${L.map(p=>{const l=lab[p.statut||'en_lice'];return `<tr><td><b>${esc(p.nom)}</b></td><td>${p.role}</td><td class="n">${p.m}</td><td class="n">${p.v}</td><td class="n">${p.m?p.kda.toFixed(2):'-'}</td><td class="n">${p.avg?fmt(p.avg):'-'}</td><td><span class="badge ${l[1]}">${l[0]}</span></td></tr>`}).join('')}</tbody></table>`;
  $$('#tbl th[data-k]').forEach(th=>th.onclick=()=>{key=th.dataset.k;draw()})};
 $$('#chips .chip').forEach(b=>b.onclick=()=>{role=b.textContent;$$('#chips .chip').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});draw();
 $('#roster').innerHTML=E.qualifies.map(p=>`<div class="panel"><h3>${esc(p.nom)}</h3><span class="badge">${esc(p.role)}</span></div>`).join('');
};
P.cal=async()=>{const C=await load('calendrier');$('#tl').innerHTML=C.map(c=>`<li class="${c.etat}"><time>${esc(c.quand)}</time><h3>${esc(c.titre)}</h3><p class="muted">${esc(c.detail)}</p></li>`).join('')};
P.scrims=async()=>{
 const L=(await load('scrims'))||[];const now=new Date();
 const live=L.filter(s=>!s.date||new Date(s.date+'T23:59:59')>=new Date(now.toDateString()));
 $('#board').innerHTML=live.length?live.sort((a,b)=>(a.date+a.heure).localeCompare(b.date+b.heure)).map(s=>`<article class="panel"><div class="thead"><h3>${esc(s.equipe)}</h3><span class="badge">${esc(s.format||'BO1')}</span></div><p style="margin:0 0 6px"><b>${new Date(s.date+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})} à ${esc(s.heure)}</b></p><p class="muted" style="margin:0 0 12px">${esc(s.niveau||'')} ${s.message?'<br>'+esc(s.message):''}</p><button class="btn ghost" data-copy="${esc(s.discord)}">Copier le Discord : ${esc(s.discord)}</button></article>`).join(''):'<div class="empty">Aucune recherche en cours. Publiez la première avec le formulaire.</div>';
 $$('[data-copy]').forEach(b=>b.onclick=()=>{navigator.clipboard?.writeText(b.dataset.copy);b.textContent='Copié'});
 const f=$('#sf');f.onsubmit=async e=>{e.preventDefault();const d=new FormData(f);try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(d).toString()});if(!r.ok)throw 0;f.reset();$('#sok').hidden=false;$('#sok').textContent='Annonce envoyée. Le staff la publie après vérification.'}catch(_){$('#sok').hidden=false;$('#sok').textContent='L\'envoi a échoué. Réessayez, ou écrivez directement sur le Discord.'}};
};
document.addEventListener('DOMContentLoaded',()=>{chrome();P[PAGE]&&P[PAGE]()});
