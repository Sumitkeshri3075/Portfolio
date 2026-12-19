(function () {
  const STORAGE_DATA_KEY = 'sk-portfolio-data-v1';
  const STORAGE_THEME_KEY = 'sk-portfolio-theme';

  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const toastEl = document.getElementById('toast');

  function cloneData(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadPortfolioData() {
    try {
      const saved = localStorage.getItem(STORAGE_DATA_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.research && parsed.research.primary && !parsed.research.papers) {
          parsed.research.papers = [{ id: 'socpros-2026', ...parsed.research.primary }];
          delete parsed.research.primary;
        }
        return parsed;
      }
    } catch {
      // Fallback to default
    }
    return cloneData(window.DEFAULT_PORTFOLIO_DATA);
  }

  let PORTFOLIO_DATA = loadPortfolioData();

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2500);
  }

  // Theme management
  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_THEME_KEY, theme);
  }

  const savedTheme = localStorage.getItem(STORAGE_THEME_KEY);
  if (savedTheme === 'dark' || savedTheme === 'light') {
    setTheme(savedTheme);
  } else {
    setTheme('dark');
  }

  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(next);
    showToast(`Switched to ${next} mode`);
  });

  // Mobile Menu
  mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Attach 3D tilt listener
  function bindTiltShowcase() {
    const tiltShowcase = document.getElementById('tiltShowcase');
    const tiltCard = document.getElementById('tiltCard');
    if (!tiltShowcase || !tiltCard) return;
    tiltShowcase.addEventListener('mousemove', (e) => {
      const rect = tiltShowcase.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      tiltCard.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 14}deg)`;
    });
    tiltShowcase.addEventListener('mouseleave', () => {
      tiltCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  // Render entire portfolio from PORTFOLIO_DATA
  function renderPortfolio() {
    const p = PORTFOLIO_DATA.profile;

    // Brand & Hero
    const brandName = document.querySelector('.brand-name');
    if (brandName) brandName.textContent = p.name;

    const availSpan = document.querySelector('.availability-pill span:last-child');
    if (availSpan) availSpan.textContent = p.availability;

    const heroSub = document.querySelector('.hero-subtitle');
    if (heroSub) heroSub.textContent = p.summary;

    const copyBtn = document.getElementById('copyEmailBtn');
    if (copyBtn) copyBtn.dataset.email = p.email;

    const heroLinks = document.querySelector('.hero-links');
    if (heroLinks) {
      heroLinks.innerHTML = `
        <a href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="social-chip">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
          ${escapeHtml(p.githubLabel || p.githubUrl)}
        </a>
        <a href="${escapeHtml(p.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="social-chip">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
          LinkedIn
        </a>
        <span class="social-chip muted-chip">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          ${escapeHtml(p.location)}
        </span>
      `;
    }

    // Projects Grid
    const projectsGrid = document.querySelector('.projects-grid');
    if (projectsGrid) {
      projectsGrid.innerHTML = PORTFOLIO_DATA.projects
        .map((proj) => {
          const statusClass = proj.statusType === 'progress' ? 'status-tag progress-tag' : 'status-tag';
          const tiltHtml = proj.has3dPreview
            ? `
              <div class="tilt-showcase" id="tiltShowcase" title="Move cursor over card to test 3D perspective">
                <div class="tilt-card" id="tiltCard">
                  <div class="tilt-card-badge">Interactive 3D Viewport</div>
                  <div class="tilt-card-cube" aria-hidden="true">
                    <div class="cube-face front"></div>
                    <div class="cube-face back"></div>
                    <div class="cube-face right"></div>
                    <div class="cube-face left"></div>
                    <div class="cube-face top"></div>
                    <div class="cube-face bottom"></div>
                  </div>
                  <span class="tilt-hint">Hover to inspect 3D perspective</span>
                </div>
              </div>`
            : '';

          return `
            <article class="project-card${proj.has3dPreview ? ' featured-3d' : ''}" data-project="${escapeHtml(proj.id)}">
              <div class="project-top">
                <div class="project-meta">
                  <span class="role-tag">${escapeHtml(proj.role)}</span>
                  <span class="${statusClass}">${escapeHtml(proj.status)}</span>
                </div>
                <h3 class="project-title">${escapeHtml(proj.title)}</h3>
                <p class="project-summary">${escapeHtml(proj.summary)}</p>
                ${tiltHtml}
              </div>
              <ul class="project-highlights">
                ${(proj.highlights || []).map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
              </ul>
              <div class="project-footer">
                <div class="tech-pills">
                  ${(proj.stack || []).map((t) => `<span>${escapeHtml(t)}</span>`).join('')}
                </div>
                <button type="button" class="text-link open-project-modal" data-project="${escapeHtml(proj.id)}">
                  Architecture &amp; Details →
                </button>
              </div>
            </article>
          `;
        })
        .join('');

      projectsGrid.querySelectorAll('.open-project-modal').forEach((btn) => {
        btn.addEventListener('click', () => openProject(btn.dataset.project));
      });
      bindTiltShowcase();
    }

    // Research Stack
    const researchStack = document.querySelector('.research-stack');
    if (researchStack && PORTFOLIO_DATA.research) {
      const papersHtml = (PORTFOLIO_DATA.research.papers || [])
        .map(
          (paper, idx) => `
          <article class="research-card${idx === 0 ? ' primary-paper' : ''}">
            <div class="research-header">
              <div class="venue-badges">
                <span class="venue-badge highlight">${escapeHtml(paper.venue)}</span>
                <span class="venue-badge">${escapeHtml(paper.status)}</span>
              </div>
              <span class="year-pill">${escapeHtml(paper.year)}</span>
            </div>
            <h3 class="paper-title">${escapeHtml(paper.title)}</h3>
            <p class="paper-abstract">${escapeHtml(paper.abstract)}</p>
            <div class="research-actions">
              <div class="tech-pills">
                ${(paper.tags || []).map((t) => `<span>${escapeHtml(t)}</span>`).join('')}
              </div>
              ${
                paper.bibtex
                  ? `<button type="button" class="btn btn-secondary btn-sm copy-bibtex" data-paper-idx="${idx}">Copy BibTeX</button>`
                  : ''
              }
            </div>
          </article>
        `
        )
        .join('');

      const conf = PORTFOLIO_DATA.research.conference;
      const confHtml = conf
        ? `
          <article class="research-card">
            <div class="research-header">
              <div class="venue-badges">
                <span class="venue-badge highlight">${escapeHtml(conf.venue)}</span>
                <span class="venue-badge">${escapeHtml(conf.status)}</span>
              </div>
              <span class="year-pill">${escapeHtml(conf.year)}</span>
            </div>
            <h3 class="paper-title">${escapeHtml(conf.title)}</h3>
            <p class="paper-abstract">${escapeHtml(conf.intro)}</p>
            <div class="tracks-grid">
              ${(conf.tracks || [])
                .map(
                  (tr) => `
                <div class="track-item">
                  <span class="track-num">${escapeHtml(tr.num)}</span>
                  <div>
                    <h4>${escapeHtml(tr.title)}</h4>
                    <p>${escapeHtml(tr.desc)}</p>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </article>
        `
        : '';

      researchStack.innerHTML = papersHtml + confHtml;
      researchStack.querySelectorAll('.copy-bibtex').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const paper = PORTFOLIO_DATA.research.papers[Number(btn.dataset.paperIdx)];
          if (!paper || !paper.bibtex) return;
          try {
            await navigator.clipboard.writeText(paper.bibtex);
            showToast('BibTeX citation copied to clipboard');
          } catch {
            showToast('Unable to access clipboard');
          }
        });
      });
    }

    // Skills Bento
    const skillsBento = document.querySelector('.skills-bento');
    if (skillsBento) {
      skillsBento.innerHTML = PORTFOLIO_DATA.skills
        .map(
          (grp) => `
          <div class="skill-group-card">
            <div class="skill-group-head">
              <span class="skill-icon" aria-hidden="true">${escapeHtml(grp.icon)}</span>
              <h3>${escapeHtml(grp.category)}</h3>
            </div>
            <div class="skill-tags">
              ${(grp.items || []).map((item) => `<span>${escapeHtml(item)}</span>`).join('')}
            </div>
          </div>
        `
        )
        .join('');
    }

    // Certifications
    const certList = document.querySelector('.cert-list');
    if (certList) {
      certList.innerHTML = PORTFOLIO_DATA.certifications
        .map(
          (c) => `
          <li class="cert-item">
            <div>
              <strong>${escapeHtml(c.title)}</strong>
              <span>${escapeHtml(c.issuer)}</span>
            </div>
            <span class="cert-tag">${escapeHtml(c.tag)}</span>
          </li>
        `
        )
        .join('');
    }

    // Contact Actions
    const contactActions = document.querySelector('.contact-actions');
    if (contactActions) {
      contactActions.innerHTML = `
        <a href="mailto:${escapeHtml(p.email)}" class="contact-row">
          <span class="contact-k">Email</span>
          <span class="contact-v">${escapeHtml(p.email)}</span>
        </a>
        <a href="tel:${escapeHtml(p.phone.replace(/\s+/g, ''))}" class="contact-row">
          <span class="contact-k">Phone</span>
          <span class="contact-v">${escapeHtml(p.phone)}</span>
        </a>
        <a href="${escapeHtml(p.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="contact-row">
          <span class="contact-k">LinkedIn</span>
          <span class="contact-v">${escapeHtml(p.linkedinLabel || p.linkedinUrl)}</span>
        </a>
        <a href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="contact-row">
          <span class="contact-k">GitHub</span>
          <span class="contact-v">${escapeHtml(p.githubLabel || p.githubUrl)}</span>
        </a>
      `;
    }
  }

  // Copy Email
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = PORTFOLIO_DATA.profile.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast('Copied email: ' + email);
      } catch {
        showToast(email);
      }
    });
  }

  // Copy BibTeX
  document.querySelectorAll('.copy-bibtex').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = PORTFOLIO_DATA.research.primary.bibtex;
      try {
        await navigator.clipboard.writeText(text);
        showToast('BibTeX citation copied to clipboard');
      } catch {
        showToast('Unable to access clipboard');
      }
    });
  });

  // Project Architecture Modal
  const projectModal = document.getElementById('projectModal');
  const closeProjectModal = document.getElementById('closeProjectModal');
  const modalRole = document.getElementById('modalRole');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');

  function openProject(id) {
    const data = PORTFOLIO_DATA.projects.find((item) => item.id === id);
    if (!data) return;
    modalRole.textContent = data.role;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = `
      <h4>Overview</h4>
      <p>${escapeHtml(data.summary)}</p>
      <h4>Architecture &amp; Key Contributions</h4>
      <ul>${(data.highlights || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
      <h4>Technology Stack</h4>
      <div class="tech-pills" style="margin-top:0.5rem;">
        ${(data.stack || []).map((tech) => `<span>${escapeHtml(tech)}</span>`).join('')}
      </div>
    `;
    projectModal.hidden = false;
  }

  closeProjectModal.addEventListener('click', () => {
    projectModal.hidden = true;
  });

  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) projectModal.hidden = true;
  });

  // ================= OWNER AUTH & EDIT PORTAL =================
  const OWNER_HASH = '0d213b2bd5a11ec53611052c9c2c025931d939536aaa85b1ae3cdce8353087ae';
  const SESSION_AUTH_KEY = 'sk-owner-unlocked';

  const ownerLoginModal = document.getElementById('ownerLoginModal');
  const ownerLoginForm = document.getElementById('ownerLoginForm');
  const ownerIdInput = document.getElementById('ownerIdInput');
  const ownerPassInput = document.getElementById('ownerPassInput');
  const loginError = document.getElementById('loginError');
  const closeOwnerLogin = document.getElementById('closeOwnerLogin');
  const cancelOwnerLogin = document.getElementById('cancelOwnerLogin');
  const lockPortalBtn = document.getElementById('lockPortalBtn');

  const editPortalModal = document.getElementById('editPortalModal');
  const openEditPortalBtn = document.getElementById('openEditPortal');
  const closeEditPortalBtn = document.getElementById('closeEditPortal');
  const savePortalBtn = document.getElementById('savePortalBtn');
  const resetPortalBtn = document.getElementById('resetPortalBtn');
  const downloadDataBtn = document.getElementById('downloadDataBtn');
  const addProjectBtn = document.getElementById('addProjectBtn');
  const addPaperBtn = document.getElementById('addPaperBtn');
  const addSkillBtn = document.getElementById('addSkillBtn');
  const addCertBtn = document.getElementById('addCertBtn');

  async function sha256Hex(text) {
    const data = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }

  function isOwnerUnlocked() {
    return sessionStorage.getItem(SESSION_AUTH_KEY) === '1';
  }

  let draftData = null;

  function renderPortalProjects() {
    const list = document.getElementById('editProjectsList');
    list.innerHTML = draftData.projects
      .map(
        (proj, idx) => `
      <div class="edit-card" data-proj-idx="${idx}">
        <div class="edit-card-head">
          <strong>Project #${idx + 1}: ${escapeHtml(proj.title || 'Untitled')}</strong>
          <button type="button" class="btn-danger-link remove-proj" data-idx="${idx}">Remove</button>
        </div>
        <div class="form-grid">
          <label class="form-field"><span>Title</span><input type="text" data-field="title" value="${escapeHtml(proj.title)}" /></label>
          <label class="form-field"><span>Role</span><input type="text" data-field="role" value="${escapeHtml(proj.role)}" /></label>
          <label class="form-field"><span>Status</span><input type="text" data-field="status" value="${escapeHtml(proj.status)}" /></label>
          <label class="form-field"><span>Tech Stack (comma separated)</span><input type="text" data-field="stack" value="${escapeHtml((proj.stack || []).join(', '))}" /></label>
          <label class="form-field full"><span>Summary</span><textarea rows="2" data-field="summary">${escapeHtml(proj.summary)}</textarea></label>
          <label class="form-field full"><span>Key Highlights (one per line)</span><textarea rows="2" data-field="highlights">${escapeHtml((proj.highlights || []).join('\n'))}</textarea></label>
        </div>
      </div>
    `
      )
      .join('');

    list.querySelectorAll('.remove-proj').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncDraftFromDOM();
        draftData.projects.splice(Number(btn.dataset.idx), 1);
        renderPortalProjects();
      });
    });
  }

  function renderPortalPapers() {
    const list = document.getElementById('editPapersList');
    const papers = (draftData.research && draftData.research.papers) || [];
    list.innerHTML = papers
      .map(
        (paper, idx) => `
      <div class="edit-card" data-paper-idx="${idx}">
        <div class="edit-card-head">
          <strong>Paper #${idx + 1}: ${escapeHtml(paper.venue || 'Research Paper')}</strong>
          <button type="button" class="btn-danger-link remove-paper" data-idx="${idx}">Remove</button>
        </div>
        <div class="form-grid">
          <label class="form-field"><span>Venue / Conference</span><input type="text" data-pfield="venue" value="${escapeHtml(paper.venue)}" /></label>
          <label class="form-field"><span>Status</span><input type="text" data-pfield="status" value="${escapeHtml(paper.status)}" /></label>
          <label class="form-field"><span>Year</span><input type="text" data-pfield="year" value="${escapeHtml(paper.year)}" /></label>
          <label class="form-field"><span>Tags (comma separated)</span><input type="text" data-pfield="tags" value="${escapeHtml((paper.tags || []).join(', '))}" /></label>
          <label class="form-field full"><span>Paper Title</span><input type="text" data-pfield="title" value="${escapeHtml(paper.title)}" /></label>
          <label class="form-field full"><span>Abstract / Summary</span><textarea rows="2" data-pfield="abstract">${escapeHtml(paper.abstract)}</textarea></label>
          <label class="form-field full"><span>BibTeX Citation (optional)</span><textarea rows="2" data-pfield="bibtex">${escapeHtml(paper.bibtex || '')}</textarea></label>
        </div>
      </div>
    `
      )
      .join('');

    list.querySelectorAll('.remove-paper').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncDraftFromDOM();
        draftData.research.papers.splice(Number(btn.dataset.idx), 1);
        renderPortalPapers();
      });
    });
  }

  function renderPortalSkillsAndCerts() {
    const skillsList = document.getElementById('editSkillsList');
    skillsList.innerHTML = draftData.skills
      .map(
        (grp, idx) => `
      <div class="edit-card" data-skill-idx="${idx}">
        <div class="edit-card-head">
          <strong>Skill Category #${idx + 1}: ${escapeHtml(grp.category || 'Category')}</strong>
          <button type="button" class="btn-danger-link remove-skill" data-idx="${idx}">Remove</button>
        </div>
        <div class="form-grid">
          <label class="form-field"><span>Category</span><input type="text" data-sfield="category" value="${escapeHtml(grp.category)}" /></label>
          <label class="form-field"><span>Icon Symbol</span><input type="text" data-sfield="icon" value="${escapeHtml(grp.icon || '◆')}" /></label>
          <label class="form-field full"><span>Skills (comma separated)</span><input type="text" data-sfield="items" value="${escapeHtml((grp.items || []).join(', '))}" /></label>
        </div>
      </div>
    `
      )
      .join('');

    skillsList.querySelectorAll('.remove-skill').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncDraftFromDOM();
        draftData.skills.splice(Number(btn.dataset.idx), 1);
        renderPortalSkillsAndCerts();
      });
    });

    const certsList = document.getElementById('editCertsList');
    certsList.innerHTML = draftData.certifications
      .map(
        (c, idx) => `
      <div class="edit-card" data-cert-idx="${idx}">
        <div class="edit-card-head">
          <strong>Certification #${idx + 1}</strong>
          <button type="button" class="btn-danger-link remove-cert" data-idx="${idx}">Remove</button>
        </div>
        <div class="form-grid">
          <label class="form-field full"><span>Title</span><input type="text" data-cfield="title" value="${escapeHtml(c.title)}" /></label>
          <label class="form-field"><span>Issuer</span><input type="text" data-cfield="issuer" value="${escapeHtml(c.issuer)}" /></label>
          <label class="form-field"><span>Tag</span><input type="text" data-cfield="tag" value="${escapeHtml(c.tag)}" /></label>
        </div>
      </div>
    `
      )
      .join('');

    certsList.querySelectorAll('.remove-cert').forEach((btn) => {
      btn.addEventListener('click', () => {
        syncDraftFromDOM();
        draftData.certifications.splice(Number(btn.dataset.idx), 1);
        renderPortalSkillsAndCerts();
      });
    });
  }

  function syncDraftFromDOM() {
    if (!draftData) return;
    draftData.profile.name = document.getElementById('editName').value.trim();
    draftData.profile.availability = document.getElementById('editAvailability').value.trim();
    draftData.profile.summary = document.getElementById('editSummary').value.trim();
    draftData.profile.email = document.getElementById('editEmail').value.trim();
    draftData.profile.phone = document.getElementById('editPhone').value.trim();
    draftData.profile.githubUrl = document.getElementById('editGithub').value.trim();
    draftData.profile.githubLabel = draftData.profile.githubUrl.replace(/^https?:\/\/(www\.)?/, '');
    draftData.profile.linkedinUrl = document.getElementById('editLinkedin').value.trim();
    draftData.profile.linkedinLabel = draftData.profile.linkedinUrl.replace(/^https?:\/\/(www\.)?/, '');
    draftData.profile.location = document.getElementById('editLocation').value.trim();

    document.querySelectorAll('#editProjectsList .edit-card').forEach((card) => {
      const idx = Number(card.dataset.projIdx);
      const proj = draftData.projects[idx];
      if (!proj) return;
      proj.title = card.querySelector('[data-field="title"]').value.trim();
      proj.role = card.querySelector('[data-field="role"]').value.trim();
      proj.status = card.querySelector('[data-field="status"]').value.trim();
      proj.summary = card.querySelector('[data-field="summary"]').value.trim();
      proj.stack = card
        .querySelector('[data-field="stack"]')
        .value.split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      proj.highlights = card
        .querySelector('[data-field="highlights"]')
        .value.split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
    });

    document.querySelectorAll('#editPapersList .edit-card').forEach((card) => {
      const idx = Number(card.dataset.paperIdx);
      const paper = draftData.research.papers[idx];
      if (!paper) return;
      paper.venue = card.querySelector('[data-pfield="venue"]').value.trim();
      paper.status = card.querySelector('[data-pfield="status"]').value.trim();
      paper.year = card.querySelector('[data-pfield="year"]').value.trim();
      paper.title = card.querySelector('[data-pfield="title"]').value.trim();
      paper.abstract = card.querySelector('[data-pfield="abstract"]').value.trim();
      paper.bibtex = card.querySelector('[data-pfield="bibtex"]').value.trim();
      paper.tags = card
        .querySelector('[data-pfield="tags"]')
        .value.split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    });

    document.querySelectorAll('#editSkillsList .edit-card').forEach((card) => {
      const idx = Number(card.dataset.skillIdx);
      const grp = draftData.skills[idx];
      if (!grp) return;
      grp.category = card.querySelector('[data-sfield="category"]').value.trim();
      grp.icon = card.querySelector('[data-sfield="icon"]').value.trim() || '◆';
      grp.items = card
        .querySelector('[data-sfield="items"]')
        .value.split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    });

    document.querySelectorAll('#editCertsList .edit-card').forEach((card) => {
      const idx = Number(card.dataset.certIdx);
      const c = draftData.certifications[idx];
      if (!c) return;
      c.title = card.querySelector('[data-cfield="title"]').value.trim();
      c.issuer = card.querySelector('[data-cfield="issuer"]').value.trim();
      c.tag = card.querySelector('[data-cfield="tag"]').value.trim();
    });
  }

  function openEditPortal() {
    if (!isOwnerUnlocked()) {
      loginError.hidden = true;
      ownerIdInput.value = '';
      ownerPassInput.value = '';
      ownerLoginModal.hidden = false;
      setTimeout(() => ownerIdInput.focus(), 20);
      return;
    }
    openEditPortalAuthorized();
  }

  function openEditPortalAuthorized() {
    draftData = cloneData(PORTFOLIO_DATA);
    const p = draftData.profile;
    document.getElementById('editName').value = p.name;
    document.getElementById('editAvailability').value = p.availability;
    document.getElementById('editSummary').value = p.summary;
    document.getElementById('editEmail').value = p.email;
    document.getElementById('editPhone').value = p.phone;
    document.getElementById('editGithub').value = p.githubUrl;
    document.getElementById('editLinkedin').value = p.linkedinUrl;
    document.getElementById('editLocation').value = p.location;

    renderPortalProjects();
    renderPortalPapers();
    renderPortalSkillsAndCerts();
    editPortalModal.hidden = false;
  }

  ownerLoginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = ownerIdInput.value.trim();
    const pass = ownerPassInput.value;
    const digest = await sha256Hex(`${id}::${pass}`);
    if (digest === OWNER_HASH) {
      sessionStorage.setItem(SESSION_AUTH_KEY, '1');
      ownerLoginModal.hidden = true;
      loginError.hidden = true;
      showToast('Owner access unlocked');
      openEditPortalAuthorized();
    } else {
      loginError.hidden = false;
    }
  });

  closeOwnerLogin.addEventListener('click', () => (ownerLoginModal.hidden = true));
  cancelOwnerLogin.addEventListener('click', () => (ownerLoginModal.hidden = true));
  ownerLoginModal.addEventListener('click', (e) => {
    if (e.target === ownerLoginModal) ownerLoginModal.hidden = true;
  });

  lockPortalBtn.addEventListener('click', () => {
    sessionStorage.removeItem(SESSION_AUTH_KEY);
    editPortalModal.hidden = true;
    showToast('Owner portal locked');
  });

  openEditPortalBtn.addEventListener('click', openEditPortal);
  closeEditPortalBtn.addEventListener('click', () => (editPortalModal.hidden = true));
  editPortalModal.addEventListener('click', (e) => {
    if (e.target === editPortalModal) editPortalModal.hidden = true;
  });

  // Portal Tabs
  document.querySelectorAll('.portal-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.portal-tab').forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.portal-pane').forEach((pane) => {
        pane.hidden = pane.dataset.pane !== tab.dataset.tab;
      });
      tab.classList.add('active');
    });
  });

  addProjectBtn.addEventListener('click', () => {
    syncDraftFromDOM();
    draftData.projects.push({
      id: 'proj-' + Date.now(),
      role: 'Developer',
      status: 'New',
      statusType: 'default',
      title: 'New Project',
      summary: 'Describe what you built and the problem it solves.',
      highlights: ['Key feature or technical achievement'],
      stack: ['React', 'JavaScript'],
      has3dPreview: false
    });
    renderPortalProjects();
  });

  addPaperBtn.addEventListener('click', () => {
    syncDraftFromDOM();
    if (!draftData.research) draftData.research = { papers: [] };
    if (!draftData.research.papers) draftData.research.papers = [];
    draftData.research.papers.push({
      id: 'paper-' + Date.now(),
      venue: 'Conference / Journal Name',
      status: 'Submitted / Published',
      year: '2026',
      title: 'Research Paper Title',
      abstract: 'Brief summary of your research contribution and methodology.',
      tags: ['AI/ML', 'Research'],
      bibtex: ''
    });
    renderPortalPapers();
  });

  addSkillBtn.addEventListener('click', () => {
    syncDraftFromDOM();
    draftData.skills.push({
      icon: '◆',
      category: 'New Skill Category',
      items: ['Skill 1', 'Skill 2']
    });
    renderPortalSkillsAndCerts();
  });

  addCertBtn.addEventListener('click', () => {
    syncDraftFromDOM();
    draftData.certifications.push({
      title: 'New Certification',
      issuer: 'Organization',
      tag: 'Verified'
    });
    renderPortalSkillsAndCerts();
  });

  savePortalBtn.addEventListener('click', () => {
    syncDraftFromDOM();
    PORTFOLIO_DATA = cloneData(draftData);
    localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(PORTFOLIO_DATA));
    renderPortfolio();
    editPortalModal.hidden = true;
    showToast('Portfolio updated and saved!');
  });

  resetPortalBtn.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_DATA_KEY);
    PORTFOLIO_DATA = cloneData(window.DEFAULT_PORTFOLIO_DATA);
    renderPortfolio();
    editPortalModal.hidden = true;
    showToast('Reset to original resume content');
  });

  downloadDataBtn.addEventListener('click', () => {
    syncDraftFromDOM();
    const content = `// Central Portfolio Data — Generated from Edit Portal\nwindow.DEFAULT_PORTFOLIO_DATA = ${JSON.stringify(draftData, null, 2)};\n`;
    const blob = new Blob([content], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'data.js';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded updated js/data.js');
  });

  // ================= COMMAND PALETTE (Ctrl+K) =================
  const cmdPalette = document.getElementById('cmdPalette');
  const openCmdPaletteBtn = document.getElementById('openCmdPalette');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');

  function getCommands() {
    return [
      { label: 'Open Edit Portal (Customize Content)', hint: 'Portal', action: openEditPortal },
      { label: 'Go to About & Summary', hint: '#about', action: () => (location.hash = '#about') },
      { label: 'Go to Projects & Startup Work', hint: '#projects', action: () => (location.hash = '#projects') },
      { label: 'Go to Research & Publications', hint: '#research', action: () => (location.hash = '#research') },
      { label: 'Go to Skills & Stack', hint: '#skills', action: () => (location.hash = '#skills') },
      { label: 'Go to Education & Certifications', hint: '#credentials', action: () => (location.hash = '#credentials') },
      { label: 'Go to Contact', hint: '#contact', action: () => (location.hash = '#contact') },
      ...PORTFOLIO_DATA.projects.map((proj) => ({
        label: `Inspect ${proj.title}`,
        hint: 'Project',
        action: () => openProject(proj.id)
      })),
      {
        label: 'Copy Email Address',
        hint: PORTFOLIO_DATA.profile.email,
        action: async () => {
          await navigator.clipboard.writeText(PORTFOLIO_DATA.profile.email);
          showToast('Copied email: ' + PORTFOLIO_DATA.profile.email);
        }
      },
      { label: 'Toggle Light / Dark Theme', hint: 'Appearance', action: () => themeToggle.click() },
      {
        label: 'Open GitHub Profile',
        hint: 'External',
        action: () => window.open(PORTFOLIO_DATA.profile.githubUrl, '_blank', 'noopener')
      }
    ];
  }

  function renderCommands(filter = '') {
    const q = filter.trim().toLowerCase();
    const matches = getCommands().filter(
      (c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
    );
    cmdList.innerHTML = '';
    matches.forEach((cmd, idx) => {
      const li = document.createElement('li');
      li.className = 'cmd-item' + (idx === 0 ? ' active' : '');
      li.setAttribute('role', 'option');
      li.innerHTML = `<span>${escapeHtml(cmd.label)}</span><small>${escapeHtml(cmd.hint)}</small>`;
      li.addEventListener('click', () => {
        cmdPalette.hidden = true;
        cmd.action();
      });
      cmdList.appendChild(li);
    });
  }

  function openCmd() {
    cmdPalette.hidden = false;
    cmdInput.value = '';
    renderCommands('');
    setTimeout(() => cmdInput.focus(), 20);
  }

  openCmdPaletteBtn.addEventListener('click', openCmd);
  cmdInput.addEventListener('input', (e) => renderCommands(e.target.value));
  cmdPalette.addEventListener('click', (e) => {
    if (e.target === cmdPalette) cmdPalette.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdPalette.hidden) openCmd();
      else cmdPalette.hidden = true;
    } else if (e.key === 'Escape') {
      cmdPalette.hidden = true;
      projectModal.hidden = true;
      editPortalModal.hidden = true;
      ownerLoginModal.hidden = true;
    }
  });

  // Initial render
  renderPortfolio();
})();
