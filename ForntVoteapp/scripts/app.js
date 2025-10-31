// Main Application JavaScript
class VoteSecureApp {
  constructor() {
    this.currentPage = 'home';
    this.isAuthenticated = false;
    this.countdowns = {};
    this.isDarkMode = true; // Default to dark mode
    this.isSidebarCollapsed = false; // Track sidebar state
    this.polls = [
      {
        id: "1",
        title: "City Mayor Election 2025",
        description: "Choose your preferred candidate for the upcoming mayoral election",
        options: ["John Smith", "Sarah Johnson", "Michael Brown"],
        votes: [1247, 892, 631],
        endTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000 + 12 * 60 * 60 * 1000 + 30 * 60 * 1000),
        isActive: true
      },
      {
        id: "2",
        title: "Community Park Initiative",
        description: "Should we build a new community park in the downtown area?",
        options: ["Yes, build it", "No, not needed", "Need more information"],
        votes: [423, 187, 92],
        endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000 + 45 * 60 * 1000),
        isActive: true
      }
    ];
    
    this.init();
  }

  // init() {
  //   console.log('Initializing VoteSecureApp...');
  //   this.loadThemePreference();
  //   this.loadSidebarPreference();
  //   this.setupEventListeners();
  //   this.setupSidebarNavigation();
  //   this.startCountdown();
  //   this.loadPageContent(this.currentPage);
  //   this.setActivePage(this.currentPage);
  //   // Load user authentication state from localStorage
  //   this.loadUserFromStorage();
  // }

    init() {
    console.log('Initializing VoteSecureApp...');
    this.loadThemePreference();
    this.loadSidebarPreference();

    // Load local cached user first so initial UI doesn't flash wrong items
    this.loadUserFromStorage();

    // Fetch authoritative current user from backend (if token exists),
    // then build UI after user state is resolved.
    this.fetchCurrentUser().finally(() => {
      this.setupEventListeners();
      this.setupSidebarNavigation();
      this.startCountdown();
      this.loadPageContent(this.currentPage);
      this.setActivePage(this.currentPage);
    });
  }

  
  // Handle login response: store token + user, update UI and navigate home
  async handleLoginResponse(responseJson) {
    if (!responseJson) return;
    const resp = responseJson || {};
    const payload = resp.data || resp;
    const token = (payload.token) || (resp.token) || (payload.user && payload.user.token) || null;
    if (token) {
      try { localStorage.setItem('token', token); } catch (e) {}
    }
    const userObj = payload.user || payload;
    if (userObj && (Array.isArray(userObj.roles) || userObj.id || userObj.name)) {
      this.setUser(userObj);
    } else {
      await this.fetchCurrentUser();
    }
    try { this.setupSidebarNavigation(); } catch (e) {}
    try { this.renderPage(); } catch (e) {}
    // if on login page, redirect to index
    const current = window.location.pathname.toLowerCase();
    if (current.includes('login')) window.location.href = '/index.html';
    else if (this.navigateToPage) this.navigateToPage('home');
  }


  loadThemePreference() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      this.isDarkMode = false;
      this.applyTheme();
    }
  }

  loadSidebarPreference() {
    const savedSidebarState = localStorage.getItem('sidebarCollapsed');
    if (savedSidebarState === 'true') {
      this.isSidebarCollapsed = true;
      this.applySidebarState();
    }
  }
