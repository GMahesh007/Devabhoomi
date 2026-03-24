// ===== TEMPLE DATA =====
const templesData = [
  {
    temple_name: "Arulmigu Thiruthani Murugan Temple",
    temple_location: "Thiruthani Hill",
    district: "Tiruvallur",
    state: "Tamil Nadu",
    country: "India",
    address: "Thiruthani Hill, Thiruthani, Tamil Nadu 631209, India",
    temple_description: "Tiruttani is the fifth abode of (Arupadai Veedu Six Houses). Sri Subramanyaswamy, 'Muruga' to his devotees, in Tamilnadu. He fought a fierce battle with Surapadman and taught a lesson at Thiruchendur. Later Lord Muruga waged a Holy war on the Tribal King of Vallimalai and joined hands with Valli. It is at this Holy THANIGAI HILL his anger subsided. THANIGAI meaning subsidence of anger. The present Temple dates back to the Pallava period. Cholas and Vijayanagara rulers patronised it. Many Tamil saint poets sung songs in praise of the temple.",
    architecture: "Eastern and Western gopurams built by Vijayanagara Kings in Dravida style. The temple has three entrance towers (gopuras), a gilded golden vimana, and magnificent stucco figures.",
    temple_image: "https://templesofindia.org/assets/compressed/8869d442e5bc77a5d408552b638de814_1157.jpg"
  },
  {
    temple_name: "Venkateswara Temple, Tirumala",
    temple_location: "Tirupati",
    district: "Chittoor",
    state: "Andhra Pradesh",
    country: "India",
    address: "S Mada St, Tirumala, Tirupati, Andhra Pradesh 517504, India",
    temple_description: "Lord Venkateswara, an incarnation of Vishnu, appeared here to save mankind from Kali Yuga. The Tirumala Hills are 853m above sea level with seven peaks representing seven heads of Adisesha. It is the richest temple in the world, visited by 50,000 to 100,000 pilgrims daily. The temple is constructed in Dravidian architecture starting from 300 AD. The Garbagriha is called Ananda Nilayam.",
    architecture: "Dravidian architecture with three Dwarams, two Pradakshinams, and the Ananda Nilayam Vimanam covered with gold plates. Features the golden Bangaruvakili entrance with Dasavathaaram carvings.",
    temple_image: "https://templesofindia.org/assets/compressed/6a8289f60e3826e1f7e914dabd3a1505_219.jpg"
  },
  {
    temple_name: "Marikamba Temple",
    temple_location: "Sagar",
    district: "Shimoga",
    state: "Karnataka",
    country: "India",
    address: "JC Road, Sagar, Karnataka 577401, India",
    temple_description: "The Marikamba Temple is located in Sagar Town, Karnataka. It features the image of goddess Marikamba Devi, a form of Durga. Built during the reign of Venkatappa Nayak in the 16th century. Adi Shankaracharya consecrated the footprints of the goddess. Venkatappa Nayaka adopted this deity as his family goddess after winning a battle.",
    architecture: "Traditional temple architecture with central sanctum housing the deity.",
    temple_image: "https://templesofindia.org/assets/compressed/656ca33e1aff446d2cdf2243ae782a94_1150.jpg"
  },
  {
    temple_name: "Thirumalai Kovil, Panpozhi",
    temple_location: "Panboli",
    district: "Tenkasi",
    state: "Tamil Nadu",
    country: "India",
    address: "Thirumalai Kovil, Bhagavathipuram, Shenkottai, Tenkasi District, Tamil Nadu",
    temple_description: "There are 625 steps to reach the temple at the hill top. Lord Muruga appeared in the priest's dream and revealed the location of His vigraham. Sivakami Ammal built the stone mandap with great determination. The sacred spring Ashta Padmakulam (also called Poonchunai) is at the hilltop. The Saptha Kannikas are installed on the spring's banks.",
    architecture: "Hill-top temple with 625 steps. Built by the Pandala king with traditional Tamil temple style.",
    temple_image: "https://templesofindia.org/assets/compressed/3525c7171cf66ac2c5e033390aacd93a_219.jpeg"
  },
  {
    temple_name: "Sree Vadakkunatha Temple",
    temple_location: "Pandalam Thekkekara",
    district: "Pathanamthitta",
    state: "Kerala",
    country: "India",
    address: "Pandalam Thekkekara, Kerala 689502, India",
    temple_description: "Thumpamon Vadakkumnatha Temple whispers fascinating legendary fables. It has two round Sreekovils. The first is dedicated to Vadakkumnathan (Lord Murugan). The second Sreekovil houses Balamurugan and is adorned with magnificent mural paintings. Based on Kerala's Pancha-Prakara temple layout.",
    architecture: "Traditional Kerala temple with Pancha-Prakara Layout, featuring two round Sreekovils with mural paintings.",
    temple_image: "https://templesofindia.org/assets/compressed/8004537cfb2051379f636af03a1878a4_219.jpg"
  },
  {
    temple_name: "Sri Sivasailanathar Temple, Sivasailam",
    temple_location: "Sivasailam",
    district: "Tirunelveli",
    state: "Tamil Nadu",
    country: "India",
    address: "Sabankul, Ambasamudram, Tirunelveli, Tamil Nadu 627425, India",
    temple_description: "Sivasailam is surrounded by Velli Malai (silver hill) and Western Ghats. Legend says cows gathered on a hill and showered milk upon a rock, where a Shiva Lingam appeared. Lord Sivasailanathar has lines on His back resembling hair, earning the name Sadaiappar.",
    architecture: "Traditional Shiva temple with a single sanctum on a hill near the Gadananathi River.",
    temple_image: "https://templesofindia.org/assets/compressed/88a7624583fd5a13c353ecdf04536bff_219.jpeg"
  },
  {
    temple_name: "Vishnupad Mandir",
    temple_location: "Gaya",
    district: "Gaya",
    state: "Bihar",
    country: "India",
    address: "Chand Chaura, Gaya, Bihar 823001, India",
    temple_description: "Lord Vishnu placed his right foot on Gayasura's head to push him beneath the earth. The 40 cm footprint bears nine symbols including Shankam, Chakram and Gadham. The present structure was rebuilt by Devi Ahilya Bai Holkar in 1787. Rama and Sita visited this place. Every day people offer food to Gayasura to keep him underground.",
    architecture: "30 meters tall with 8 rows of carved pillars. Built of large gray granite blocks with iron clamps. Octagonal shrine with a 100-foot pyramidal tower. Gold flag weighing 51 kg on top.",
    temple_image: "https://templesofindia.org/assets/compressed/f072289cf7f796c8d78afd8eb5da326b_1151.jpg"
  },
  {
    temple_name: "Shree Gopinathji Mandir",
    temple_location: "Gadhada",
    district: "Bakod",
    state: "Gujarat",
    country: "India",
    address: "Near Axis Bank, Gadhada, Gujarat 364750, India",
    temple_description: "One of six temples made under Lord Swaminarayan's supervision. Built in the courtyard of Dada Khachar's residence. Lord Swaminarayan personally helped with construction by lifting stones. The shrine has two stories and three domes with beautiful carvings. Idols installed on 9 October 1828.",
    architecture: "Two-storied shrine with three domes and intricate carvings, placed on a high plinth with spacious assembly hall.",
    temple_image: "https://templesofindia.org/assets/compressed/1e5cf65ba6f6ad0d0997900928eec3fd_1297.jpg"
  },
  {
    temple_name: "Palur Viswanatha Swamy Temple",
    temple_location: "T. Palur",
    district: "Ariyalur",
    state: "Tamil Nadu",
    country: "India",
    address: "T. Palur, Tamil Nadu 612904, India",
    temple_description: "Famous as a Navagraha temple, blessed by Kanchi Seer HH Mahaperiyavaa. Navagrahas sculpted in Mysore and installed in 1932. Each has their consort, weapons, Chakra, and Vahana. The Navagrahas are in a separate hall — a unique arrangement.",
    architecture: "Traditional South Indian temple with a special Navagraha hall containing unique sculptures with consorts and vahanas.",
    temple_image: "https://templesofindia.org/assets/compressed/e3ab2f3572e4bc193f8750b6ffc33c81_219.png"
  },
  {
    temple_name: "Sri Satyagireeswarar, Senganur",
    temple_location: "Sannithi St, Senganur",
    district: "Nagapattinam",
    state: "Tamil Nadu",
    country: "India",
    address: "Sannithi St, Senganur, Tamil Nadu 612504",
    temple_description: "A piece of Meru Mount fell here during the contest between Adisesha and Vayu — hence the name Satyagiri. The story of Chandikeswara begins with Visara Saruman, a devoted Shiva bhakta who made Shiva Lingas from river sand and offered milk. Lord Shiva granted him the title Chandikeswara. One of the Mada temples built by Chola king Kochenganan.",
    architecture: "Built on a hill (piece of Meru Mount). Two prakaras — hilltop and ground. Bronze-sounding Mahamandap walls. Shrines for Nataraja, Bhairava, Vinayaka, Muruga and more.",
    temple_image: "https://templesofindia.org/assets/compressed/5cddd4308cbc61d1f4c2f0106ceb93ad_942.png"
  }
];

