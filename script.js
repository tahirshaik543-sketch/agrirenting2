const SESSION_KEY = 'agrirent_v3';

// ── DATA ──
const vehicles = [
  {id:1,name:'Mahindra Tractor',price:500,rate:'₹500/hr',cat:'Tractors',stars:'⭐⭐⭐⭐',emoji:'🚜',img:'tractor.jpg',owner:'Suresh Patel',desc:'Powerful 45HP Mahindra tractor ideal for plowing, sowing, and all field operations. Comes with trained operator. Fuel included.',specs:['45 HP','Fuel Included','Operator Included']},
  {id:2,name:'JCB Backhoe',price:800,rate:'₹800/hr',cat:'JCBs',stars:'⭐⭐⭐',emoji:'🏗️',img:'JCB backhoe.jpg',owner:'Vijay Singh',desc:'Heavy duty JCB backhoe loader perfect for land leveling, irrigation channel digging, and construction work on farms.',specs:['Excavation','Land Leveling','Diesel Engine']},
  {id:3,name:'Combine Harvester',price:1200,rate:'₹1200/hr',cat:'Harvesters',stars:'⭐⭐⭐⭐',emoji:'🌾',img:'combine harvester.jpg"',owner:'Ravi Sharma',desc:'Modern combine harvester for wheat, rice, and other grain crops. GPS-guided, high efficiency. Includes 2 operators.',specs:['GPS Guided','Wheat & Rice','2 Operators']},
  {id:4,name:'Borewell Machine',price:2000,rate:'₹2000/hr',cat:'Borewell',stars:'⭐⭐⭐⭐⭐',emoji:'⛏️',img:'borewell drilling.jpg',owner:'Ankit Gupta',desc:'Deep borewell drilling machine with 6–12 inch casing capability. Drilling depth up to 500 feet. All equipment included.',specs:['500ft Depth','6–12 inch','All Inclusive']},
  {id:5,name:'Mini Rotavator',price:350,rate:'₹350/hr',cat:'Tractors',stars:'⭐⭐⭐⭐',emoji:'⚙️',img:'mini rotavator.jpg',owner:'Pradeep Kumar',desc:'Heavy duty rotavator for soil preparation and weed control. Tractor mounted, covers 6ft width per pass.',specs:['6ft Width','Soil Prep','Tractor Mounted']},
  {id:6,name:'Mini Excavator',price:1000,rate:'₹1000/hr',cat:'JCBs',stars:'⭐⭐⭐',emoji:'🏗️',img:'mini excavator.jpg',owner:'Deepak Yadav',desc:'Compact mini excavator for small to medium excavation, pond digging, and pipeline laying in agricultural land.',specs:['Compact Size','Pond Digging','Pipeline Work']},
];
const CATS = ['All','Tractors','JCBs','Harvesters','Borewell'];

const ownerVehiclesDefault = [
  {id:'ov1',name:'Mahindra 475 DI',type:'Tractor',rate:500,loc:'Ludhiana, Punjab',status:'available',bookings:5,img:'https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=300&q=80'},
  {id:'ov2',name:'JCB 3DX Backhoe',type:'JCB / Backhoe',rate:800,loc:'Amritsar, Punjab',status:'booked',bookings:4,img:'https://images.unsplash.com/photo-1561137879-c4d0f3a37ef3?w=300&q=80'},
  {id:'ov3',name:'New Holland Harvester',type:'Combine Harvester',rate:1200,loc:'Patiala, Punjab',status:'available',bookings:3,img:'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=300&q=80'},
];