// Load user authentication state from localStorage
  loadUserFromStorage() {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        this.user = JSON.parse(raw);
        this.isAuthenticated = true;
      } else {
        this.user = null;
        this.isAuthenticated = false;
      }
    } catch (e) {
      console.error('Failed to parse stored user', e);
      this.user = null;
      this.isAuthenticated = false;
    }
  }
  //set useer in local storage
  setUser(userObjOrId, name, roles) {
    let userObj;

    // If caller passed an object, use it
    if (typeof userObjOrId === 'object' && userObjOrId !== null) {
      userObj = Object.assign({}, userObjOrId);
    } else {
      // Otherwise build object from args
      userObj = {
        id: userObjOrId || null,
        name: name || null,
        roles: Array.isArray(roles) ? roles : (roles ? [roles] : [])
      };
    }

    // Ensure required fields with sensible defaults for dev/testing
    if (!userObj.id) {
      const base = (userObj.name || 'guest').toString().toLowerCase().replace(/\s+/g, '-');
      userObj.id = `dev-${base}`;
    }
    userObj.name = userObj.name || 'Guest User';
    userObj.roles = Array.isArray(userObj.roles) && userObj.roles.length ? userObj.roles : ['guest'];

    this.user = userObj;
    this.isAuthenticated = !!userObj;
    try { localStorage.setItem('user', JSON.stringify(userObj)); } catch (e) {}
    // update UI immediately
    try { this.setupSidebarNavigation(); } catch (e) {}
    this.renderPage();
  }

  clearUser() {
    this.user = null;
    this.isAuthenticated = false;
    localStorage.removeItem('user');
    this.renderPage();
  }

  hasRole(role) {
    return !!(this.user && Array.isArray(this.user.roles) && this.user.roles.includes(role));
  }
  

   isAdmin() { return this.hasRole('admin'); }
  isVoter() { return this.hasRole('student'); } // voter
  isCandidate() { return this.hasRole('candidate'); }
 
  // code end for roles

  applyTheme() {
    const body = document.body;
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const themeLabel = document.getElementById('theme-label');
    
    if (this.isDarkMode) {
      body.classList.remove('light-mode');
      if (themeToggleBtn) themeToggleBtn.classList.remove('active');
      if (themeLabel) themeLabel.textContent = 'Dark Mode';
    } else {
      body.classList.add('light-mode');
      if (themeToggleBtn) themeToggleBtn.classList.add('active');
      if (themeLabel) themeLabel.textContent = 'Light Mode';
    }
    
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
  }

  applySidebarState() {
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('main-content');
    
    if (this.isSidebarCollapsed) {
      sidebar.classList.add('collapsed');
      mainContent.style.marginLeft = '4rem';
    } else {
      sidebar.classList.remove('collapsed');
      mainContent.style.marginLeft = '16rem';
    }
    
    localStorage.setItem('sidebarCollapsed', this.isSidebarCollapsed.toString());
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    this.applyTheme();
  }

  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
    this.applySidebarState();
  }

  loadPageContent(page) {
    console.log('Loading page content for:', page);
    const contentMap = {
      'home': 'components/homepage.html',
      'profile': 'components/profile.html',
      'polls': 'components/polls.html',
      'results': 'components/results.html',
      'settings': 'components/settings.html'
    };

    fetch(contentMap[page])
      .then(response => {
        console.log('Page response status:', response.status);
        return response.text();
      })
      .then(html => {
        console.log('Page HTML loaded, length:', html.length);
        document.getElementById('main-content').innerHTML = html;
        this.renderPage();
        this.setupThemeToggle(); // Setup theme toggle after loading settings
      })
      .catch(error => {
        console.error('Error loading page content:', error);
      });
  }

  setupEventListeners() {
    // Mobile menu toggle
    const menuToggle = document.getElementById('menu-toggle');
    if (menuToggle) {
      menuToggle.addEventListener('click', () => {
        const sidebar = document.querySelector('.sidebar');
        if (sidebar) {
          sidebar.classList.toggle('open');
        }
      });
    }

    // Sidebar toggle button
    const sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
    if (sidebarToggleBtn) {
      sidebarToggleBtn.addEventListener('click', () => {
        this.toggleSidebar();
      });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
      const sidebar = document.querySelector('.sidebar');
      const menuToggle = document.getElementById('menu-toggle');
      
      if (window.innerWidth <= 768 && sidebar && !sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    });
  }

  setupThemeToggle() {
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        this.toggleTheme();
      });
      
      // Set initial state
      if (!this.isDarkMode) {
        themeToggleBtn.classList.add('active');
      }
    }
  }

 setupSidebarNavigation() {
    console.log('Setting up sidebar navigation...');
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    console.log('Found sidebar items:', sidebarItems.length);
    
    sidebarItems.forEach((item, index) => {
      // role restrictions placed on element via data-roles attribute (CSV)
      const rolesCsv = item.dataset.roles || ''; // e.g. "admin,student"
      const allowedRoles = rolesCsv.split(',').map(r=>r.trim()).filter(Boolean);
      // If allowedRoles defined, hide item if current user lacks role
      if (allowedRoles.length > 0) {
        const visible = this.isAuthenticated && allowedRoles.some(r => this.hasRole(r));
        // For pages that should be public even if not authenticated, include 'public' in data-roles.
        if (!visible) item.style.display = 'none';
        else item.style.display = '';
      } else {
        // no data-roles => visible to all
        item.style.display = '';
      }

      item.addEventListener('click', (e) => {
        const page = e.currentTarget.dataset.page;
        console.log('Navigating to page:', page);
        this.navigateToPage(page);
        if (window.innerWidth <= 768) {
          const sidebar = document.querySelector('.sidebar');
          if (sidebar) sidebar.classList.remove('open');
        }
      });
    });
  }

  setActivePage(page) {
    console.log('Setting active page:', page);
    // Update active state in sidebar
    const sidebarItems = document.querySelectorAll('.sidebar-item');
    sidebarItems.forEach(item => {
      item.classList.remove('active');
    });
    
    const activeItem = document.querySelector(`[data-page="${page}"]`);
    if (activeItem) {
      activeItem.classList.add('active');
      console.log('Active item set:', activeItem.textContent.trim());
    } else {
      console.log('Active item not found for page:', page);
    }
  }

  navigateToPage(page) {
    console.log('Navigating to page:', page);
    this.currentPage = page;
    this.setActivePage(page);
    this.loadPageContent(page);
  }

  startCountdown() {
    setInterval(() => {
      const countdowns = {};
      this.polls.forEach(poll => {
        const now = new Date().getTime();
        const timeLeft = poll.endTime.getTime() - now;
        
        if (timeLeft > 0) {
          const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
          const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
          
          countdowns[poll.id] = {
            days,
            hours,
            minutes,
            seconds,
            expired: false
          };
        } else {
          countdowns[poll.id] = {
            days: 0,
            hours: 0,
            minutes: 0,
            seconds: 0,
            expired: true
          };
        }
      });
      
      this.countdowns = countdowns;
      this.updateCountdownDisplay();
    }, 1000);
  }

  updateCountdownDisplay() {
    const countdownElements = document.querySelectorAll('.countdown-display');
    countdownElements.forEach(element => {
      const pollId = element.dataset.pollId;
      if (pollId && this.countdowns[pollId]) {
        const countdown = this.countdowns[pollId];
        this.renderCountdown(element, countdown);
      }
    });
  }

  renderCountdown(element, countdown) {
    if (countdown.expired) {
      element.innerHTML = '<div class="text-3xl font-mono font-bold text-red-400">VOTING ENDED</div>';
    } else {
      const parts = [];
      if (countdown.days > 0) parts.push(`${countdown.days}d`);
      if (countdown.hours > 0) parts.push(`${countdown.hours}h`);
      if (countdown.minutes > 0) parts.push(`${countdown.minutes}m`);
      parts.push(`${countdown.seconds}s`);
      
      element.innerHTML = `
        <div class="text-3xl font-mono font-bold text-green-400">${parts.join(' ')}</div>
        <div class="grid grid-cols-4 gap-2 text-center">
          <div class="bg-green-500/10 rounded-lg p-2">
            <div class="text-xl font-bold text-green-400">${countdown.days}</div>
            <div class="text-xs text-gray-400">DAYS</div>
          </div>
          <div class="bg-green-500/10 rounded-lg p-2">
            <div class="text-xl font-bold text-green-400">${countdown.hours}</div>
            <div class="text-xs text-gray-400">HOURS</div>
          </div>
          <div class="bg-green-500/10 rounded-lg p-2">
            <div class="text-xl font-bold text-green-400">${countdown.minutes}</div>
            <div class="text-xs text-gray-400">MINS</div>
          </div>
          <div class="bg-green-500/10 rounded-lg p-2">
            <div class="text-xl font-bold text-green-400">${countdown.seconds}</div>
            <div class="text-xs text-gray-400">SECS</div>
          </div>
        </div>
      `;
    }
  }

  renderPage() {
    switch (this.currentPage) {
      case 'home':
        this.renderHomepage();
        break;
      case 'profile':
        this.renderProfile();
        break;
      case 'polls':
        this.renderPolls();
        break;
      case 'results':
        this.renderResults();
        break;
      case 'settings':
        this.renderSettings();
        break;
    }
  }

  renderHomepage() {
    const sessionsGrid = document.getElementById('sessionsGrid');
    const votingSection = document.getElementById('votingSection');
     const candidatesSectionId = 'candidatesSection';
    
    if (sessionsGrid) {
      sessionsGrid.innerHTML = this.polls.map(poll => this.renderSessionCard(poll)).join('');
    }
    
    if (votingSection) {
      if (this.isAuthenticated) {
        votingSection.innerHTML = this.polls.map(poll => this.renderVotingCard(poll)).join('');
      } else {
        votingSection.innerHTML = this.renderAuthRequired();
      }
    }

    // Render candidates section below votingSection if authenticated
    let candidatesSection = document.getElementById(candidatesSectionId);
    if (!candidatesSection) {
      candidatesSection = document.createElement('div');
      candidatesSection.id = candidatesSectionId;
      candidatesSection.className = 'mt-8';
      votingSection?.parentNode?.insertBefore(candidatesSection, votingSection.nextSibling);
    }

    if (!this.isAuthenticated) {
      candidatesSection.innerHTML = '';
    } else if (this.isVoter()) {
      // Voter view: show candidates + Vote buttons
      candidatesSection.innerHTML = `
        <div class="bg-green-900/40 rounded-xl p-6 shadow-lg mb-8">
          <h2 class="text-2xl font-bold text-green-400 mb-4">All Candidates</h2>
          <div id="candidatesList" class="grid gap-4"></div>
        </div>
      `;
      this.loadAndRenderCandidatesForVoters();
    } else if (this.isCandidate()) {
      // Candidate view: show members/users, no voting controls
      candidatesSection.innerHTML = `
        <div class="bg-black/20 rounded-xl p-6 shadow-lg mb-8">
          <h2 class="text-2xl font-bold text-green-400 mb-4">Members / Voters</h2>
          <div id="candidatesList" class="grid gap-4"></div>
        </div>
      `;
      this.loadAndRenderMembersForCandidate();
    } else if (this.isAdmin()) {
      // Admin view: management controls
      candidatesSection.innerHTML = `
        <div class="bg-green-900/20 rounded-xl p-6 shadow-lg mb-8">
          <h2 class="text-2xl font-bold text-green-400 mb-4">Manage Candidates</h2>
          <div id="candidatesList" class="grid gap-4"></div>
        </div>
      `;
      this.loadAndRenderCandidatesForAdmin();
    } else {
      candidatesSection.innerHTML = `<div class="text-gray-400 p-4">No role-specific content available.</div>`;
    }


    
    this.updateCountdownDisplay();
  }

  renderSessionCard(poll) {
    const countdown = this.countdowns[poll.id] || { expired: false };
    const display = countdown.expired ? 'VOTING ENDED' : this.formatCountdown(countdown);
    const isExpired = countdown.expired ? 'text-red-400' : 'text-green-400';
    
    return `
      <div class="session-card">
        <h4 class="session-title">${poll.title}</h4>
        <div class="countdown-display" data-poll-id="${poll.id}">
          <div class="text-3xl font-mono font-bold mb-2 ${isExpired}">${display}</div>
          ${!countdown.expired ? `
            <div class="grid grid-cols-4 gap-2 text-center">
              <div class="bg-green-500/10 rounded-lg p-2">
                <div class="text-xl font-bold text-green-400">${countdown.days || 0}</div>
                <div class="text-xs text-gray-400">DAYS</div>
              </div>
              <div class="bg-green-500/10 rounded-lg p-2">
                <div class="text-xl font-bold text-green-400">${countdown.hours || 0}</div>
                <div class="text-xs text-gray-400">HOURS</div>
              </div>
              <div class="bg-green-500/10 rounded-lg p-2">
                <div class="text-xl font-bold text-green-400">${countdown.minutes || 0}</div>
                <div class="text-xs text-gray-400">MINS</div>
              </div>
              <div class="bg-green-500/10 rounded-lg p-2">
                <div class="text-xl font-bold text-green-400">${countdown.seconds || 0}</div>
                <div class="text-xs text-gray-400">SECS</div>
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  renderVotingCard(poll) {
    const countdown = this.countdowns[poll.id] || { expired: false };
    const timeDisplay = countdown.expired ? 'VOTING ENDED' : this.formatCountdown(countdown);
    
    return `
      <div class="voting-card">
        <h3 class="voting-title">${poll.title}</h3>
        <p class="voting-description">${poll.description}</p>
        <div class="time-remaining">
          <div class="time-remaining-content">
            <div class="time-label">
              <svg class="time-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12,6 12,12 16,14"/>
              </svg>
              <span class="time-text">Time Remaining:</span>
            </div>
            <div class="time-display">${timeDisplay}</div>
          </div>
        </div>
        <div class="voting-options">
          ${poll.options.map((option, index) => `
            <button class="voting-option" 
                    onclick="app.castVote('${poll.id}', ${index})"
                    ${countdown.expired ? 'disabled' : ''}>
              <div class="option-content">
                <span class="text-white font-medium">${option}</span>
                <span class="option-votes">${poll.votes[index]} votes</span>
              </div>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  // ...existing code...
  //  All list one
  // ensure fetchJson attaches saved JWT (if any)
  async fetchJson(url, options = {}) {
    try {
      const token = localStorage.getItem('token'); // set at login if backend issues token
      options.headers = Object.assign({ 'Content-Type': 'application/json' }, options.headers || {});
      if (token) options.headers['Authorization'] = 'Bearer ' + token;

      const res = await fetch(url, options);
      if (!res.ok) {
        const txt = await res.text().catch(() => '');
        throw new Error(`HTTP ${res.status} ${res.statusText} ${txt}`);
      }
      return await res.json();
    } catch (err) {
      console.error('fetchJson error', err);
      return { status: false, message: err.message };
    }
  }

  // fetch current user from backend API
  async fetchCurrentUser() {
    try {
      // change endpoint to match your C# API (e.g. /api/Auth/me or /api/Users/me)
      const res = await this.fetchJson('/api/Auth/me');
      // backend should return either { id, name, roles: [...] } or { status: true, data: {...} }
      if (res) {
        if (res.status === false) {
          this.clearUser();
          return;
        }
        const user = res.data || res; // handle both response shapes
        if (user && Array.isArray(user.roles)) {
          this.setUser(user);
        } else {
          this.clearUser();
        }
      } else {
        this.clearUser();
      }
    } catch (e) {
      console.warn('fetchCurrentUser failed', e);
      this.clearUser();
    }
  }

  // load and render candidates for voters
 async loadAndRenderCandidatesForVoters() {
    const candidatesList = document.getElementById('candidatesList');
    if (!candidatesList) return;
    candidatesList.innerHTML = '<div class="text-gray-400">Loading candidates...</div>';
    try {
      const res = await this.fetchJson('/api/Candidate/AllCandidateForVote');
      const result = await res.json();
      if (result.status && result.data && result.data.length) {
        candidatesList.innerHTML = result.data.map(c => `
          <div class="candidate-card bg-green-800/60 rounded-lg p-4 flex flex-col md:flex-row md:items-center gap-4 shadow border border-green-700">
            <div class="candidate-img-wrapper">
              <img src="${c.imageUrl || c.image || 'assets/default-user.png'}" alt="${c.name}" class="candidate-img" onerror="this.onerror=null;this.src='assets/default-user.png';">
            </div>
            <div class="flex-1">
              <div class="font-semibold text-lg text-green-300">${c.name}</div>
              <div class="text-sm text-gray-300">Party: <span class="text-green-200">${c.party||'-'}</span></div>
              <div class="text-sm text-gray-300">Position: <span class="text-green-200">${c.positionName||'-'}</span></div>
              <div class="text-sm text-gray-400">Votes: <span class="text-green-400">${c.voteCount||0}</span></div>
            </div>
            <div>
              <button class="vote-btn bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded transition" data-candidate-id="${c.candidateId}">Vote</button>
            </div>
          </div>
        `).join('');
        candidatesList.querySelectorAll('.vote-btn').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-candidate-id');
            const candidate = result.data.find(x => String(x.candidateId) === String(id));
            this.confirmVoteForCandidate(candidate);
          });
        });
      } else {
        candidatesList.innerHTML = '<div class="text-red-400">No candidates found.</div>';
      }
    } catch (err) {
      candidatesList.innerHTML = '<div class="text-red-400">Failed to load candidates.</div>';
    }
  }

  async loadAndRenderMembersForCandidate() {
    const candidatesList = document.getElementById('candidatesList');
    if (!candidatesList) return;
    candidatesList.innerHTML = '<div class="text-gray-400">Loading members...</div>';
    try {
      const res = await this.fetchJson('/api/Voter/Getall');
      const result = await res.json();
      if (result.status && result.data && result.data.length) {
        candidatesList.innerHTML = result.data.map(u => `
          <div class="candidate-card bg-black/20 rounded-lg p-4 flex items-center gap-4 border border-green-700">
            <div class="candidate-img-wrapper">
              <img src="${u.imageUrl || u.photo || 'assets/default-user.png'}" alt="${u.name||u.username}" class="candidate-img" onerror="this.onerror=null;this.src='assets/default-user.png';">
            </div>
            <div class="flex-1">
              <div class="font-semibold text-lg text-green-300">${u.name||u.username||'Unknown'}</div>
              <div class="text-sm text-gray-300">Role: <span class="text-green-200">${(u.roles||[]).join(', ')||'user'}</span></div>
              <div class="text-sm text-gray-400">Joined: ${u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '-'}</div>
            </div>
          </div>
        `).join('');
      } else {
        candidatesList.innerHTML = '<div class="text-red-400">No members found.</div>';
      }
    } catch (err) {
      candidatesList.innerHTML = '<div class="text-red-400">Failed to load members.</div>';
    }
  }

  async loadAndRenderCandidatesForAdmin() {
    const candidatesList = document.getElementById('candidatesList');
    if (!candidatesList) return;
    candidatesList.innerHTML = '<div class="text-gray-400">Loading candidates (admin)...</div>';
    try {
      const res = await this.fetchJson('/api/Candidate/all');
      const result = await res.json();
      if (result.status && result.data && result.data.length) {
        candidatesList.innerHTML = result.data.map(c => `
          <div class="candidate-card bg-green-900/30 rounded-lg p-4 flex items-center gap-4 border border-green-600">
            <div class="candidate-img-wrapper">
              <img src="${c.imageUrl || c.image || 'assets/default-user.png'}" alt="${c.name}" class="candidate-img" onerror="this.onerror=null;this.src='assets/default-user.png';">
            </div>
            <div class="flex-1">
              <div class="font-semibold text-lg text-green-300">${c.name}</div>
              <div class="text-sm text-gray-300">Position: <span class="text-green-200">${c.positionName||'-'}</span></div>
            </div>
            <div class="admin-controls">
              <button class="btn-edit bg-yellow-500 text-black py-1 px-3 rounded mr-2" data-id="${c.candidateId}">Edit</button>
              <button class="btn-delete bg-red-500 text-white py-1 px-3 rounded" data-id="${c.candidateId}">Delete</button>
            </div>
          </div>
        `).join('');
        candidatesList.querySelectorAll('.btn-delete').forEach(b => {
          b.addEventListener('click', async () => {
            if (!confirm('Delete candidate?')) return;
            const id = b.getAttribute('data-id');
            await fetch(`/api/Candidate/delete/${id}`, { method: 'DELETE' });
            this.loadAndRenderCandidatesForAdmin();
          });
        });
      } else {
        candidatesList.innerHTML = '<div class="text-red-400">No candidates found.</div>';
      }
    } catch (err) {
      candidatesList.innerHTML = '<div class="text-red-400">Failed to load candidates.</div>';
    }
  }
