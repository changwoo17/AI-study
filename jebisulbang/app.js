const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const won=n=>Number(n).toLocaleString('ko-KR')+'원';
/* localStorage 영속 저장 (키 prefix jebi_, try/catch 안전 처리) */
const store={
 get(k,d){try{const v=localStorage.getItem('jebi_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},
 set(k,v){try{localStorage.setItem('jebi_'+k,JSON.stringify(v))}catch(e){}},
 del(k){try{localStorage.removeItem('jebi_'+k)}catch(e){}}
};
const DAYS=['일','월','화','수','목','금','토'];
const pad=n=>String(n).padStart(2,'0');
const stamp=(d=new Date())=>`${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일 (${DAYS[d.getDay()]}) ${pad(d.getHours())}:${pad(d.getMinutes())}`;
const ymd=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const hm=(iso)=>{const d=new Date(iso);return pad(d.getHours())+':'+pad(d.getMinutes())};
const dateLabel=(ds)=>{const [y,m,d]=ds.split('-').map(Number);const dt=new Date(y,m-1,d);return `${y}년 ${m}월 ${d}일 (${DAYS[dt.getDay()]})`};
const P=Object.fromEntries(PRODUCTS.map(p=>[p.id,p]));
const label=p=>p.name+' '+p.vol+'ml';
const img=p=>`img/products/${p.id}.webp`;

const I={
 home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 check:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M8 12.5l3 3 5-6"/>',
 pos:'<rect x="4" y="3" width="16" height="11" rx="2"/><path d="M8 18h8M12 14v4M7 7h4M7 10h2"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
 bottle:'<path d="M10 2h4v4l2 3v12a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9l2-3z"/><path d="M8 14h8"/>',
 sales:'<path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z"/>',
 know:'<path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-7v16a2 2 0 0 1 2-2h5z"/>',
 board:'<path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M7 8h10M7 12h10M7 16h6"/>',
 admin:'<path d="M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6z"/><path d="M9 12l2 2 4-4"/>'};
const ico=n=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;
const MENUS=[['check','체크리스트','오픈 · 마감 확인','check','c1'],['pos','메뉴 · POS','제조법과 POS 사용','pos','c2'],['guide','고객 응대','응대 5단계와 매장 포인트','chat','c3'],['cat','술 카테고리','55종 정보와 재고 수량','bottle','c4'],['sales','판매 가이드','손님 유형별 추천 · 이벤트','sales','c5'],['know','전통주 지식','30초 설명법','know','c6'],['board','게시판','전달사항 · 메모','board','c7']];
const NAVS=[['home','홈','home'],...MENUS.map(m=>[m[0],m[1],m[3]])];
const SHORT={home:'홈',check:'체크',pos:'POS',guide:'응대',cat:'술',sales:'판매',know:'지식',board:'게시판'};

const OPEN=['근무자 이름·시각 기록','OPEN 팻말 · POS · 토스페이 켜기','냉/난방 · 조명 · 냉장고 조명 확인','어묵 준비 · 슬러시 확인','스피커 연결','입간판 · 촛불 · 바닥/테이블 청소'];
const CLOSE=['CLOSE 팻말 · 영업마감 · Windows 종료','냉/난방 · 히터 · 조명 OFF','냉장고 문 잠김 확인','어묵/슬러시 냉장 보관','입간판 · 촛불 · 화장실 · 창문 확인','최종 보안 확인'];
const STEPS=[['인사','"찾으시는 스타일 있으세요?"'],['취향 파악','도수 · 단맛/산미 · 향 · 예산 · 음식'],['2~3병 추천','선택지를 줄이고 차이를 선명하게'],['한 줄 설명','원료 → 향/맛 → 음용법'],['결제 · 포장','선결제 안내 · 보관법 · 선물 포장']];
const PRINC=[['먼저 묻고 추천','취향 · 예산 · 음식 · 선물 여부'],['세 병만 제안','선택지는 많을수록 어렵다'],['한 문장 스토리','지역 · 원료 · 양조 방식 중 하나'],['과장하지 않기','수상 · 희소성 · 재고는 확인된 정보만'],['마지막은 음용법','온도 · 잔 · 니트/하이볼 · 페어링'],['기록으로 연결','판매 · 재고 · 고객 요청사항 공유']];
const TASTES=['달콤함','산뜻함','과일향','묵직함','부드러움','드라이'];
const CATS=['전체','소주','약주','도자기','위스키','진','미드'];
const FOODS=[['meat','고기 · 구이 · 수육',/수육|돼지|갈비|한우|삼겹|목살|오리|스테이크|불고기|떡갈비|육전|편육|제육|닭|훈제|흑돼지|돔베/],['jeon','전 · 부침',/전$|빈대떡|전병|파전/],['sea','해산물 · 생선',/생선|고등어|갈치|옥돔|전복|문어|해물|해산|새우|도미|동태|명태|게장|보말|조림|숙회/],['hansik','한식 밥상 · 나물',/국시|냉면|찜|잡채|밥|죽|묵|나물|무침|두부|버섯/],['rich','기름진 안주 · 튀김',/깐풍기|탕수육|군만두|맛탕|닭구이/],['sweet','한과 · 디저트',/약과|곶감|한과|정과|강정|밤조림|호두|잣/]];
/* 예산 경계: 5만원 이하 0~50000 / 5~10만원 50001~100000 / 10만원 이상 100001~ */
const BUDGETS=[['u5','5만원 이하',0,50000],['5to10','5~10만원',50001,100000],['o10','10만원 이상',100001,Infinity]];
const bandOf=k=>BUDGETS.find(b=>b[0]===k);
const inBand=(price,b)=>price>=b[2]&&price<=b[3];
/* 술 · 비품 위치 안내 (2026-12-03 사진 기준) */
const LOCS=[
 {id:'bar',title:'바 아래 수납장',img:'img/locations/loc-bar.jpg',zones:[
  {label:'왼쪽 위',items:['홀짝세트']},
  {label:'오른쪽 위',items:['바이알','양반탈','양초','안동소주']},
  {label:'오른쪽 아래',items:['양반탈','도자기 박스']}]},
 {id:'pos',title:'POS · 슬러시 데스크',img:'img/locations/loc-pos.jpg',zones:[
  {label:'왼쪽 아래 수납',items:['화장지','포장지','방석']},
  {label:'가운데 왼쪽 서랍',items:['현금','영수증']},
  {label:'오른쪽 아래 (종이봉투 옆)',items:['포장지']}]},
 {id:'fridge',title:'냉장고 · 벽면 수납장',img:'img/locations/loc-fridge.jpg',zones:[
  {label:'왼쪽 위 상부장',items:['부직포','종이컵']},
  {label:'오른쪽 위 상부장',items:['홀짝세트']},
  {label:'가운데 냉장고',items:['약주','청주']},
  {label:'오른쪽 수납장',items:['담요','감열지','과자','컵','모기약']}]}
];
const LOC_ITEMS=[...new Set(LOCS.flatMap(l=>l.zones.flatMap(z=>z.items)))];
const ADMIN_PW='9999';

const S={tab:'home',cat:{type:'전체',taste:null,q:'',stock:'전체'},
 stock:store.get('stock',{}),logs:store.get('logs',[]),events:store.get('events',[]),worker:store.get('worker',''),
 board:[],
 chk:Object.assign({OPEN:[],CLOSE:[]},store.get('chk',{})),
 guide:0,admin:{q:'',stock:'전체'},locq:'',unlocked:false,
 sales:{mode:null,foods:[],tastes:[],budget:null,age:null,gender:'무관',sbudget:null,instock:false,done:false}};
const stockOf=id=>Number(S.stock[id])||0;
const stockTotal=()=>PRODUCTS.reduce((s,p)=>s+stockOf(p.id),0);
const inStockKinds=()=>PRODUCTS.filter(p=>stockOf(p.id)>0).length;

/* events */
function activeEvents(){const t=ymd();return S.events.filter(e=>e.on&&(!e.start||e.start<=t)&&(!e.end||e.end>=t))}
function evFor(p){return activeEvents().filter(e=>e.type!=='note'&&(e.target==='all'||e.target===p.id||e.target==='cat:'+p.cat)).sort((a,b)=>disc(p,b)-disc(p,a))[0]}
function disc(p,e){return e.type==='percent'?Math.round(p.price*e.value/100):Math.min(p.price,Number(e.value))}
function priceHtml(p){const e=evFor(p);if(!e)return `<span class="price">${won(p.price)}</span>`;return `<span class="price"><s>${won(p.price)}</s>${won(p.price-disc(p,e))}</span>`}
function evChips(p){const e=evFor(p);return e?`<span class="chip ev">${esc(e.title)}</span>`:''}

/* nav */
function nav(){
 $('#side').innerHTML=NAVS.map(n=>`<button class="nb ${S.tab===n[0]?'on':''}" data-tab="${n[0]}">${ico(n[2])}${n[1]}</button>`).join('')
  +`<button class="nb adm ${S.tab==='admin'?'on':''}" data-tab="admin">${ico('admin')}관리자 모드</button>`
  +'<div class="foot">SWALLOW LIQUOR SHOP<br>STAFF MANUAL · 2026</div>';
 $('#bottom').innerHTML=NAVS.map(n=>`<button class="${S.tab===n[0]?'on':''}" data-tab="${n[0]}" aria-label="${n[1]}">${ico(n[2])}${SHORT[n[0]]}</button>`).join('');
 const at=$('.admin-top');if(at)at.classList.toggle('on',S.tab==='admin');
}
const head=(e,t,p,extra='')=>`<div class="pg-h"><div><div class="eyebrow">${e}</div><h1>${t}</h1><p>${p}</p></div>${extra}</div>`;

/* ── 술 · 비품 위치 안내 ── */
function locSection(){
 const q=S.locq.trim().toLowerCase();
 const hit=it=>!!q&&it.toLowerCase().includes(q);
 const zoneHit=z=>!q||z.label.toLowerCase().includes(q)||z.items.some(hit);
 const locHit=L=>!q||L.title.toLowerCase().includes(q)||L.zones.some(zoneHit);
 const zonesHtml=L=>`<div class="loc-zones">${L.zones.map(z=>{
  const zh=zoneHit(z);
  return `<div class="loc-zone ${q?(zh?'hit':'dim'):''}"><span class="loc-lab">${esc(z.label)}</span><div class="loc-chips">${z.items.map(it=>`<span class="loc-chip ${hit(it)?'on':''}">${esc(it)}</span>`).join('')}</div></div>`;}).join('')}</div>`;
 return `<div class="card stack locsec" id="locsec">
  <div class="row sp"><h2>📍 술 · 비품 위치 안내</h2><span class="chip ${q?'t':''}">${q?'검색 중':'3개 구역'}</span></div>
  <p class="pad">사진을 누르면 크게 볼 수 있어요. 찾는 물건 이름을 치거나 아래 태그를 누르면 해당 구역이 바로 표시됩니다.</p>
  <input id="locq" type="search" placeholder="찾는 비품 · 술 이름 (예: 양반탈, 종이컵)" value="${esc(S.locq)}" aria-label="비품 위치 검색">
  <div class="loc-tags">${LOC_ITEMS.map(it=>`<button class="fchip ${q&&it.toLowerCase()===q?'on':''}" data-locq="${esc(it)}">${esc(it)}</button>`).join('')}</div>
  ${q&&!LOCS.some(locHit)?'<div class="empty">사진에 없는 이름입니다. 다른 이름으로 찾아보세요.</div>':''}
  <div class="loc-grid">${LOCS.map(L=>{const ok=locHit(L);return `<article class="loc-card ${q?(ok?'hit':'dim'):''}">
   <div class="row sp loc-hd"><b>${esc(L.title)}</b><span class="sub">${L.zones.length}구역</span></div>
   <button class="loc-photo" data-locz="${L.id}" aria-label="${esc(L.title)} 사진 크게 보기"><img src="${L.img}" alt="${esc(L.title)} 수납 위치 일러스트" loading="lazy"><span class="loc-zoom">⌕ 크게 보기</span></button>
   ${zonesHtml(L)}</article>`;}).join('')}</div>
  <p class="pad">사진은 2026년 12월 3일 기준입니다.</p>
 </div>`;
}
function sheetLoc(id){
 const L=LOCS.find(x=>x.id===id);if(!L)return;const sh=$('#sheet');sh.hidden=false;
 sh.innerHTML=`<div class="pn" role="dialog" aria-modal="true" aria-label="${esc(L.title)} 사진"><div class="row sp"><h2>${esc(L.title)}</h2><button class="btn o sm" data-close autofocus>닫기</button></div>
 <img class="loc-zoomimg" src="${L.img}" alt="${esc(L.title)} 수납 위치 일러스트" style="margin-top:12px">
 <div class="loc-zones" style="margin-top:14px">${L.zones.map(z=>`<div class="loc-zone"><span class="loc-lab">${esc(z.label)}</span><div class="loc-chips">${z.items.map(it=>`<span class="loc-chip">${esc(it)}</span>`).join('')}</div></div>`).join('')}</div></div>`;
}

/* ── 관리자 모드 잠금 (4자리 비밀번호) ── */
function closeLock(){const el=$('#lock');if(el){el.hidden=true;el.innerHTML=''}}
function lockModal(){
 let el=$('#lock');if(!el){el=document.createElement('div');el.id='lock';el.className='sheet';el.hidden=true;document.body.appendChild(el)}el.hidden=false;
 el.innerHTML=`<div class="pn lock-pn" role="dialog" aria-modal="true" aria-label="관리자 비밀번호">
  <div class="row sp"><div><div class="eyebrow">ADMIN</div><h2>관리자 모드</h2></div><button class="btn o sm" data-lk="close">닫기</button></div>
  <p class="sub" style="margin-top:6px">4자리 비밀번호를 입력하세요.</p>
  <input id="pwin" class="pwin" type="password" inputmode="numeric" autocomplete="off" maxlength="4" placeholder="" aria-label="관리자 비밀번호 4자리">
  <p class="lock-msg" id="lockmsg" role="status"></p>
  <div class="keypad">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-lk="${n}">${n}</button>`).join('')}<button data-lk="del" aria-label="지우기">⌫</button><button data-lk="0">0</button><button data-lk="ok" class="ok">확인</button></div>
 </div>`;
 setTimeout(()=>{const i=$('#pwin');if(i)i.focus()},60);
}
function tryPw(){
 const el=$('#lock'),inp=$('#pwin');if(!el||el.hidden||!inp)return;
 if(inp.value.trim()===ADMIN_PW){closeLock();S.unlocked=true;S.tab='admin';render();scrollTo(0,0);toast('관리자 모드 열림');return}
 inp.value='';inp.focus();
 const m=$('#lockmsg');if(m){m.textContent='비밀번호가 맞지 않습니다. 다시 입력해 주세요.';m.classList.add('bad')}
 const pn=el.querySelector('.pn');if(pn){pn.classList.remove('shake');void pn.offsetWidth;pn.classList.add('shake')}
 try{if(navigator.vibrate)navigator.vibrate(60)}catch(e){}
}
function askAdmin(){
 if(S.unlocked){S.tab='admin';render();scrollTo(0,0);return}
 lockModal();
}
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,3200)}
function addLog(kind,name,note=''){S.logs.unshift({at:new Date().toISOString(),kind,name,note});S.logs=S.logs.slice(0,500);store.set('logs',S.logs)}
const logTxt=l=>`${stamp(new Date(l.at))}`;
const logList=(arr)=>arr.length?arr.map(l=>`<div class="logrow"><span><b>${esc(l.kind)}</b> · ${esc(l.name||'이름 없음')}${l.note?` <span class="sub">(${esc(l.note)})</span>`:''}</span><span class="sub">${logTxt(l)}</span></div>`).join(''):'<div class="empty">아직 기록이 없습니다.</div>';

/* ── 게시판 (Supabase 공유 DB · public.board_posts) ── */
const SB={url:'https://fqtimfznuilldpmybszl.supabase.co',key:'sb_publishable_WhILat-v8V9FwXPZZwHHHg_B320XvbH'};
const bd={loading:true,error:''};
const drafts={h:{author:'',text:''},b:{author:'',text:''}};
async function sbReq(path,opts={}){
 const res=await fetch(SB.url+'/rest/v1/'+path,Object.assign({},opts,{headers:Object.assign({apikey:SB.key,Authorization:'Bearer '+SB.key,'Content-Type':'application/json'},opts.headers||{})}));
 if(!res.ok){let msg='HTTP '+res.status;try{const j=await res.json();msg=j.message||j.hint||j.details||msg}catch(e){}throw new Error(msg)}
 const txt=await res.text();return txt?JSON.parse(txt):null;
}
const bdWhen=iso=>{const d=new Date(iso);if(isNaN(d))return '';const now=new Date();
 const head=d.getFullYear()===now.getFullYear()?`${d.getMonth()+1}월 ${d.getDate()}일`:`${d.getFullYear()}.${d.getMonth()+1}.${d.getDate()}`;
 return `${head} (${DAYS[d.getDay()]}) ${pad(d.getHours())}:${pad(d.getMinutes())}`};
const bdPost=(p,acts)=>{const canDel=!!acts&&S.unlocked;
 return `<article class="bpost"><div class="row sp bpost-hd"><span class="bwho">${esc(p.author||'이름 없음')}</span><span class="bdate">${esc(bdWhen(p.created_at))}</span></div>
  <p class="btx">${esc(p.content)}</p>${canDel?`<div class="row bacts"><button class="btn o sm" data-ba="del" data-id="${esc(p.id)}">삭제</button></div>`:''}</article>`};
function bdList(posts,acts){
 if(bd.error&&!posts.length)return `<div class="tip warn"><h3>게시판을 불러오지 못했습니다</h3><p>${esc(bd.error)}</p><button class="btn o sm" data-a="breload">다시 불러오기</button></div>`;
 if(bd.loading&&!posts.length)return '<div class="empty">게시판을 불러오는 중…</div>';
 if(!posts.length)return '<div class="empty">아직 남긴 글이 없습니다. 첫 글을 남겨 보세요.</div>';
 return posts.map(p=>bdPost(p,acts)).join('')+(bd.error?`<p class="sub">최신 목록을 불러오지 못했습니다. ${esc(bd.error)}</p>`:'');
}
function bdForm(){
 const d=drafts.b;
 return `<div class="card stack bform"><div class="row sp"><div><div class="eyebrow">NEW</div><h2>새 글 쓰기</h2></div></div>
  <div class="row bq"><label class="f">작성자<input id="ba" data-df="b" value="${esc(d.author||S.worker||'')}" placeholder="이름" autocomplete="off"></label></div>
  <label class="f">내용<textarea id="bt" data-df="b" rows="4" placeholder="직원끼리 전달할 내용이나 메모를 남겨 주세요.">${esc(d.text)}</textarea></label>
  <button class="btn" data-a="badd" data-src="b">글 남기기</button></div>`;
}
function bdHomeBlock(){
 const posts=S.board.slice(0,3),n=S.board.length,d=drafts.h;
 return `<div class="card stack boardhome" id="boardhome"><div class="row sp"><div><div class="eyebrow">BOARD</div><h2>게시판</h2></div><span class="row" style="gap:8px"><span class="chip">${n}개 글</span><button class="btn o sm" data-tab="board">전체 보기</button></span></div>
  <p class="pad">전달할 내용이나 메모를 바로 남길 수 있어요. 남긴 글은 다른 기기에서도 함께 보입니다.</p>
  <textarea id="ht" data-df="h" rows="2" placeholder="전달할 내용을 남겨 주세요">${esc(d.text)}</textarea>
  <div class="row bq"><label class="f">작성자<input id="ha" data-df="h" value="${esc(d.author||S.worker||'')}" placeholder="이름" autocomplete="off"></label></div>
  <button class="btn" data-a="badd" data-src="h">게시판에 남기기</button>
  <div class="bposts">${bdList(posts,true)}</div>
  ${n>3?`<button class="btn o" data-tab="board">게시판 글 ${n}개 모두 보기</button>`:''}</div>`;
}
async function loadBoard(){
 bd.loading=true;render();
 try{
  const rows=await sbReq('board_posts?select=id,author,content,created_at&order=created_at.desc&limit=300');
  S.board=Array.isArray(rows)?rows:[];bd.loading=false;bd.error='';
 }catch(e){bd.loading=false;bd.error=(e&&e.message)?e.message:'연결 실패'}
 render();
}
let bdSaving=false;
async function boardAdd(text,author,src){
 if(bdSaving){toast('저장 중입니다. 잠시만 기다려 주세요');return}
 bdSaving=true;
 try{
  await sbReq('board_posts',{method:'POST',headers:{Prefer:'return=representation'},body:JSON.stringify({author:author||'이름 없음',content:text})});
  drafts[src]={author,text:''};toast('게시판에 남겼습니다');
 }catch(e){bdSaving=false;toast('저장하지 못했습니다: '+((e&&e.message)||'연결 실패'));render();return}
 bdSaving=false;
 await loadBoard();
}
async function boardDel(id){
 const p=S.board.find(x=>String(x.id)===String(id));
 if(!confirm(`이 글을 지울까요?\n\n${(p?p.content:'').slice(0,80)}`))return;
 try{await sbReq('board_posts?id=eq.'+encodeURIComponent(id),{method:'DELETE'});toast('글을 삭제했습니다')}
 catch(e){toast('삭제하지 못했습니다: '+((e&&e.message)||'연결 실패'));return}
 await loadBoard();
}

const V={
home(){
 const today=S.logs.filter(l=>new Date(l.at).toDateString()===new Date().toDateString()).slice(0,6);
 return `<div class="pg-h"><div><div class="eyebrow">${stamp().slice(0,-6)}</div><h1>오늘의 매장</h1><p>전통을 담은 잔, 정성을 담은 서비스</p></div></div>
 <div class="stack"><div class="card"><h2>근무 기록</h2>
 <div class="row" style="margin-top:12px"><label class="f">근무자 이름<input id="worker" value="${esc(S.worker)}" placeholder="이름 입력" autocomplete="off"></label><button class="btn" data-a="open" style="align-self:flex-end">오픈 시작</button></div>
 <p class="pad" style="margin-top:8px">버튼을 누르면 근무자 이름과 날짜, 시간이 자동으로 저장됩니다.</p>
 ${S.unlocked?`<div style="margin-top:10px">${logList(today.filter(l=>l.kind==='오픈 시작'))}</div>`:'<p class="sub" style="margin-top:10px">🔒 근무 기록은 관리자 모드에서 확인할 수 있습니다.</p>'}</div>
 ${bdHomeBlock()}
 <div class="menu-grid">${MENUS.map(m=>`<button class="mcard" data-tab="${m[0]}"><span class="ib ${m[4]}">${ico(m[3])}</span><b>${m[1]}</b><small>${m[2]}</small></button>`).join('')}</div></div>`},

check(){
 const box=(k,L)=>`<div class="card stack"><div class="row sp"><h2>${k}</h2><span class="chip ${S.chk[k].length===L.length?'g':''}">${S.chk[k].length}/${L.length}</span></div>
 ${L.map((t,i)=>`<button class="chk ${S.chk[k].includes(i)?'on':''}" data-k="${k}" data-i="${i}" aria-pressed="${S.chk[k].includes(i)}"><span class="bx">${S.chk[k].includes(i)?'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.5"><path d="M4 12l5 5L20 6"/></svg>':''}</span><span>${t}</span></button>`).join('')}
 <button class="btn ${k==='CLOSE'?'r':''}" data-a="done" data-k="${k}">${k==='OPEN'?'오픈 완료 기록':'클로즈 완료 기록'}</button></div>`;
 return head('01 오픈 · 마감','체크리스트','마지막 3분 확인: 냉장고 · 화기 · 창문 · 화장실 · POS',`<div class="row"><span class="chip ${S.worker?'g':'r'}">${S.worker?esc(S.worker)+' 근무자':'근무자 미입력 · 홈에서 입력'}</span></div>`)+
 `<div class="stack"><div class="cols2">${box('OPEN',OPEN)}${box('CLOSE',CLOSE)}</div>
 <div class="card"><h2>완료 기록</h2>${S.unlocked?`<div style="margin-top:8px">${logList(S.logs.filter(l=>/완료/.test(l.kind)).slice(0,10))}</div>`:'<p class="sub" style="margin-top:8px">🔒 완료 기록은 관리자 모드에서 확인할 수 있습니다.</p>'}</div>${locSection()}</div>`},

pos(){
 const step=(arr)=>`<div class="step">${arr.map((s,i)=>`${i?'<span class="ar">→</span>':''}<span class="s">${s}</span>`).join('')}</div>`;
 return `<div class="poscreen"><button class="pos-hot" data-hot="admin" aria-label="관리자 모드 (왼쪽 윗부분 두 번 클릭)"></button>`+head('02 메뉴 · POS','메뉴 · POS','POS 사용법과 메뉴 제조 기준')+`<div class="stack">
 <div class="grid g3">
 <div class="card"><span class="chip g">POS</span><h2 style="margin:8px 0">POS 작동법</h2>${step(['전원 켜기','화면의 매장 아이콘 클릭'])}</div>
 <div class="card"><span class="chip t">관리자</span><h2 style="margin:8px 0">관리자모드</h2><div class="step"><span class="s">왼쪽 위 두 번 클릭</span></div><p class="sub" style="margin-top:8px">비밀번호 입력 후 관리자 모드</p></div>
 <div class="card"><span class="chip r">환불</span><h2 style="margin:8px 0">환불 · 반품</h2>${step(['관리자 모드','영수증 조회','결제건 확인','환불/반품'])}</div></div>
 <div class="tip warn"><h3>현금 결제도 POS 입력</h3><p>고객 현금 결제도 반드시 POS에 입력해 장부와 실제 잔액이 맞도록 합니다.</p></div>
 <div class="grid g3">
 <div class="card"><span class="chip t">어묵</span><h2 style="margin:8px 0">어묵 육수</h2><p>물 10L + 오뎅다시 200ml + 채소액 100ml</p><p class="sub" style="margin-top:8px">60℃ 유지 · 추가 어묵 3~4분</p></div>
 <div class="card"><span class="chip g">하이볼</span><h2 style="margin:8px 0">하이볼</h2><p>주류 30ml + 건레몬 + 토닉</p><p class="sub" style="margin-top:8px">얼음과 탄산 비율을 일정하게 유지합니다.</p></div>
 <div class="card"><span class="chip r">잔술</span><h2 style="margin:8px 0">잔술</h2><p>한 잔 30ml 제공</p><p class="sub" style="margin-top:8px">HOT 잔술은 100ml 기준으로 가열합니다.</p></div></div></div></div>`},

guide(){
 const tips=[
 ['warn','연령 확인은 모든 손님에게','외모와 상관없이 실물 신분증(주민등록증·운전면허증·모바일 신분증)으로 나이와 본인 여부를 확인합니다. 어른 심부름이라도 청소년에게는 판매할 수 없고, 위반 시 2년 이하의 징역 또는 2천만원 이하의 벌금이 규정돼 있어요.',[['생활법령정보','https://easylaw.go.kr/CSP/CSP/CnpClsMain.laf?popMenu=ov&csmSeq=718&ccfNo=3&cciNo=2&cnpClsNo=5'],['인천 부평구 안내(19세 미만 판매금지 표시 의무)','https://www.icbp.go.kr/dong/bbs/bbsMsgDetail.do?msg_seq=34562&bcd=dong_notice&dong=sangok4&pgno=403']]],
 ['','보관 상태가 품질입니다','증류주는 직사광선과 급격한 온도 변화를 피해 서늘하고 어두운 곳에 세워서 보관하는 것이 일반적입니다(15~20℃ 안팎 권장). 탁주·약주 같은 발효주는 냉장 보관과 빠른 소진이 안전하니 제품 라벨의 보관 방법을 우선 확인하세요.',[['발렌타인 보관 가이드','https://www.ballantines.com/ko-kr/blog/%EC%9C%84%EC%8A%A4%ED%82%A4-%EB%B3%B4%EA%B4%80/']]],
 ['','도수와 음용 방법을 함께 안내','55종 중에는 50도 이상 제품도 있습니다. 고도수 제품은 작은 잔, 소량, 물이나 얼음 등 음용법을 먼저 알려 주면 첫 구매 만족도가 높습니다.',[]],
 ['','확인되지 않은 정보는 단정하지 않기','술 도감 자료에 확인 필요로 표시된 제품(예: 일엽편주 약주, 선비진 등)은 원료와 제조 방식을 단정해서 설명하지 말고 라벨을 함께 확인합니다.',[]],
 ['','선물 손님은 예산과 포장부터','받는 분의 연령대와 예산, 병 디자인(도자기 병 등)이 선택 기준이 되는 경우가 많습니다. 포장 가능 여부와 보관법을 함께 안내하세요.',[]],
 ['','재고와 POS 숫자 맞추기','판매 후 술 카테고리의 수량을 바로 줄여 두면 품절 안내와 재입고 판단이 쉬워집니다.',[]]];
 return head('03 고객 응대','고객 응대','인사부터 포장까지 5단계와 매장에서 특히 신경 쓸 점')+`<div class="stack">
 <div class="card"><h2>응대 5단계</h2><div class="stack" style="gap:10px;margin-top:14px">${STEPS.map((s,i)=>`<button class="chk gstep ${S.guide>i?'on':''}" data-g="${i}" aria-pressed="${S.guide>i}"><span class="num-b">${i+1}</span><span><b>${s[0]}</b><br><small class="sub">${s[1]}</small></span></button>`).join('')}</div></div>
 <div><h2 style="margin-bottom:12px">바틀샵에서 특히 신경 쓸 점</h2><div class="stack">${tips.map(t=>`<div class="tip ${t[0]}"><h3>${t[1]}</h3><p>${t[2]}</p>${t[3].length?`<div class="src">출처: ${t[3].map(s=>`<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join(' · ')}</div>`:''}</div>`).join('')}</div></div>
 <div><h2 style="margin-bottom:12px">서비스 원칙 6</h2><div class="grid g3">${PRINC.map((x,i)=>`<div class="card principle"><span class="num-b" style="background:var(--green)">${i+1}</span><div><h3>${x[0]}</h3><p class="sub">${x[1]}</p></div></div>`).join('')}</div></div></div>`},

cat(){
 const c=S.cat;
 const list=PRODUCTS.filter(p=>(c.type==='전체'||p.cat===c.type)&&(!c.taste||p.tastes.includes(c.taste))&&(!c.q||(p.name+p.cat+p.tastes.join('')).includes(c.q))&&(c.stock==='전체'||(c.stock==='있음'?stockOf(p.id)>0:stockOf(p.id)===0)));
 const total=stockTotal(),kinds=inStockKinds();
 return head('04 술 카테고리','술 카테고리','사진 아래에서 바로 수량을 입력해 재고를 파악합니다.',`<div class="row"><span class="chip g">재고 ${total}병</span><span class="chip">${kinds}/${PRODUCTS.length}종 보유</span></div>`)+
 `<div class="stack"><input id="q" type="search" placeholder="술 이름 검색" value="${esc(c.q)}">
 <div class="fgroup"><span class="flabel">종류</span><div class="chips">${CATS.map(t=>`<button class="fchip ${c.type===t?'on':''}" data-type="${t}">${t}</button>`).join('')}</div></div>
 <div class="fgroup"><span class="flabel">맛</span><div class="chips">${TASTES.map(t=>`<button class="fchip ${c.taste===t?'on':''}" data-taste="${t}" style="${c.taste===t?'':'border-style:dashed'}">${t}</button>`).join('')}</div></div>
 <div class="fgroup"><span class="flabel">재고</span><div class="chips">${['전체','있음','없음'].map(t=>`<button class="fchip ${c.stock===t?'on':''}" data-stockf="${t}">재고 ${t}</button>`).join('')}</div></div>
 <div class="grid g4 pg">${list.map(p=>`<div class="card pcard"><button class="open" data-p="${p.id}" aria-label="${esc(label(p))} 상세"><img class="ph" src="${img(p)}" alt="${esc(p.name)}" loading="lazy" width="300" height="300"><div class="bd"><h3>${esc(p.name)}</h3><div class="meta">${p.abv}도 · ${p.vol}ml</div>${priceHtml(p)}<div class="row" style="gap:4px">${evChips(p)}</div></div></button>
 <div class="qrow"><span class="chip g">${p.cat}</span><span class="qty"><button data-q="${p.id}" data-d="-1" aria-label="${esc(label(p))} 수량 감소">−</button><input class="n" type="number" min="0" inputmode="numeric" data-qi="${p.id}" value="${stockOf(p.id)}" aria-label="수량 직접 입력"><button data-q="${p.id}" data-d="1" aria-label="${esc(label(p))} 수량 증가">+</button></span></div></div>`).join('')||'<div class="empty">조건에 맞는 술이 없습니다.</div>'}</div></div>`},

sales(){
 const s=S.sales,ev=S.events;
 const chipsOf=(arr,key,sel,multi=true)=>`<div class="chips">${arr.map(a=>{const v=Array.isArray(a)?a[0]:a,l=Array.isArray(a)?a[1]:a;const on=multi?sel.includes(v):sel===v;return `<button class="fchip ${on?'on':''}" data-s="${key}" data-v="${v}">${l}</button>`}).join('')}</div>`;
 let form='';
 form+=`<div class="big-choice"><button class="${s.mode==='self'?'on':''}" data-s="mode" data-v="self">본인이 마실 거예요<small>안주와 취향으로 추천</small></button><button class="${s.mode==='gift'?'on':''}" data-s="mode" data-v="gift">선물할 거예요<small>연령 · 성별 · 예산으로 추천</small></button></div>`;
 if(s.mode==='self')form+=`<div class="card stack"><div class="opt"><h3>어떤 안주와 마실 건가요? (복수 선택)</h3>${chipsOf(FOODS.map(f=>[f[0],f[1]]),'foods',s.foods)}</div><div class="opt"><h3>원하는 맛 (선택)</h3>${chipsOf(TASTES,'tastes',s.tastes)}</div><div class="opt"><h3>예산 (선택)</h3>${chipsOf(BUDGETS.map(b=>[b[0],b[1]]),'budget',s.budget,false)}</div><label class="chk" style="min-height:48px"><input type="checkbox" data-s="instock" ${s.instock?'checked':''} style="width:22px;height:22px;min-height:0"> <span>재고가 있는 술만 추천</span></label><button class="btn" data-a="recommend" ${s.foods.length||s.tastes.length?'':'disabled'}>추천 보기</button></div>`;
 if(s.mode==='gift')form+=`<div class="card stack"><div class="opt"><h3>받는 분의 연령대</h3>${chipsOf(['20대','30대','40대','50대','60대 이상'],'age',s.age,false)}</div><div class="opt"><h3>성별</h3>${chipsOf(['여성','남성','무관'],'gender',s.gender,false)}</div><div class="opt"><h3>예산</h3>${chipsOf(BUDGETS.map(b=>[b[0],b[1]]),'sbudget',s.sbudget,false)}</div><label class="chk" style="min-height:48px"><input type="checkbox" data-s="instock" ${s.instock?'checked':''} style="width:22px;height:22px;min-height:0"> <span>재고가 있는 술만 추천</span></label><button class="btn" data-a="recommend" ${s.age&&s.sbudget?'':'disabled'}>추천 보기</button></div>`;
 let res='';
 if(s.done&&s.res){res=`<div class="card stack"><h2>추천 ${s.res.length}선</h2>${s.res.length?s.res.map((r,i)=>`<button class="rank open" data-p="${r.p.id}" style="text-align:left"><span class="no">${i+1}</span><img src="${img(r.p)}" alt="${esc(r.p.name)}"><span><b>${esc(label(r.p))}</b> <span class="chip g">${r.p.cat}</span><br>${priceHtml(r.p)} <span class="sub">· ${r.p.abv}도 · 재고 ${stockOf(r.p.id)}병</span><br><span class="sub">${esc(r.why)}</span><br><span style="font-size:13.5px">${esc(r.p.short[0]||'')}</span></span></button>`).join(''):'<div class="empty">조건에 맞는 술이 없습니다. 예산이나 재고 조건을 바꿔 보세요.</div>'}<p class="pad">맛 표현은 매장 감각 기준이며 개인 취향에 따라 달라질 수 있습니다. 연령·성별 기준은 참고용이므로 손님의 취향 확인이 우선입니다.</p></div>`}
 const act=activeEvents();
 const evForm=`<div class="card stack" id="evform"><h2>이벤트 등록</h2><div class="row"><label class="f" style="flex:2">이벤트 이름<input id="evt" placeholder="예: 연말 선물 세일"></label><label class="f">유형<select id="evy"><option value="percent">% 할인</option><option value="amount">금액 할인</option><option value="note">안내 문구(증정 등)</option></select></label><label class="f">값<input id="evv" type="number" placeholder="예: 10"></label></div><div class="row"><label class="f">시작일<input id="evs" type="date" value="${ymd()}"></label><label class="f">종료일<input id="eve" type="date"></label><label class="f">대상<select id="evg"><option value="all">전체 술</option>${CATS.slice(1).map(c=>`<option value="cat:${c}">${c} 전체</option>`).join('')}<optgroup label="개별 술">${PRODUCTS.map(p=>`<option value="${p.id}">${esc(label(p))}</option>`).join('')}</optgroup></select></label></div><label class="f">설명 (선택)<input id="evd" placeholder="손님에게 안내할 문구"></label><button class="btn" data-a="addev">이벤트 추가</button></div>`;
 const evList=`<div class="card"><h2>등록된 이벤트</h2>${ev.length?ev.map(e=>`<div class="logrow" style="align-items:center"><span><b>${esc(e.title)}</b> <span class="chip ${e.on?'g':''}">${e.on?'진행':'꺼짐'}</span><br><span class="sub">${esc(e.start||'')} ~ ${esc(e.end||'기한 없음')} · ${e.type==='percent'?e.value+'% 할인':e.type==='amount'?won(e.value)+' 할인':'안내'} · ${tgtName(e.target)}${e.desc?' · '+esc(e.desc):''}</span></span><span class="row" style="gap:6px;flex-wrap:nowrap"><button class="btn o sm" data-evt="${e.id}">${e.on?'끄기':'켜기'}</button><button class="btn o sm" data-evd="${e.id}" aria-label="삭제">삭제</button></span></div>`).join(''):'<div class="empty">등록된 이벤트가 없습니다.</div>'}</div>`;
 return head('05 판매 가이드','판매 가이드','손님 유형에 맞춰 2~3가지를 추천합니다.')+`<div class="stack">${act.length?`<div class="tip"><h3>진행 중인 이벤트</h3>${act.map(e=>`<p><b>${esc(e.title)}</b> · ${e.type==='percent'?e.value+'% 할인':e.type==='amount'?won(e.value)+' 할인':'안내'} · ${tgtName(e.target)}${e.desc?' · '+esc(e.desc):''}</p>`).join('')}</div>`:''}${form}${res}${evList}${evForm}</div>`},

know(){
 const flow=[['쌀','술의 바탕이 되는 곡물을 준비해요.'],['누룩','누룩이 곡물의 전분을 당으로 바꾸도록 도와줘요.'],['발효','시간이 지나며 향과 알코올이 만들어져요.'],['여과','맑게 거르거나 탁하게 남기는 방식으로 결이 달라져요.'],['숙성','필요에 따라 맛을 다듬고 향을 차분하게 만들어요.'],['완성','같은 시작점에서도 전혀 다른 술이 완성돼요.']];
 const types=[['takju','탁주','5–12%','편하게 마시는 친근한 술','막걸리를 떠올리면 가장 쉬워요. 부드럽고 구수한 인상이 있어요.'],['yakju','약주','12–20%','차분하고 섬세한 술','맑은 발효주라 향을 천천히 즐기기 좋아요. 한식과도 잘 어울려요.'],['soju','소주(증류식)','35–50%','선명하고 강한 술','증류를 거쳐 향과 도수가 또렷해져요. 위스키나 바이주를 좋아하는 분도 흥미롭게 느껴요.']];
 const q=[['누룩이란?','전분을 당으로 바꾸는 효소와 발효를 돕는 미생물이 함께 작용하는 전통 발효제입니다.'],['발효주 vs 증류주','발효액 자체를 마시는 술이 발효주, 증류해 향과 알코올을 농축한 술이 증류주입니다.'],['약주 vs 청주','법적 분류와 전통적 용례가 다를 수 있으니 구분해서 안내합니다.'],['초록병 소주와 차이','증류식 소주는 원료를 발효·증류해 쌀·밀·과일 등 원재료의 향을 살릴 수 있습니다.']];
 const a=(t,u)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
 return head('06 전통주 지식','전통주 지식','손님에게 30초 안에 설명하는 법')+`<div class="stack">
 <div><h2 style="margin-bottom:12px">30초 설명법</h2><div class="grid g2">${q.map(k=>`<div class="card"><h3>${k[0]}</h3><p style="margin-top:6px">${k[1]}</p></div>`).join('')}</div></div>
 <div><h2 style="margin-bottom:12px">술이 만들어지는 과정</h2><div class="flow">${flow.map((f,i)=>`<div><span class="n">${i+1}</span><b>${f[0]}</b><span class="sub">${f[1]}</span></div>`).join('')}</div></div>
 <div class="types"><h2 style="margin-bottom:12px">세 가지 술의 차이</h2><div class="grid g3">${types.map(t=>`<div class="card"><img src="img/learn/learn-${t[0]}.webp" alt="${t[1]}" loading="lazy"><div class="row sp"><h3>${t[1]}</h3><span class="chip t">${t[2]}</span></div><p style="margin-top:6px"><b>${t[3]}</b></p><p class="sub" style="margin-top:4px">${t[4]}</p></div>`).join('')}</div></div>
 <div class="card"><h2>전통주의 법적 정의</h2><p style="margin-top:8px">전통주산업법은 전통주를 크게 두 갈래로 봅니다. 민속주는 주류 분야 무형유산 보유자나 대한민국식품명인이 만든 술이고, 지역특산주는 농어업경영체·생산자단체가 제조장 소재지와 인접 시·군·구의 농산물을 주원료로 만든 술입니다. 그래서 모든 증류식 소주나 막걸리가 곧바로 전통주는 아닙니다.</p><div class="src">출처: ${a('국가법령정보센터','https://www.law.go.kr/lsInfoP.do?lsiSeq=289589')} · ${a('한겨레21','https://h21.hani.co.kr/arti/culture/culture_general/52219.html')}</div></div>
 <div class="card"><h2>덧술 횟수로 나누는 전통주</h2><p style="margin-top:8px">쌀과 누룩으로 한 번 빚으면 단양주, 여기에 쌀과 누룩을 더해 다시 발효시키는 덧술을 한 번 하면 이양주, 두 번 하면 삼양주입니다. 덧술이 늘수록 도수와 풍미의 깊이가 달라지는 경향이 있다고 설명합니다.</p><div class="src">출처: ${a('K-공감 정책주간지','https://gonggam.korea.kr/newsContentView.es?mid=a12502000000&news_id=ea9d6933-c880-4b48-86c7-ead40f70741d&nPage=1&b_list=9')} · ${a('한잔백과','https://hanjanpedia.com/cheongju-yakju/danyangju-vs-iyangju-vs-samyangju/')}</div></div>
 <div class="card"><h2>증류식 소주 vs 희석식 소주</h2><table style="margin-top:8px"><tr><th></th><th>증류식 소주</th><th>희석식 소주</th></tr><tr><td>만드는 법</td><td>곡물을 발효한 술을 단식 증류</td><td>연속 증류로 만든 주정을 물로 희석</td></tr><tr><td>맛과 향</td><td>원료의 향이 남을 수 있음</td><td>무색무미에 가까운 주정 기반</td></tr></table><div class="src">출처: ${a('한식포털','https://www.hansik.or.kr/magazines/list/magazineDetail/55/3303')} · ${a('한국일보','https://www.hankookilbo.com/news/article/A2022053015110000024')}</div></div>
 <div class="tip"><h3>설명할 때 주의</h3><p>전통주의 정의와 개별 제품의 제조 방식은 다릅니다. 제품별 원료와 제조법은 술 카테고리의 상세 설명과 라벨을 함께 확인하고, 확인되지 않은 내용은 단정하지 않습니다.</p></div></div>`},

board(){
 const list=S.board;
 return head('07 게시판','게시판','직원과 사장님이 전달사항 · 메모를 남기는 곳입니다. 남긴 글은 인터넷에 저장되어 다른 기기에서도 함께 보입니다.',`<div class="row"><span class="chip g">${list.length}개 글</span>${S.unlocked?'<span class="chip t">관리자 모드 · 삭제 가능</span>':'<span class="chip">🔒 삭제는 관리자 모드</span>'}</div>`)+
 `<div class="stack">${bdForm()}
 <div class="card stack"><div class="row sp"><h2>게시판 글</h2><span class="row" style="gap:8px"><span class="sub">최신순</span><button class="btn o sm" data-a="breload">새로고침</button></span></div>
  <div class="bposts">${bdList(list,true)}</div></div></div>`},

admin(){
 const total=stockTotal(),holds=inStockKinds(),outs=PRODUCTS.length-holds;
 const catRows=CATS.slice(1).filter(c=>PRODUCTS.some(p=>p.cat===c)).map(c=>{
  const items=PRODUCTS.filter(p=>p.cat===c);const b=items.reduce((s,p)=>s+stockOf(p.id),0);const h=items.filter(p=>stockOf(p.id)>0).length;
  return {c,b,h,n:items.length};
 });
 /* 근무 기록: 날짜별 묶음, 최신 날짜부터 */
 const byDate={};S.logs.forEach(l=>{const d=ymd(new Date(l.at));(byDate[d]=byDate[d]||[]).push(l)});
 const dates=Object.keys(byDate).sort().reverse();
 const logHtml=dates.length?dates.map(d=>{
  const rows=byDate[d].slice().sort((a,b)=>new Date(b.at)-new Date(a.at));
  return `<div class="daygrp"><div class="dayhd"><b>${dateLabel(d)}</b><span class="sub">${rows.length}건</span></div>${rows.map(l=>`<div class="logrow"><span><b>${esc(l.kind)}</b> · ${esc(l.name||'이름 없음')}${l.note?` <span class="sub">(${esc(l.note)})</span>`:''}</span><span class="sub">${hm(l.at)}</span></div>`).join('')}</div>`;
 }).join(''):'<div class="empty">아직 근무 기록이 없습니다.</div>';
 /* 재고 일람 */
 const a=S.admin;
 const list=PRODUCTS.filter(p=>(!a.q||(p.name+p.cat).includes(a.q))&&(a.stock==='전체'||(a.stock==='품절'?stockOf(p.id)===0:stockOf(p.id)>0)));
 const tableHtml=PRODUCTS.length?`<div class="scrollx"><table class="inv"><thead><tr><th>술 이름</th><th>카테고리</th><th>도수/용량</th><th class="r-al">가격</th><th class="r-al">재고</th><th>상태</th><th class="c-al">수량</th></tr></thead><tbody>
 ${list.map(p=>{const q=stockOf(p.id);return `<tr class="${q===0?'out':''}"><td><button class="named" data-p="${p.id}">${esc(p.name)}</button></td><td><span class="chip">${p.cat}</span></td><td class="sub">${p.abv}도 · ${p.vol}ml</td><td class="r-al">${won(p.price)}</td><td class="r-al num">${q}</td><td>${q>0?'<span class="chip g">보유</span>':'<span class="chip r">품절</span>'}</td><td><span class="qty sm"><button data-q="${p.id}" data-d="-1" aria-label="${esc(label(p))} 수량 감소">−</button><input class="n" type="number" min="0" inputmode="numeric" data-qi="${p.id}" value="${q}" aria-label="수량 직접 입력"><button data-q="${p.id}" data-d="1" aria-label="${esc(label(p))} 수량 증가">+</button></span></td></tr>`}).join('')||'<tr><td colspan="7"><div class="empty">조건에 맞는 술이 없습니다.</div></td></tr>'}</tbody></table></div>`:'';
 return head('관리자 모드','관리자 모드','근무 기록과 전체 재고를 한눈에 확인합니다.',`<div class="row"><button class="btn o sm" data-a="lock">🔒 잠금</button></div>`)+`<div class="stack">
 <div class="grid g3 tiles">
  <div class="card tile"><span class="sub">총 재고</span><div class="big">${total}<small style="font-size:15px">병</small></div></div>
  <div class="card tile"><span class="sub">보유 품목</span><div class="big">${holds}<small style="font-size:15px"> / ${PRODUCTS.length}종</small></div></div>
  <div class="card tile"><span class="sub">품절 품목</span><div class="big">${outs}<small style="font-size:15px">종</small></div></div>
 </div>
 <div class="card stack"><div class="row sp"><h2>게시판 관리</h2><span class="row" style="gap:8px"><span class="chip">${S.board.length}개 글</span><button class="btn o sm" data-a="breload">새로고침</button></span></div>
  <p class="pad">직원들이 남긴 글을 확인하고 개별 글을 삭제할 수 있습니다.</p>
  <div class="bposts">${bdList(S.board,true)}</div></div>
 <div class="card stack"><h2>카테고리별 재고</h2>
  ${catRows.map(r=>`<div class="catrow"><div class="row sp" style="gap:6px"><b>${r.c}</b><span class="sub">${r.b}병 · ${r.h}/${r.n}종 보유</span></div><div class="bar"><i style="width:${Math.round(r.h/r.n*100)}%"></i></div></div>`).join('')}
 </div>
 <div class="card stack"><div class="row sp"><h2>근무 기록</h2><button class="btn o sm" data-a="logreset">기록 초기화</button></div>
  <p class="pad">오픈 시작 · 오픈 완료 · 클로즈 완료를 누른 순간의 이름과 시각이 자동으로 쌓입니다.</p>
  <div class="logs">${logHtml}</div></div>
 <div class="card stack"><div class="row sp"><h2>전체 술 재고 일람</h2><span class="sub">${list.length}종 표시</span></div>
  <input id="aq" type="search" placeholder="술 이름 검색" value="${esc(a.q)}">
  <div class="chips">${['전체','보유','품절'].map(t=>`<button class="fchip ${a.stock===t?'on':''}" data-astock="${t}">${t}</button>`).join('')}</div>
  ${tableHtml}</div></div>`}
};
const tgtName=t=>t==='all'?'전체 술':String(t).startsWith('cat:')?t.slice(4)+' 전체':(P[t]?label(P[t]):'-');

/* recommendation engine */
function recommend(){
 const s=S.sales;let rows=[];
 for(const p of PRODUCTS){
  let sc=0,why=[];
  if(s.instock&&stockOf(p.id)<1)continue;
  if(s.mode==='self'){
   const hit=FOODS.filter(f=>s.foods.includes(f[0])&&p.pair.some(x=>f[2].test(x)));
   hit.forEach(f=>{sc+=3;why.push(f[1])});
   const th=s.tastes.filter(t=>p.tastes.includes(t));sc+=th.length*2;
   if(!hit.length&&!th.length)continue;
   if(s.budget){const b=bandOf(s.budget);if(inBand(p.price,b))sc+=1;else sc-=5}
   const w=[];if(hit.length)w.push(hit.map(h=>h[1]).join(', ')+' 안주에 어울려요');if(th.length)w.push('맛: '+th.join(', '));
   rows.push({p,sc,why:w.join(' · ')});
  }else{
   const age=s.age,g=s.gender;
   const AT={'20대':['달콤함','과일향','산뜻함'],'30대':['산뜻함','과일향','부드러움'],'40대':['부드러움','묵직함','드라이'],'50대':['묵직함','드라이','부드러움'],'60대 이상':['부드러움','묵직함']};
   const GT={'여성':['달콤함','과일향','산뜻함'],'남성':['묵직함','드라이'],'무관':[]};
   const th=(AT[age]||[]).filter(t=>p.tastes.includes(t));sc+=th.length*2;
   const gt=GT[g].filter(t=>p.tastes.includes(t));sc+=gt.length;
   const gift={'도자기':3,'위스키':2,'진':1,'약주':1}[p.cat]||0;sc+=gift;
   if(age==='60대 이상'&&p.cat==='도자기')sc+=2;
   const b=bandOf(s.sbudget);if(!b)continue;
   if(!inBand(p.price,b))continue;sc+=4;
   const w=[];if(th.length)w.push(age+' 취향: '+th.join(', '));if(gift)w.push(p.cat==='도자기'?'선물용 도자기 병':p.cat+' 선물');
   rows.push({p,sc,why:w.join(' · ')||'예산에 맞는 선물'});
  }
 }
 rows.sort((a,b)=>b.sc-a.sc||(stockOf(b.p.id)>0)-(stockOf(a.p.id)>0)||a.p.price-b.p.price);
 const seen=new Set(),out=[];for(const r of rows){if(seen.has(r.p.name))continue;seen.add(r.p.name);out.push(r);if(out.length===3)break}
 return out;
}

function sheetProduct(id){
 const p=P[id],sh=$('#sheet');if(!p)return;sh.hidden=false;
 sh.innerHTML=`<div class="pn" role="dialog" aria-modal="true" aria-label="${esc(p.name)}"><div class="row sp"><div class="row"><span class="chip g">${p.cat}</span><span class="chip">${p.abv}도</span><span class="chip">${p.vol}ml</span>${evChips(p)}</div><button class="btn o sm" data-close autofocus>닫기</button></div>
 <img class="pimg" style="margin-top:12px;padding:8px" src="${img(p)}" alt="${esc(p.name)}"><h1 style="margin:14px 0 4px">${esc(p.name)}</h1>
 <div class="row sp"><div style="font-size:18px">${priceHtml(p)}</div><span class="qty"><button data-q="${p.id}" data-d="-1" aria-label="수량 감소">−</button><input class="n" type="number" min="0" inputmode="numeric" data-qi="${p.id}" value="${stockOf(p.id)}" aria-label="수량 직접 입력"><button data-q="${p.id}" data-d="1" aria-label="수량 증가">+</button></span></div>
 <div class="row" style="margin:10px 0">${p.tastes.map(t=>`<span class="chip t">${t}</span>`).join('')}</div>
 <div class="out">${esc(p.short.join(' '))}</div>
 <h3 style="margin-top:16px">어떤 술인가요?</h3><p>${esc(p.what)}</p><h3 style="margin-top:12px">역사와 문화</h3><p>${esc(p.story)}</p><h3 style="margin-top:12px">이 술의 매력</h3><ul class="charm">${p.charm.map(c=>`<li>${esc(c)}</li>`).join('')}</ul><h3 style="margin-top:12px">함께 즐기기</h3><div class="row">${p.pair.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div>
 ${p.need?`<div class="tip warn" style="margin-top:14px"><h3>확인 필요</h3><p>${esc(p.note||'일부 정보는 추가 확인이 필요합니다. 단정해서 안내하지 마세요.')}</p></div>`:''}</div>`;
}

/* events */
/* 관리자 모드 진입은 4자리 비밀번호를 거진다 */
document.addEventListener('click',e=>{
 const b=e.target.closest('#lock [data-lk]');
 if(b){const k=b.dataset.lk,inp=$('#pwin');
  if(k==='close'){closeLock();return}
  if(k==='del'){if(inp){inp.value=inp.value.slice(0,-1);inp.focus()}return}
  if(k==='ok'){tryPw();return}
  if(inp&&inp.value.length<4){inp.value+=k;inp.focus();if(inp.value.length===4)setTimeout(tryPw,200)}
  return}
 if(e.target.id==='lock')closeLock();
});
let hotT=0;
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-tab],[data-k][data-i],[data-a],[data-ba],[data-type],[data-taste],[data-stockf],[data-astock],[data-p],[data-g],[data-q],[data-close],[data-s],[data-evt],[data-evd],[data-hot],[data-locz],[data-locq]');
 if(!t){if(e.target.id==='sheet'){$('#sheet').hidden=true}return}
 const d=t.dataset;let keepScroll=false,topAfter=false;
 if('close' in d){$('#sheet').hidden=true;return}
 if('hot' in d){const now=Date.now();if(now-hotT<650){hotT=0;e.preventDefault();askAdmin()}else hotT=now;return}
 if(d.tab){if(d.tab==='admin'&&!S.unlocked){askAdmin();return}S.tab=d.tab;$('#sheet').hidden=true;scrollTo(0,0);if(d.tab==='board'||d.tab==='home')setTimeout(loadBoard,0)}
 else if(d.k&&d.i!==undefined){const a=S.chk[d.k],i=+d.i;a.includes(i)?a.splice(a.indexOf(i),1):a.push(i);store.set('chk',S.chk);keepScroll=true}
 else if(d.type){S.cat.type=d.type;keepScroll=true}
 else if(d.taste){S.cat.taste=S.cat.taste===d.taste?null:d.taste;keepScroll=true}
 else if(d.stockf){S.cat.stock=d.stockf;keepScroll=true}
 else if(d.astock){S.admin.stock=d.astock;keepScroll=true}
 else if(d.p){sheetProduct(d.p);return}
 else if(d.locz){sheetLoc(d.locz);return}
 else if(d.locq!==undefined){S.locq=S.locq===d.locq?'':d.locq;keepScroll=true}
 else if(d.g!==undefined){S.guide=S.guide===+d.g+1?+d.g:+d.g+1;keepScroll=true}
 else if(d.q){const id=d.q;S.stock[id]=Math.max(0,stockOf(id)+ +d.d);store.set('stock',S.stock);keepScroll=true;if(!$('#sheet').hidden){sheetProduct(id)}}
 else if(d.s){const s=S.sales,k=d.s,v=d.v;keepScroll=true;
  if(k==='instock'){s.instock=t.checked;return}
  if(k==='mode'){s.mode=v;s.done=false}
  else if(k==='foods'||k==='tastes'){const a=s[k];a.includes(v)?a.splice(a.indexOf(v),1):a.push(v)}
  else s[k]=s[k]===v?null:v;
  if(k!=='mode')s.done=false}
 else if(d.evt){const ev=S.events.find(x=>String(x.id)===String(d.evt));if(ev){ev.on=!ev.on;store.set('events',S.events)}keepScroll=true}
 else if(d.evd){S.events=S.events.filter(x=>String(x.id)!==String(d.evd));store.set('events',S.events);keepScroll=true}
 else if(d.ba){
  if(d.ba==='del'){
   if(!S.unlocked){toast('삭제는 관리자 모드에서만 할 수 있습니다');return}
   boardDel(d.id);return}}
 else if(d.a){const a=d.a;keepScroll=true;
  if(a==='open'){const w=$('#worker');const n=w.value.trim();if(!n){w.focus();toast('근무자 이름을 먼저 입력해 주세요');return}S.worker=n;store.set('worker',n);addLog('오픈 시작',n);toast(`${n} · ${stamp()} 저장됨`)}
  if(a==='done'){const k=d.k,L=k==='OPEN'?OPEN:CLOSE,miss=L.length-S.chk[k].length;addLog(k==='OPEN'?'오픈 완료':'클로즈 완료',S.worker,miss?`미확인 ${miss}개`:'전체 확인');S.chk[k]=[];store.set('chk',S.chk);toast(`${k==='OPEN'?'오픈':'클로즈'} 완료 · ${stamp()} 기록됨`)}
  if(a==='lock'){S.unlocked=false;S.tab='home';toast('관리자 모드를 잠갔습니다')}
  if(a==='recommend'){S.sales.res=recommend();S.sales.done=true}
  if(a==='logreset'){if(!S.logs.length){toast('지울 기록이 없습니다');return}if(!confirm(`근무 기록 ${S.logs.length}건을 모두 지울까요?\n지운 기록은 되돌릴 수 없습니다.`))return;S.logs=[];store.set('logs',[]);toast('근무 기록을 초기화했습니다')}
  if(a==='addev'){const title=$('#evt').value.trim(),type=$('#evy').value,val=$('#evv').value;if(!title){toast('이벤트 이름을 입력해 주세요');return}if(type!=='note'&&!(+val>0)){toast('할인 값을 입력해 주세요');return}
   S.events.unshift({id:Date.now(),title,type,value:+val||0,start:$('#evs').value,end:$('#eve').value,target:$('#evg').value,desc:$('#evd').value.trim(),on:true});store.set('events',S.events);toast('이벤트가 등록되었습니다')}
  if(a==='badd'){
   const src=t.dataset.src||(S.tab==='board'?'b':'h'),pre=src==='b'?'b':'h';
   const tx=$('#'+pre+'t'),who=$('#'+pre+'a');
   const text=((tx?tx.value:drafts[pre].text)||'').trim();
   if(!text){toast('게시판에 남길 내용을 입력해 주세요');if(tx)tx.focus();return}
   const author=(who&&who.value.trim())||drafts[pre].author||S.worker||'이름 없음';
   drafts[pre].author=author;
   boardAdd(text,author,pre)}
  if(a==='breload'){loadBoard()}}
 const y=scrollY;render();if(topAfter){scrollTo(0,0);const f=$('#bt');if(f)f.focus()}else if(keepScroll)scrollTo(0,y);
});
document.addEventListener('input',e=>{
 if(e.target.id==='q'){S.cat.q=e.target.value.trim();const pos=e.target.selectionStart,y=scrollY;render();const q=$('#q');q.focus();q.setSelectionRange(pos,pos);scrollTo(0,y)}
 if(e.target.id==='locq'){S.locq=e.target.value;const pos=e.target.selectionStart,y=scrollY;render();const q=$('#locq');if(q){q.focus();q.setSelectionRange(pos,pos)}scrollTo(0,y)}
 if(e.target.id==='pwin'){const v=e.target.value.replace(/\D/g,'').slice(0,4);e.target.value=v;if(v.length===4)setTimeout(tryPw,200)}
 if(e.target.id==='aq'){S.admin.q=e.target.value.trim();const pos=e.target.selectionStart,y=scrollY;render();const q=$('#aq');q.focus();q.setSelectionRange(pos,pos);scrollTo(0,y)}
 if(e.target.id==='worker'){S.worker=e.target.value}
 if(e.target.dataset&&e.target.dataset.df){const k=e.target.dataset.df;if(e.target.tagName==='TEXTAREA')drafts[k].text=e.target.value;else drafts[k].author=e.target.value}
});
document.addEventListener('change',e=>{const qi=e.target.dataset&&e.target.dataset.qi;if(qi){S.stock[qi]=Math.max(0,Math.round(+e.target.value)||0);store.set('stock',S.stock);const y=scrollY,open=!$('#sheet').hidden;render();if(open)sheetProduct(qi);scrollTo(0,y);return}if(e.target.dataset&&e.target.dataset.s==='instock'){S.sales.instock=e.target.checked}});
document.addEventListener('keydown',e=>{if(e.target&&e.target.id==='pwin'&&e.key==='Enter'){e.preventDefault();tryPw();return}if(e.key==='Escape'){const lk=$('#lock');if(lk&&!lk.hidden){closeLock();return}$('#sheet').hidden=true}});
function render(){if(S.tab==='admin'&&!S.unlocked)S.tab='home';nav();$('#view').innerHTML=V[S.tab]()}
render();
loadBoard();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)loadBoard()});
