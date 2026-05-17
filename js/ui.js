function renderMembers() {
  const t = translations[lang];
  const grid = document.getElementById('membersGrid');
  grid.innerHTML = members.map((m, i) => `
    <div class="member-card fade-in">
      <span class="member-number">0${i+1}</span>
      <h3 class="member-name">${i===0 ? '<em>'+m.name+'</em>' : m.name}</h3>
      <p class="member-role">${i===0 ? t.memberRole0 : t.memberRole}</p>
      <a class="member-btn" href="${m.url}" target="_blank" rel="noopener">
        ${t.btnText}
        <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M1 9L9 1M9 1H3M9 1V7"/>
        </svg>
      </a>
    </div>
  `).join('');
  observeFadeIns();
}

function applyLang() {
  const t = translations[lang];
  document.getElementById('loaderText').textContent  = t.loaderText;
  document.getElementById('loaderTitle').textContent = t.loaderTitle;
  document.getElementById('nav-about').textContent   = t.navAbout;
  document.getElementById('nav-members').textContent = t.navMembers;
  document.getElementById('chapterLabel').textContent= t.chapterLabel;
  document.getElementById('h1').textContent = t.h1;
  document.getElementById('h2').textContent = t.h2;
  document.getElementById('h3').textContent = t.h3;
  document.getElementById('heroSub').textContent = t.heroSub;
  document.getElementById('supLabel').textContent  = t.supLabel;
  document.getElementById('supName').innerHTML     = t.supName;
  document.getElementById('supDesc').textContent   = t.supDesc;
  document.getElementById('membLabel').textContent = t.membLabel;
  document.getElementById('membTitle').textContent = t.membTitle;
  document.getElementById('footerText').innerHTML  = t.footerText;
  renderMembers();
}