// ...existing code...


  confirmVoteForCandidate(candidate) {
    if (!candidate) return;
    if (confirm(`Do you want to vote for ${candidate.name} (${candidate.party}) for ${candidate.positionName}?`)) {
      this.voteForCandidate(candidate.candidateId);
    }
  }
  // cast vote

  async voteForCandidate(candidateId) {
    try {
      const res = await fetch(`/api/Vote/cast`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ candidateId })
      });
      const result = await res.json();
      if (result.status) {
        alert('Your vote has been cast successfully!');
        this.renderHomepage(); // Refresh candidates list
      } else {
        alert(result.message || 'Failed to cast vote.');
      }
    } catch (err) {
      alert('Error casting vote.');
    }
  }


  renderProfile() {
    // Profile is static, no additional rendering needed
  }

  renderPolls() {
    // Polls page is static, no additional rendering needed
  }

  renderResults() {
    // Results page is static, no additional rendering needed
  }

  renderSettings() {
    // Settings page is static, no additional rendering needed
  }

  formatCountdown(countdown) {
    if (countdown.expired) return 'VOTING ENDED';
    
    const parts = [];
    if (countdown.days > 0) parts.push(`${countdown.days}d`);
    if (countdown.hours > 0) parts.push(`${countdown.hours}h`);
    if (countdown.minutes > 0) parts.push(`${countdown.minutes}m`);
    parts.push(`${countdown.seconds}s`);
    
    return parts.join(' ');
  }

  castVote(pollId, optionIndex) {
    if (!this.isAuthenticated) {
      alert('Please authenticate with facial recognition first');
      return;
    }
    
    const poll = this.polls.find(p => p.id === pollId);
    if (poll) {
      poll.votes[optionIndex]++;
      alert(`Vote cast for option ${optionIndex + 1}!`);
      this.renderPage(); // Re-render to update vote counts
    }
  }

  startFacialAuth() {
    setTimeout(() => {
      this.isAuthenticated = true;
      this.renderPage();
    }, 2000);
  }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded, initializing app...');
  window.app = new VoteSecureApp();
}); 