const bookingRequests = [
  {id:'req1',farmer:'Ramesh Kumar',avatar:'👨‍🌾',vehicle:'Mahindra 475 DI',date:'15 Apr 2025',hours:6,amount:3000,loc:'Jalandhar Farm',time:'2 hours ago',status:'pending'},
  {id:'req2',farmer:'Gurpreet Singh',avatar:'🧑‍🌾',vehicle:'JCB 3DX Backhoe',date:'16 Apr 2025',hours:4,amount:3200,loc:'Amritsar Village',time:'5 hours ago',status:'pending'},
  {id:'req3',farmer:'Harjit Kaur',avatar:'👩‍🌾',vehicle:'New Holland Harvester',date:'17 Apr 2025',hours:8,amount:9600,loc:'Patiala Farm',time:'1 day ago',status:'accepted'},
  {id:'req4',farmer:'Balvinder Singh',avatar:'👨‍🌾',vehicle:'Mahindra 475 DI',date:'10 Apr 2025',hours:3,amount:1500,loc:'Ludhiana Village',time:'3 days ago',status:'declined'},
];

const reviews = [
  {name:'Ramesh Kumar',avatar:'👨‍🌾',stars:'⭐⭐⭐⭐⭐',date:'12 Apr 2025',text:'Excellent service! The tractor was in perfect condition and operator was very professional.'},
  {name:'Gurpreet Singh',avatar:'🧑‍🌾',stars:'⭐⭐⭐⭐',date:'8 Apr 2025',text:'JCB arrived on time and did great work. Highly recommend Vijay ji for all excavation needs.'},
  {name:'Harjit Kaur',avatar:'👩‍🌾',stars:'⭐⭐⭐⭐⭐',date:'2 Apr 2025',text:'The harvester was amazing! Completed our 10 acre wheat field in just 8 hours. Very satisfied.'},
];

const earningsHistory = [
  {vehicle:'Mahindra 475 DI',farmer:'Ramesh Kumar',date:'12 Apr',hours:6,amount:3000},
  {vehicle:'JCB 3DX Backhoe',farmer:'Gurpreet Singh',date:'10 Apr',hours:4,amount:3200},
  {vehicle:'New Holland Harvester',farmer:'Harjit Kaur',date:'8 Apr',hours:8,amount:9600},
  {vehicle:'Mahindra 475 DI',farmer:'Balvinder Singh',date:'5 Apr',hours:3,amount:1500},
  {vehicle:'JCB 3DX Backhoe',farmer:'Manjit Kumar',date:'2 Apr',hours:5,amount:4000},
];

// ── STATE ──
let selCat='All', curVehicle=null, bookHours=4, selPay='upi';
let selRole='', loginRole='';
let navStack=[], myBookings=[], ownerVehicles=[...ownerVehiclesDefault], requestsState=[...bookingRequests];
let userData={name:'Ramesh Kumar',phone:'+91 98765 43210',role:'farmer',loc:'Punjab, India'};
let toggles={avail:true,instant:false,sms:true};

// ── SESSION ──
function checkSession(){
  try{
    const s=sessionStorage.getItem(SESSION_KEY);
    if(s){const d=JSON.parse(s);userData=d.user||userData;myBookings=d.bookings||[];ownerVehicles=d.ownerVehicles||ownerVehicles;applyUser();initAll();launchApp();return true;}
  }catch(e){}
  return false;
}
function saveSession(){try{sessionStorage.setItem(SESSION_KEY,JSON.stringify({user:userData,bookings:myBookings,ownerVehicles}));}catch(e){}}
function clearSession(){try{sessionStorage.removeItem(SESSION_KEY);}catch(e){}}

function launchApp(){
  hideAllScreens();
  if(userData.role==='owner'){
    document.getElementById('screen-owner-home').classList.add('active');
    document.getElementById('ownerNav').classList.add('visible');
    document.getElementById('farmerNav').classList.remove('visible');
  } else {
    document.getElementById('screen-home').classList.add('active');
    document.getElementById('farmerNav').classList.add('visible');
    document.getElementById('ownerNav').classList.remove('visible');
  }
  navStack=[];
}

function hideAllScreens(){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));}