// ===== QUIZ QUESTIONS =====
const quizQuestions = [
  { q: "Which temple is known as the 'Temple of Seven Hills'?", options: ["Meenakshi Temple", "Venkateswara Temple, Tirumala", "Somnath Temple", "Kedarnath Temple"], answer: 1 },
  { q: "Tiruttani is which abode (Arupadai Veedu) of Lord Muruga?", options: ["First", "Third", "Fifth", "Sixth"], answer: 2 },
  { q: "In which year was Vishnupad Mandir rebuilt by Devi Ahilya Bai Holkar?", options: ["1650", "1787", "1850", "1900"], answer: 1 },
  { q: "Which ruler built the Marikamba Temple in Sagar during the 16th century?", options: ["Krishnadevaraya", "Venkatappa Nayak", "Hyder Ali", "Tipu Sultan"], answer: 1 },
  { q: "How many steps lead to the Thirumalai Kovil (Panpozhi) hilltop temple?", options: ["365", "500", "625", "1000"], answer: 2 },
  { q: "What is the architectural style of the Venkateswara Temple at Tirumala?", options: ["Nagara", "Vesara", "Dravidian", "Indo-Islamic"], answer: 2 },
  { q: "Lord Sivasailanathar is also called 'Sadaiappar' because of lines resembling what?", options: ["Snakes", "Rivers", "Hair", "Vines"], answer: 2 },
  { q: "The Navagraha sculptures at Palur temple were sculpted in which city?", options: ["Chennai", "Mysore", "Thanjavur", "Madurai"], answer: 1 },
  { q: "Shree Gopinathji Mandir in Gadhada was built under whose supervision?", options: ["Lord Krishna", "Lord Swaminarayan", "Adi Shankaracharya", "Ramanujacharya"], answer: 1 },
  { q: "The place 'Satyagiri' (Senganur) got its name from which mythological event?", options: ["Vishnu's footprint", "Ganga's descent", "Piece of Meru Mount falling", "Shiva's dance"], answer: 2 }
];

