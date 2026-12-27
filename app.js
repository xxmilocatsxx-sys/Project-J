const app = document.getElementById('app');
const pages = {
  home: null,
  discover: ['Discover experiences','Browse experiences made by the Project J community.','New experiences will appear here when creator publishing is available.'],
  avatar: ['Avatar','Make a character that feels like you.','Avatar editing is planned for a future milestone.'],
  catalog: ['Catalog','Explore clothing, accessories and avatar items.','The catalog will connect to the platform asset system in a future milestone.'],
  profile: ['Your profile','Your profile will show your avatar, creations and friends.','Sign in will be connected after the account service is implemented.'],
  messages: ['Messages','Keep up with conversations and notifications.','Messaging is planned; no messages are stored by this prototype.']
};
function setActive(page){
  document.querySelectorAll('[data-page]').forEach(el=>el.classList.toggle('active',el.dataset.page===page));
  if(page==='home'){ location.hash='home'; renderHome(); return; }
  if(page==='login'||page==='signup'){ renderAuth(page); return; }
  const data=pages[page]||pages.home;
  location.hash=page;
  app.innerHTML='<section class="page-panel"><p class="eyebrow">PROJECT J · 2020–2022 ERA</p><h1>'+data[0]+'</h1><p>'+data[1]+'</p><div class="placeholder-box">'+data[2]+'</div></section><footer>Independent platform concept. Not affiliated with Roblox Corporation.</footer>';
}
function renderHome(){
  app.innerHTML='<section class="hero"><div class="hero-copy"><p class="eyebrow">YOUR NEXT ADVENTURE STARTS HERE</p><h1>Play. Create.<br><span>Connect.</span></h1><p class="hero-sub">Discover community-made experiences and make this world your own.</p><button class="primary-button" data-page="discover">Explore experiences <span>→</span></button></div><div class="hero-art" aria-hidden="true"><div class="orb orb-one"></div><div class="orb orb-two"></div><div class="cube">J</div></div></section><div class="section-heading"><div><p class="eyebrow">FIND YOUR NEXT FAVORITE</p><h2>Featured experiences</h2></div><button class="subtle-button" data-page="discover">See all →</button></div><div class="game-grid"><article class="game-card"><div class="game-thumb thumb-blue"><span>01</span><b>NEON<br>CITY</b></div><div class="game-info"><strong>Neon City</strong><span>Explore a bright new city</span></div></article><article class="game-card"><div class="game-thumb thumb-purple"><span>02</span><b>SKY<br>ISLANDS</b></div><div class="game-info"><strong>Sky Islands</strong><span>Build above the clouds</span></div></article><article class="game-card"><div class="game-thumb thumb-orange"><span>03</span><b>BLOCK<br>RACERS</b></div><div class="game-info"><strong>Block Racers</strong><span>Race with your friends</span></div></article></div><div class="info-strip"><div class="info-icon">✦</div><div><strong>A world made by its community</strong><p>Creator tools, profiles and social features are planned for upcoming milestones.</p></div></div><footer>Project J is an independent community platform concept and is not affiliated with Roblox Corporation.</footer>';
}
function renderAuth(page){
  const signup=page==='signup';
  app.innerHTML='<section class="page-panel"><div class="form-card"><p class="eyebrow">PROJECT J ACCOUNT</p><h1>'+(signup?'Create an account':'Welcome back')+'</h1><p>'+(signup?'Account creation is not connected yet.':'Login is not connected yet.')+'</p><label>Username</label><input disabled placeholder="Coming in a future milestone"><label>Password</label><input disabled type="password" placeholder="Not connected"><button class="primary-button" disabled>'+(signup?'Sign Up':'Log In')+'</button><p>These fields are a visual preview only. No credentials are collected.</p></div></section>';
}
document.addEventListener('click',event=>{const button=event.target.closest('[data-page]');if(button){event.preventDefault();setActive(button.dataset.page);}});
const initial=location.hash.slice(1);
if(initial&&initial!=='home'&&pages[initial])setActive(initial);