// ── NAV ──
function goTo(id){
  const curr=document.querySelector('.screen.active');
  if(curr) navStack.push(curr.id);
  hideAllScreens();
  document.getElementById(id).classList.add('active');
  window.scrollTo(0,0);
}
function goBack(){
  if(navStack.length){const p=navStack.pop();hideAllScreens();document.getElementById(p).classList.add('active');window.scrollTo(0,0);}
  else launchApp();
}
function farmerNav(id,navId){
  navStack=[];hideAllScreens();
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('#farmerNav .nav-item').forEach(n=>n.classList.remove('active'));
  document.getElementById(navId)?.classList.add('active');
  window.scrollTo(0,0);
}
function ownerNav(id,navId){
  navStack=[];hideAllScreens();
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('#ownerNav .owner-nav-item').forEach(n=>n.classList.remove('active'));
  document.getElementById(navId)?.classList.add('active');
  renderOwnerSection(id);
  window.scrollTo(0,0);
}

// ── TOAST ──
function showToast(msg){
  const t=document.getElementById('toast');
  t.textContent=msg;
  t.style.display='block';
  t.style.opacity='1';
  setTimeout(function(){
    t.style.opacity='0';
    setTimeout(function(){
      t.style.display='none';
      t.style.opacity='1';
    },400);
  },1500);
}

// ── APPLY USER ──
function applyUser(){
  const h=new Date().getHours();
  const g=h<12?'Good Morning':h<17?'Good Afternoon':'Good Evening';
  const first=userData.name.split(' ')[0];
  setEl('greeting-name',`${g}, ${first}! 👋`);
  setEl('greeting-loc',userData.loc||'Punjab, India');
  setEl('fb-name',userData.name);
  setEl('fb-sub',userData.phone+' · Farmer');
  setEl('fmenu-name',userData.name);
  setEl('fmenu-phone',userData.phone+' · Farmer');
  if(userData.role==='owner'){
    setEl('owner-greeting-name',userData.name);
    setEl('owner-greeting-sub',userData.phone+' · Punjab, India');
    setEl('owner-prof-name',userData.name);
    setEl('owner-prof-sub',userData.phone+' · Vehicle Owner');
    setEl('omenu-name',userData.name);
    setEl('omenu-phone',userData.phone+' · Vehicle Owner');
  }
}
function setEl(id,val){const el=document.getElementById(id);if(el)el.textContent=val;}

// ── HOME ──
function renderCats(){
  document.getElementById('catScroll').innerHTML=CATS.map(c=>`<button class="cat-chip ${c===selCat?'active':''}" onclick="setCat('${c}')">${c}</button>`).join('');
}
function setCat(c){selCat=c;renderCats();renderVehicles();}
function renderVehicles(filter=''){
  let list=vehicles.filter(v=>selCat==='All'||v.cat===selCat);
  if(filter)list=list.filter(v=>v.name.toLowerCase().includes(filter.toLowerCase()));
  const g=document.getElementById('vehiclesGrid');
  if(!list.length){g.innerHTML='<div style="grid-column:1/-1;text-align:center;padding:36px;color:var(--tl);">🌾 No vehicles found</div>';return;}
  g.innerHTML=list.map((v,i)=>`
    <div class="v-card ${i===2&&list.length===3?'wide':''}" onclick="openVehicle(${v.id})">
      <img class="v-img" src="${v.img}" alt="${v.name}" loading="lazy" onerror="this.outerHTML='<div class=\'v-img\' style=\'display:flex;align-items:center;justify-content:center;font-size:36px;\'>${v.emoji}</div>'">
      <div class="v-info"><div class="v-name">${v.name}</div><div class="v-price">${v.rate}</div><div class="v-stars">${v.stars}</div></div>
    </div>`).join('');
}
function filterVehicles(v){renderVehicles(v);}

// ── VEHICLE DETAIL ──
function openVehicle(id){
  curVehicle=vehicles.find(v=>v.id===id);if(!curVehicle)return;
  document.getElementById('d-img').src=curVehicle.img;
  setEl('d-name',curVehicle.name);
  setEl('d-stars',curVehicle.stars+' (124 reviews)');
  document.getElementById('d-price').innerHTML=curVehicle.rate+'<small style="font-size:12px;color:var(--tl);font-weight:400;">/hr</small>';
  setEl('d-owner',curVehicle.owner);
  setEl('d-desc',curVehicle.desc);
  document.getElementById('d-meta').innerHTML=curVehicle.specs.map(s=>`<div class="meta-chip">✓ ${s}</div>`).join('');
  updateCost();goTo('screen-detail');
}