const quotes = [
  "\"The temple bell echoes through time, connecting the soul to the divine.\"",
  "\"In every stone of a temple lies the devotion of a thousand hearts.\"",
  "\"Knowledge of the sacred is the path to inner peace.\"",
  "\"Where devotion meets knowledge, wisdom is born.\"",
  "\"The greatest journey is the one that leads you to the divine within.\"",
  "\"Temples are not just buildings of stone; they are bridges between earth and heaven.\"",
  "\"In the silence of the temple, the soul finds its voice.\""
];

// ===== DOM ELEMENTS =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ===== NAVBAR =====
const navbar = $('#navbar');
const navToggle = $('#navToggle');
const navLinks = $('#navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  const btn = $('#backToTop');
  btn.classList.toggle('visible', window.scrollY > 400);
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.classList.toggle('open');
});

$$('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
  });
});

// Active nav link on scroll
const sections = $$('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    const top = s.offsetTop - 100;
    if (window.scrollY >= top) current = s.getAttribute('id');
  });
  $$('.nav-link').forEach(l => {
    l.classList.remove('active');
    if (l.getAttribute('href') === '#' + current) l.classList.add('active');
  });
});

// Back to top
$('#backToTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== HERO PARTICLES =====
(function initParticles() {
  const container = $('#heroParticles');
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.top = Math.random() * 100 + '%';
    p.style.animationDelay = Math.random() * 8 + 's';
    p.style.animationDuration = (6 + Math.random() * 6) + 's';
    container.appendChild(p);
  }
})();

