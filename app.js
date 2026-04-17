/* ============================================
   ANTIGRAVITY LOVE APP — JavaScript Engine
   ============================================ */

// ─── State ─────────────────────────────────
let currentScreen = 'splash';
const startDate = new Date('2023-01-15');

// ─── Navigation ────────────────────────────
function navigateTo(screenName) {
  // Deactivate current screen
  const allScreens = document.querySelectorAll('.screen');
  allScreens.forEach(s => s.classList.remove('active'));

  // Activate target screen
  const target = document.getElementById('screen-' + screenName);
  if (target) {
    target.classList.add('active');
    currentScreen = screenName;

    // Scroll to top
    target.scrollTop = 0;
  }

  // Update nav active states on all bottom navs
  document.querySelectorAll('.bottom-nav').forEach(nav => {
    nav.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
      if (item.dataset.screen === screenName) {
        item.classList.add('active');
      }
    });
  });
}

// ─── Nav Click Handlers ────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Attach click listeners to all nav items
  document.querySelectorAll('.nav-item[data-screen]').forEach(item => {
    item.addEventListener('click', () => {
      const screenName = item.dataset.screen;
      navigateTo(screenName);
    });
  });

  // Generate splash particles
  generateSplashParticles();

  // Generate ambient stars for screens
  generateAmbientStars('homeStars', 30);
  generateAmbientStars('journeyStars', 25);
  generateAmbientStars('addStars', 20);
  generateAmbientStars('profileStars', 25);

  // Update day counter
  updateDayCounter();

  // Scroll chat to bottom
  scrollChatToBottom();
});

// ─── Day Counter ───────────────────────────
function updateDayCounter() {
  const now = new Date();
  const diff = Math.floor((now - startDate) / (1000 * 60 * 60 * 24));
  const formatted = diff.toLocaleString();

  const el1 = document.getElementById('statDays');
  const el2 = document.getElementById('togetherSince');
  const el3 = document.getElementById('profileDays');

  if (el1) el1.textContent = formatted;
  if (el2) el2.textContent = formatted + ' days';
  if (el3) el3.textContent = formatted;
}

// ─── Splash Particles ─────────────────────
function generateSplashParticles() {
  const container = document.getElementById('splashParticles');
  if (!container) return;

  // Stars
  for (let i = 0; i < 40; i++) {
    const star = document.createElement('div');
    star.className = 'splash-particle star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDuration = (2 + Math.random() * 4) + 's';
    star.style.animationDelay = Math.random() * 3 + 's';
    star.style.width = (1 + Math.random() * 3) + 'px';
    star.style.height = star.style.width;
    container.appendChild(star);
  }

  // Hearts
  const hearts = ['💕', '💖', '✨', '💗', '🤍', '💫'];
  for (let i = 0; i < 10; i++) {
    const heart = document.createElement('div');
    heart.className = 'splash-particle heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = (80 + Math.random() * 30) + '%';
    heart.style.animationDuration = (6 + Math.random() * 8) + 's';
    heart.style.animationDelay = Math.random() * 5 + 's';
    heart.style.fontSize = (12 + Math.random() * 14) + 'px';
    container.appendChild(heart);
  }
}

// ─── Ambient Stars ─────────────────────────
function generateAmbientStars(containerId, count) {
  const container = document.getElementById(containerId);
  if (!container) return;

  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'ambient-star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDuration = (2 + Math.random() * 5) + 's';
    star.style.animationDelay = Math.random() * 4 + 's';
    star.style.width = (1 + Math.random() * 2) + 'px';
    star.style.height = star.style.width;
    container.appendChild(star);
  }
}

// ─── Mood Selector ─────────────────────────
function selectMood(el) {
  document.querySelectorAll('.mood-option').forEach(m => m.classList.remove('selected'));
  el.classList.add('selected');
}

// ─── Submit Memory ─────────────────────────
function submitMemory() {
  const title = document.getElementById('memoryTitle').value.trim();
  const date = document.getElementById('memoryDate').value;
  const story = document.getElementById('memoryStory').value.trim();
  const mood = document.querySelector('.mood-option.selected');

  if (!title) {
    showToast('💭 Give your memory a name!');
    return;
  }

  // Show success toast
  showToast('✨ Memory saved to the stars!');

  // Clear form
  document.getElementById('memoryTitle').value = '';
  document.getElementById('memoryDate').value = '';
  document.getElementById('memoryStory').value = '';
  if (mood) mood.classList.remove('selected');

  // Navigate to home after a moment
  setTimeout(() => navigateTo('home'), 1500);
}

// ─── Chat ──────────────────────────────────
const loveResponses = [
  "You're the best thing that ever happened to me 💕",
  "I love you to the moon and back 🌙",
  "Every moment with you feels like magic ✨",
  "You make my heart skip a beat 💓",
  "Can't wait to see you tonight 🥰",
  "You're my favorite person in the whole universe 🌌",
  "I'm so lucky to have you 🍀💖",
  "You're my sunshine on a cloudy day ☀️",
  "Together, we can conquer anything 💪❤️",
  "I fall more in love with you every single day 😘",
];

function sendChat() {
  const input = document.getElementById('chatInput');
  const message = input.value.trim();
  if (!message) return;

  const chatMessages = document.getElementById('chatMessages');
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Add sent message
  const sentBubble = document.createElement('div');
  sentBubble.className = 'chat-bubble sent';
  sentBubble.innerHTML = `${escapeHtml(message)}<span class="chat-time">${time}</span>`;
  chatMessages.appendChild(sentBubble);

  input.value = '';
  scrollChatToBottom();

  // Simulate reply after short delay
  setTimeout(() => {
    const reply = loveResponses[Math.floor(Math.random() * loveResponses.length)];
    const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const receivedBubble = document.createElement('div');
    receivedBubble.className = 'chat-bubble received';
    receivedBubble.innerHTML = `${reply}<span class="chat-time">${replyTime}</span>`;
    chatMessages.appendChild(receivedBubble);
    scrollChatToBottom();
  }, 800 + Math.random() * 1200);
}

function scrollChatToBottom() {
  const chatMessages = document.getElementById('chatMessages');
  if (chatMessages) {
    setTimeout(() => {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 50);
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ─── Toast ─────────────────────────────────
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}