// ── BOOKING ──
function changeHours(d){bookHours=Math.max(1,Math.min(24,bookHours+d));setEl('hrs-val',bookHours);updateCost();}
function updateCost(){if(curVehicle)setEl('total-cost','₹'+(curVehicle.price*bookHours).toLocaleString('en-IN'));}
function proceedToPayment(){
  if(!document.getElementById('booking-date').value){showToast('⚠️ Select a date first');return;}
  const total=curVehicle.price*bookHours;
  setEl('pay-veh',curVehicle.name);setEl('pay-dur',bookHours+' Hours');setEl('pay-rate',curVehicle.rate);
  document.getElementById('pay-total').innerHTML=`<strong>₹${total.toLocaleString('en-IN')}</strong>`;
  goTo('screen-payment');
}
function selectPay(m){
  selPay=m;
  document.getElementById('pay-upi').classList.toggle('selected',m==='upi');
  document.getElementById('pay-card').classList.toggle('selected',m==='card');
  document.getElementById('upi-sec').style.display=m==='upi'?'block':'none';
  document.getElementById('card-sec').style.display=m==='card'?'block':'none';
}
function processPayment(){
  if(selPay==='upi'&&!document.getElementById('upi-id').value){showToast('⚠️ Enter UPI ID');return;}
  if(selPay==='card'&&!document.getElementById('card-num').value){showToast('⚠️ Enter card number');return;}
  showToast('⏳ Processing...');
  setTimeout(()=>{
    const total=curVehicle.price*bookHours;
    const date=document.getElementById('booking-date').value;
    const loc=document.getElementById('delivery-loc').value;
    const bid='AGR'+Math.floor(10000+Math.random()*90000);
    const fmt=date?new Date(date).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}):'—';
    myBookings.unshift({id:bid,vehicle:curVehicle.name,img:curVehicle.img,emoji:curVehicle.emoji,date:fmt,hours:bookHours,amount:total,loc});
    saveSession();
    setEl('conf-id',bid);setEl('conf-veh',curVehicle.name);setEl('conf-date',fmt);
    setEl('conf-dur',bookHours+' Hours');setEl('conf-loc',loc);
    setEl('conf-amt','₹'+total.toLocaleString('en-IN'));
    goTo('screen-confirm');
  },1400);
}

// ── FARMER BOOKINGS ──
function renderFarmerBookings(tab='upcoming'){
  const el=document.getElementById('farmer-bk-list');
  const list=myBookings.length?myBookings:[{id:'AGR12345',vehicle:'Mahindra Tractor',img:vehicles[0].img,emoji:'🚜',date:'25 Dec 2024',hours:4,amount:2000,loc:'Village Farm'}];
  if(tab==='spent'){
    const tot=list.reduce((a,b)=>a+b.amount,0);
    el.innerHTML=`<div class="bk-card" style="text-align:center;padding:28px;"><div style="font-size:44px;margin-bottom:8px;">💸</div><div style="font-family:'Playfair Display',serif;font-size:30px;color:var(--gm);">₹${tot.toLocaleString('en-IN')}</div><div style="color:var(--tl);margin-top:4px;">Total Spent · ${list.length} Booking${list.length!==1?'s':''}</div></div>`;return;
  }
  el.innerHTML=list.map(b=>`
    <div class="bk-item">
      <img class="bk-thumb" src="${b.img}" alt="${b.vehicle}" onerror="this.outerHTML='<div class=\'bk-thumb\' style=\'display:flex;align-items:center;justify-content:center;font-size:28px;background:var(--gp);\'>${b.emoji||'🚜'}</div>'">
      <div style="flex:1;"><div style="font-weight:700;font-size:14px;">${b.vehicle}</div><div style="font-size:12px;color:var(--tl);">${b.hours} hrs · ${b.loc}</div><span style="font-size:11px;background:var(--gp);color:var(--gd);padding:2px 8px;border-radius:6px;font-weight:600;">${tab==='history'?'Completed':'Upcoming'}</span></div>
      <div style="text-align:right;"><div style="font-weight:700;font-size:15px;color:var(--gd);">₹${b.amount.toLocaleString('en-IN')}</div><div style="font-size:11px;color:var(--tl);">${b.date}</div></div>
    </div>`).join('');
}
function switchFarmerTab(tab,btn){document.querySelectorAll('#screen-farmer-bookings .tab-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');renderFarmerBookings(tab);}