// ===== RENDER TEMPLES =====
function stripHtml(html) {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || '';
}

function renderTemples(filter = 'all') {
  const grid = $('#templesGrid');
  grid.innerHTML = '';
  const states = ['Tamil Nadu', 'Andhra Pradesh', 'Karnataka', 'Kerala'];
  const filtered = filter === 'all' ? templesData
    : filter === 'other' ? templesData.filter(t => !states.includes(t.state))
      : templesData.filter(t => t.state === filter);

  filtered.forEach((t, i) => {
    const desc = stripHtml(t.temple_description);
    const card = document.createElement('div');
    card.className = 'temple-card';
    card.style.animationDelay = (i * 0.1) + 's';
    card.innerHTML = `
      <div class="temple-card-image">
        <img src="${t.temple_image}" alt="${t.temple_name}" loading="lazy"
             onerror="this.src='img/Slider-img1.jpg'" />
        <span class="temple-card-badge">${t.state}</span>
      </div>
      <div class="temple-card-body">
        <h3 class="temple-card-title">${t.temple_name}</h3>
        <p class="temple-card-location"><i class="fas fa-map-marker-alt"></i> ${t.temple_location}, ${t.district}</p>
        <p class="temple-card-desc">${desc}</p>
      </div>
      <div class="temple-card-footer">
        <span class="temple-card-state"><i class="fas fa-landmark"></i> ${t.country}</span>
        <span class="temple-card-more">View Details <i class="fas fa-arrow-right"></i></span>
      </div>
      <div class="temple-card-hover">
        <h4>📜 History</h4>
        <p>${desc}</p>
      </div>`;
    card.addEventListener('click', () => openModal(t));
    grid.appendChild(card);
  });
}
renderTemples();

// Filter buttons
$$('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    $$('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderTemples(btn.dataset.filter);
  });
});

// ===== TEMPLE MODAL =====
function openModal(t) {
  const desc = stripHtml(t.temple_description);
  const arch = stripHtml(t.architecture || '');
  $('#modalImage').src = t.temple_image;
  $('#modalImage').onerror = function () { this.src = 'img/Slider-img1.jpg'; };
  $('#modalTitle').textContent = t.temple_name;
  $('#modalLocation').textContent = `${t.temple_location}, ${t.district}`;
  $('#modalAddress').textContent = t.address;
  $('#modalState').textContent = `${t.state}, ${t.country}`;
  $('#modalDescription').textContent = desc;
  if (arch) {
    $('#modalArchitecture').style.display = 'block';
    $('#modalArchitectureContent').textContent = arch;
  } else {
    $('#modalArchitecture').style.display = 'none';
  }
  $('#templeModal').classList.add('active');
  document.body.style.overflow = 'hidden';
}