// ── OWNER SECTIONS ──
function renderOwnerSection(screenId){
  if(screenId==='screen-owner-home'||screenId==='screen-owner-vehicles') renderOwnerVehicles();
  if(screenId==='screen-owner-requests') renderRequests('pending');
  if(screenId==='screen-owner-earnings') renderEarnings();
  if(screenId==='screen-owner-profile') renderReviews();
}

function renderOwnerVehicles(){
  const v=ownerVehicles;
  setEl('stat-vehicles',v.length);
  const html=v.map(ov=>`
    <div class="vehicle-mgmt-card">
      <img class="vm-img" src="${ov.img}" alt="${ov.name}" onerror="this.style.background='var(--am-p)';this.src='';">
      <div class="vm-info">
        <div class="vm-name">${ov.name}</div>
        <div class="vm-rate">₹${ov.rate}/hr</div>
        <span class="vm-status ${ov.status}">${ov.status==='available'?'● Available':'● Booked'}</span>
        <div style="font-size:11px;color:var(--tl);margin-top:3px;">📍 ${ov.loc} · ${ov.bookings} bookings</div>
      </div>
      <div class="vm-actions">
        <button class="vm-btn edit" onclick="showToast('✏️ Edit vehicle — coming soon!')">Edit</button>
        <button class="vm-btn delete" onclick="deleteVehicle('${ov.id}')">Delete</button>
      </div>
    </div>`).join('');
  const el1=document.getElementById('owner-vehicles-list');
  const el2=document.getElementById('owner-all-vehicles');
  if(el1) el1.innerHTML=html;
  if(el2) el2.innerHTML=html;
}

function deleteVehicle(id){
  ownerVehicles=ownerVehicles.filter(v=>v.id!==id);
  saveSession();renderOwnerVehicles();showToast('🗑️ Vehicle removed');
}

function renderPendingPreview(){
  const pending=requestsState.filter(r=>r.status==='pending').slice(0,2);
  const el=document.getElementById('owner-pending-preview');
  if(!el)return;
  if(!pending.length){el.innerHTML='<div style="text-align:center;padding:20px;color:var(--tl);font-size:14px;">✅ No pending requests</div>';return;}
  el.innerHTML=pending.map(r=>buildRequestCard(r,true)).join('');
}

function renderRequests(tab){
  const el=document.getElementById('requests-list');if(!el)return;
  const filtered=requestsState.filter(r=>r.status===tab);
  if(!filtered.length){el.innerHTML=`<div style="text-align:center;padding:32px;color:var(--tl);"><div style="font-size:48px;margin-bottom:10px;">${tab==='pending'?'📭':tab==='accepted'?'✅':'❌'}</div><div style="font-size:14px;">No ${tab} requests</div></div>`;return;}
  el.innerHTML=filtered.map(r=>buildRequestCard(r,tab==='pending')).join('');
}

function buildRequestCard(r,showActions){
  return `<div class="request-card" id="rcard-${r.id}">
    <div class="req-header">
      <div class="req-avatar">${r.avatar}</div>
      <div style="flex:1;"><div class="req-name">${r.farmer}</div><div class="req-time">${r.time}</div></div>
      <span style="font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;background:${r.status==='accepted'?'var(--gp)':r.status==='declined'?'#fff0f0':'var(--am-p)'};color:${r.status==='accepted'?'var(--gd)':r.status==='declined'?'#c0392b':'var(--am)'};">${r.status.charAt(0).toUpperCase()+r.status.slice(1)}</span>
    </div>
    <div class="req-detail-row">
      <span class="req-chip">🚜 ${r.vehicle}</span>
      <span class="req-chip">📅 ${r.date}</span>
      <span class="req-chip">⏱ ${r.hours} hrs</span>
      <span class="req-chip">💰 ₹${r.amount.toLocaleString('en-IN')}</span>
      <span class="req-chip">📍 ${r.loc}</span>
    </div>
    ${showActions?`<div class="req-actions">
      <button class="req-btn accept" onclick="respondRequest('${r.id}','accepted')">✅ Accept</button>
      <button class="req-btn decline" onclick="respondRequest('${r.id}','declined')">❌ Decline</button>
    </div>`:''}
  </div>`;
}

function respondRequest(id,status){
  requestsState=requestsState.map(r=>r.id===id?{...r,status}:r);
  showToast(status==='accepted'?'✅ Request accepted!':'❌ Request declined');
  const activeTab=document.querySelector('#screen-owner-requests .tab-btn.active');
  if(activeTab) renderRequests(activeTab.textContent.trim().toLowerCase());
  renderPendingPreview();
}

function switchRequestTab(tab,btn){
  document.querySelectorAll('#screen-owner-requests .tab-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');renderRequests(tab);
}

function renderEarnings(){
  const el=document.getElementById('earnings-list');if(!el)return;
  el.innerHTML=earningsHistory.map(e=>`
    <div class="bk-item">
      <div style="width:48px;height:48px;border-radius:10px;background:var(--am-p);display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">💰</div>
      <div style="flex:1;"><div style="font-weight:700;font-size:14px;">${e.vehicle}</div><div style="font-size:12px;color:var(--tl);">${e.farmer} · ${e.hours} hrs</div></div>
      <div style="text-align:right;"><div style="font-weight:700;font-size:15px;color:var(--am);">+₹${e.amount.toLocaleString('en-IN')}</div><div style="font-size:11px;color:var(--tl);">${e.date}</div></div>
    </div>`).join('');
}

function renderReviews(){
  const el=document.getElementById('owner-reviews');if(!el)return;
  el.innerHTML=reviews.map(r=>`
    <div class="review-card">
      <div class="review-top">
        <div class="review-av">${r.avatar}</div>
        <div style="flex:1;"><div class="review-name">${r.name}</div><div class="review-date">${r.date}</div></div>
      </div>
      <div class="review-stars">${r.stars}</div>
      <div class="review-text">${r.text}</div>
    </div>`).join('');
}