$('#modalClose').addEventListener('click', closeModal);
$('#modalBackdrop').addEventListener('click', closeModal);
function closeModal() {
  $('#templeModal').classList.remove('active');
  document.body.style.overflow = '';
}

// ===== SEARCH - RAPIDAPI =====
const RAPID_API_KEY = window.rapidApiKey || '533a79ed00mshbxxxxxxxxx';
const RAPID_API_HOST = 'hindu-temple-info.p.rapidapi.com';

async function searchTemples(query) {
  $('#searchLoading').style.display = 'flex';
  $('#searchResultsGrid').innerHTML = '';
  $('#searchResultsInfo').style.display = 'none';

  try {
    const url = `https://${RAPID_API_HOST}/api/temples?search=${encodeURIComponent(query)}`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'x-rapidapi-key': RAPID_API_KEY,
        'x-rapidapi-host': RAPID_API_HOST
      }
    });

    if (!response.ok) throw new Error('API request failed');
    const data = await response.json();
    const results = data.data || data.results || data || [];
    displaySearchResults(Array.isArray(results) ? results : [results], query);
  } catch (err) {
    console.error('Search error:', err);
    // Fallback: search from local data
    const local = templesData.filter(t =>
      t.temple_name.toLowerCase().includes(query.toLowerCase()) ||
      t.state.toLowerCase().includes(query.toLowerCase()) ||
      t.district.toLowerCase().includes(query.toLowerCase()) ||
      t.temple_description.toLowerCase().includes(query.toLowerCase())
    );
    if (local.length > 0) {
      displaySearchResults(local, query);
    } else {
      $('#searchResultsGrid').innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:var(--text-muted);">
        <i class="fas fa-search" style="font-size:2rem;margin-bottom:12px;display:block;color:var(--primary)"></i>
        <p>No results found for "${query}". Try a different search term.</p></div>`;
      $('#searchResultsInfo').style.display = 'block';
      $('#searchResultsCount').textContent = `0 results for "${query}"`;
    }
  } finally {
    $('#searchLoading').style.display = 'none';
  }
}

function displaySearchResults(results, query) {
  const grid = $('#searchResultsGrid');
  grid.innerHTML = '';
  $('#searchResultsInfo').style.display = 'block';
  $('#searchResultsCount').textContent = `${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`;

  results.forEach(t => {
    const desc = stripHtml(t.temple_description || '');
    const card = document.createElement('div');
    card.className = 'temple-card';
    card.innerHTML = `
      <div class="temple-card-image">
        <img src="${t.temple_image || 'img/Slider-img1.jpg'}" alt="${t.temple_name || 'Temple'}" loading="lazy"
             onerror="this.src='img/Slider-img1.jpg'" />
        <span class="temple-card-badge">${t.state || 'India'}</span>
      </div>
      <div class="temple-card-body">
        <h3 class="temple-card-title">${t.temple_name || 'Unknown Temple'}</h3>
        <p class="temple-card-location"><i class="fas fa-map-marker-alt"></i> ${t.temple_location || ''}, ${t.district || ''}</p>
        <p class="temple-card-desc">${desc}</p>
      </div>
      <div class="temple-card-footer">
        <span class="temple-card-state"><i class="fas fa-landmark"></i> ${t.country || 'India'}</span>
        <span class="temple-card-more">View Details <i class="fas fa-arrow-right"></i></span>
      </div>`;
    card.addEventListener('click', () => openModal(t));
    grid.appendChild(card);
  });
}

$('#searchBtn').addEventListener('click', () => {
  const q = $('#templeSearchInput').value.trim();
  if (q) searchTemples(q);
});
$('#templeSearchInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    const q = e.target.value.trim();
    if (q) searchTemples(q);
  }
});
$$('.search-tag').forEach(tag => {
  tag.addEventListener('click', () => {
    const q = tag.dataset.query;
    $('#templeSearchInput').value = q;
    searchTemples(q);
  });
});

// ===== GALLERY LIGHTBOX =====
$$('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const src = item.querySelector('img').src;
    $('#lightboxImg').src = src;
    $('#lightbox').classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});
$('.lightbox-close').addEventListener('click', () => {
  $('#lightbox').classList.remove('active');
  document.body.style.overflow = '';
});
$('#lightbox').addEventListener('click', (e) => {
  if (e.target === $('#lightbox')) {
    $('#lightbox').classList.remove('active');
    document.body.style.overflow = '';
  }
});

// ===== QUIZ =====
let quizState = { name: '', current: 0, answers: [] };

$('#startQuizBtn').addEventListener('click', () => {
  const name = $('#quizUserName').value.trim();
  if (!name) { showToast('Please enter your name to start the quiz', 'error'); return; }
  quizState.name = name;
  quizState.current = 0;
  quizState.answers = new Array(quizQuestions.length).fill(-1);
  $('#quizEntry').style.display = 'none';
  $('#quizQuestions').style.display = 'block';
  $('#quizResults').style.display = 'none';
  $('#certificatePreview').style.display = 'none';
  renderQuestion();
});

function renderQuestion() {
  const q = quizQuestions[quizState.current];
  const total = quizQuestions.length;
  const i = quizState.current;

  $('#quizProgressFill').style.width = ((i + 1) / total * 100) + '%';
  $('#quizProgressText').textContent = `Question ${i + 1} of ${total}`;
  $('#quizQNumber').textContent = `Q${i + 1}`;
  $('#quizQuestionText').textContent = q.q;

  const opts = $('#quizOptions');
  opts.innerHTML = '';
  q.options.forEach((opt, oi) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option' + (quizState.answers[i] === oi ? ' selected' : '');
    btn.textContent = opt;
    btn.addEventListener('click', () => {
      quizState.answers[i] = oi;
      opts.querySelectorAll('.quiz-option').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
    opts.appendChild(btn);
  });

  $('#quizPrevBtn').disabled = i === 0;
  if (i === total - 1) {
    $('#quizNextBtn').style.display = 'none';
    $('#quizSubmitBtn').style.display = 'inline-flex';
  } else {
    $('#quizNextBtn').style.display = 'inline-flex';
    $('#quizSubmitBtn').style.display = 'none';
  }
}

$('#quizNextBtn').addEventListener('click', () => {
  if (quizState.answers[quizState.current] === -1) { showToast('Please select an answer', 'error'); return; }
  quizState.current++;
  renderQuestion();
});

$('#quizPrevBtn').addEventListener('click', () => {
  if (quizState.current > 0) { quizState.current--; renderQuestion(); }
});

$('#quizSubmitBtn').addEventListener('click', () => {
  if (quizState.answers[quizState.current] === -1) { showToast('Please select an answer', 'error'); return; }
  let score = 0;
  quizQuestions.forEach((q, i) => { if (quizState.answers[i] === q.answer) score++; });
  showResults(score);
});

function showResults(score) {
  const passed = score >= 6;
  $('#quizQuestions').style.display = 'none';
  $('#quizResults').style.display = 'block';

  $('#resultsIcon').textContent = passed ? '🏆' : '📚';
  $('#resultsTitle').textContent = passed ? 'Congratulations!' : 'Keep Learning!';
  $('#scoreText').textContent = `${score}/10`;
  $('#resultsMessage').textContent = passed
    ? `Well done, ${quizState.name}! You passed with a score of ${score}/10. Download your certificate below!`
    : `You scored ${score}/10. You need at least 6 to pass. Study the temples above and try again!`;

  const circle = $('#scoreFillCircle');
  circle.className = 'score-fill ' + (passed ? 'pass' : 'fail');
  const offset = 283 - (283 * score / 10);
  setTimeout(() => { circle.style.strokeDashoffset = offset; }, 100);

  const actions = $('#resultsActions');
  actions.innerHTML = '';
  if (passed) {
    const certBtn = document.createElement('button');
    certBtn.className = 'btn btn-primary';
    certBtn.innerHTML = '<i class="fas fa-certificate"></i> View Certificate';
    certBtn.addEventListener('click', () => showCertificate(score));
    actions.appendChild(certBtn);
  }
  const retryBtn = document.createElement('button');
  retryBtn.className = 'btn btn-outline';
  retryBtn.innerHTML = '<i class="fas fa-redo"></i> Retake Quiz';
  retryBtn.addEventListener('click', resetQuiz);
  actions.appendChild(retryBtn);
}

function showCertificate(score) {
  $('#quizResults').style.display = 'none';
  $('#certificatePreview').style.display = 'block';

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })
    + ' ' + now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

  $('#certName').textContent = quizState.name;
  $('#certScore').textContent = `${score}/10 (${score * 10}%)`;
  $('#certDate').textContent = dateStr;
  $('#certTopic').textContent = 'Indian Temple Heritage';
  $('#certTemple').textContent = 'Sacred Temples of India';
  $('#certQuote').textContent = quotes[Math.floor(Math.random() * quotes.length)];

  // Scroll to certificate
  setTimeout(() => {
    $('#certificatePreview').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 200);
}

$('#downloadCertBtn').addEventListener('click', () => {
  generatePDF();
});

$('#retakeQuizBtn').addEventListener('click', resetQuiz);

function resetQuiz() {
  quizState = { name: '', current: 0, answers: [] };
  $('#quizEntry').style.display = 'flex';
  $('#quizQuestions').style.display = 'none';
  $('#quizResults').style.display = 'none';
  $('#certificatePreview').style.display = 'none';
  $('#quizUserName').value = '';
  $('#scoreFillCircle').style.strokeDashoffset = 283;
}

// ===== PDF GENERATION =====
function generatePDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

  const w = doc.internal.pageSize.getWidth();
  const h = doc.internal.pageSize.getHeight();

  // Background
  doc.setFillColor(255, 253, 247);
  doc.rect(0, 0, w, h, 'F');

  // Border
  doc.setDrawColor(212, 172, 13);
  doc.setLineWidth(3);
  doc.rect(8, 8, w - 16, h - 16);
  doc.setLineWidth(1);
  doc.rect(12, 12, w - 24, h - 24);

  // Corner decorations
  const corners = [[14, 14], [w - 14, 14], [14, h - 14], [w - 14, h - 14]];
  doc.setFillColor(212, 172, 13);
  corners.forEach(([cx, cy]) => doc.circle(cx, cy, 2.5, 'F'));

  // Header symbol
  doc.setFontSize(18);
  doc.setTextColor(184, 134, 11);
  doc.text('\u00D5', w / 2, 30, { align: 'center' }); // Om-like symbol

  // Title
  doc.setFontSize(28);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(184, 134, 11);
  doc.text('CERTIFICATE OF ACHIEVEMENT', w / 2, 42, { align: 'center' });

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(139, 115, 85);
  doc.text('Devabhumi Temple Knowledge Quiz', w / 2, 50, { align: 'center' });

  // Decorative line
  doc.setDrawColor(212, 172, 13);
  doc.setLineWidth(0.8);
  doc.line(w / 2 - 40, 55, w / 2 + 40, 55);

  // "Presented to"
  doc.setFontSize(13);
  doc.setTextColor(100, 100, 100);
  doc.text('This certificate is proudly presented to', w / 2, 68, { align: 'center' });

  // Name
  doc.setFontSize(32);
  doc.setFont('times', 'bolditalic');
  doc.setTextColor(26, 26, 46);
  doc.text($('#certName').textContent, w / 2, 82, { align: 'center' });

  // Underline name
  const nameWidth = doc.getTextWidth($('#certName').textContent);
  doc.setDrawColor(212, 172, 13);
  doc.setLineWidth(0.5);
  doc.line(w / 2 - nameWidth / 2, 85, w / 2 + nameWidth / 2, 85);

  // Description
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(85, 85, 85);
  doc.text('For successfully completing the Temple Knowledge Quiz', w / 2, 96, { align: 'center' });
  doc.text('on the topic of Indian Temple Heritage', w / 2, 103, { align: 'center' });

  // Details boxes
  const detailY = 115;
  const details = [
    { label: 'SCORE', value: $('#certScore').textContent },
    { label: 'DATE & TIME', value: $('#certDate').textContent },
    { label: 'TEMPLE FOCUS', value: 'Sacred Temples of India' }
  ];

  const boxW = 70;
  const startX = w / 2 - (details.length * boxW + (details.length - 1) * 10) / 2;

  details.forEach((d, i) => {
    const x = startX + i * (boxW + 10);
    doc.setFillColor(248, 245, 235);
    doc.roundedRect(x, detailY, boxW, 22, 3, 3, 'F');
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(d.label, x + boxW / 2, detailY + 8, { align: 'center' });
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(51, 51, 51);
    doc.text(d.value, x + boxW / 2, detailY + 17, { align: 'center' });
    doc.setFont('helvetica', 'normal');
  });

  // Quote
  const quote = $('#certQuote').textContent;
  doc.setFontSize(10);
  doc.setFont('times', 'italic');
  doc.setTextColor(139, 115, 85);
  doc.setDrawColor(232, 224, 208);
  doc.setLineWidth(0.3);
  doc.line(w / 2 - 80, detailY + 30, w / 2 + 80, detailY + 30);
  const splitQuote = doc.splitTextToSize(quote, 160);
  doc.text(splitQuote, w / 2, detailY + 37, { align: 'center' });
  doc.line(w / 2 - 80, detailY + 37 + splitQuote.length * 5 + 2, w / 2 + 80, detailY + 37 + splitQuote.length * 5 + 2);

  // Signatures
  const sigY = h - 35;
  doc.setDrawColor(150, 150, 150);
  doc.setLineWidth(0.4);

  // Left signature
  doc.line(40, sigY, 110, sigY);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(51, 51, 51);
  doc.text('Devabhumi', 75, sigY + 6, { align: 'center' });
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(136, 136, 136);
  doc.text('Temple Heritage Platform', 75, sigY + 11, { align: 'center' });

  // Seal
  doc.setDrawColor(212, 172, 13);
  doc.setLineWidth(1.5);
  doc.circle(w / 2, sigY - 4, 12);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(39, 174, 96);
  doc.text('\u2713', w / 2, sigY - 2, { align: 'center' });
  doc.setFontSize(7);
  doc.setTextColor(212, 172, 13);
  doc.text('VERIFIED', w / 2, sigY + 4, { align: 'center' });

  // Right signature
  doc.line(w - 110, sigY, w - 40, sigY);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(51, 51, 51);
  doc.text('Assessment Board', w - 75, sigY + 6, { align: 'center' });
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(136, 136, 136);
  doc.text('Quiz Certification', w - 75, sigY + 11, { align: 'center' });

  // Save and redirect
  doc.save(`Devabhumi_Certificate_${quizState.name.replace(/\s/g, '_')}.pdf`);
  showToast('Certificate downloaded! Redirecting to home...', 'success');
  setTimeout(() => {
    resetQuiz();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 2000);
}

// ===== TOAST =====
function showToast(msg, type = '') {
  const container = $('#toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast ' + type;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

// ===== INTERSECTION OBSERVER FOR ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
  $$('.section-header, .temple-card, .about-grid, .quiz-entry-card, .contact-grid').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
});