// ── ADD VEHICLE ──
function openAddVehicleModal(){document.getElementById('addVehicleModal').classList.add('open');}
function addVehicle(){
  const name=document.getElementById('av-name').value.trim();
  const type=document.getElementById('av-type').value;
  const rate=parseInt(document.getElementById('av-rate').value);
  const loc=document.getElementById('av-loc').value.trim();
  if(!name||!type||!rate||!loc){showToast('⚠️ Please fill all fields');return;}
  ownerVehicles.push({id:'ov'+Date.now(),name,type,rate,loc,status:'available',bookings:0,img:'https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=300&q=80'});
  saveSession();closeModal('addVehicleModal');renderOwnerVehicles();
  setEl('stat-vehicles',ownerVehicles.length);
  showToast('✅ Vehicle added successfully!');
  ['av-name','av-rate','av-loc','av-desc'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  document.getElementById('av-type').value='';
}

// ── TOGGLES ──
function toggleAvail(){toggles.avail=!toggles.avail;const t=document.getElementById('avail-toggle');t.className='toggle '+(toggles.avail?'on':'off');showToast(toggles.avail?'✅ Now accepting bookings':'⏸️ Paused new bookings');}
function toggleInstant(){toggles.instant=!toggles.instant;const t=document.getElementById('instant-toggle');t.className='toggle '+(toggles.instant?'on':'off');showToast(toggles.instant?'⚡ Instant booking ON':'⚡ Instant booking OFF');}
function toggleSms(){toggles.sms=!toggles.sms;const t=document.getElementById('sms-toggle');t.className='toggle '+(toggles.sms?'on':'off');showToast(toggles.sms?'🔔 SMS alerts ON':'🔕 SMS alerts OFF');}

// ── AUTH ──
function selectRole(r){selRole=r;document.getElementById('role-farmer').classList.toggle('selected',r==='farmer');document.getElementById('role-owner').classList.toggle('selected',r==='owner');}
function selectLoginRole(r){loginRole=r;document.getElementById('login-role-farmer').classList.toggle('selected',r==='farmer');document.getElementById('login-role-owner').classList.toggle('selected',r==='owner');}

function handleRegister(){
  const name=document.getElementById('reg-name').value.trim();
  const phone=document.getElementById('reg-phone').value.trim();
  if(!name){showToast('⚠️ Enter your name');return;}
  if(!phone){showToast('⚠️ Enter phone number');return;}
  if(!selRole){showToast('⚠️ Select your role');return;}
  userData={name,phone,role:selRole,loc:'Punjab, India'};
  applyUser();saveSession();
  showToast('✅ Account created!');
  setTimeout(()=>{initAll();launchApp();},700);
}

function handleLogin(){
  const phone=document.getElementById('login-phone').value.trim();
  const pass=document.getElementById('login-pass').value.trim();
  if(!phone){showToast('⚠️ Enter phone number');return;}
  if(!pass){showToast('⚠️ Enter password');return;}
  if(!loginRole){showToast('⚠️ Select your role');return;}
  userData={name:loginRole==='owner'?'Vijay Singh':'Ramesh Kumar',phone,role:loginRole,loc:'Punjab, India'};
  applyUser();saveSession();
  showToast('✅ Login successful!');
  setTimeout(()=>{initAll();launchApp();},700);
}

function handleSocialLogin(){
  showToast('🔄 Connecting with Google...');
  // default to farmer for social login; role selector appears on register
  const role=selRole||loginRole||'farmer';
  userData={name:role==='owner'?'Vijay Singh':'Ramesh Kumar',phone:'+91 98765 43210',role,loc:'Punjab, India'};
  applyUser();saveSession();
  setTimeout(()=>{initAll();launchApp();},900);
}

function handleLogout(){clearSession();myBookings=[];document.getElementById('farmerNav').classList.remove('visible');document.getElementById('ownerNav').classList.remove('visible');showToast('👋 Logged out!');setTimeout(()=>goTo('screen-splash'),700);}

// ── LOCATION ──
function selectLoc(t){document.getElementById('loc-cur').classList.toggle('selected',t==='cur');document.getElementById('loc-man').classList.toggle('selected',t==='man');}
function confirmLocation(){const m=document.getElementById('manual-loc').value.trim();if(m){userData.loc=m;setEl('greeting-loc',m);}saveSession();showToast('📍 Location saved!');setTimeout(goBack,600);}

// ── MODALS ──
function toggleMenu(){document.getElementById('farmerMenu').classList.add('open');}
function toggleOwnerMenu(){document.getElementById('ownerMenu').classList.add('open');}
function closeModal(id){document.getElementById(id).classList.remove('open');}
function closeOutside(e,id){if(e.target===document.getElementById(id))closeModal(id);}

// ── INIT ──
function initAll(){
  renderCats();renderVehicles();renderFarmerBookings();
  const today=new Date().toISOString().split('T')[0];
  document.getElementById('booking-date').min=today;
  document.getElementById('booking-date').value=today;
  if(curVehicle)updateCost();
  renderOwnerVehicles();renderPendingPreview();renderEarnings();renderReviews();
}

// ── START ──
if(!checkSession()){
  // Show splash (active by default)
}