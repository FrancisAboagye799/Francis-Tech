// Menu active on scroll
const sections = document.querySelectorAll('.section, .home');
const navLinks = document.querySelectorAll('nav a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if(scrollY >= top) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.remove('active');
    if(a.getAttribute('href') === '#' + current) a.classList.add('active');
  });
});

// WHATSAPP FORM - This sends directly to your number
document.getElementById('whatsappForm').addEventListener('submit', function(e){
  e.preventDefault();
  let name = document.getElementById('name').value;
  let email = document.getElementById('email').value;
  let message = document.getElementById('message').value;
  let phone = "233597201721"; // Your WhatsApp number
  
  let text = `*NEW WEBSITE MESSAGE*%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Message:* ${message}%0A%0ASent from portfolio website`;
  
  // This opens WhatsApp with the message ready to send to YOU
  window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
});

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if(entry.isIntersecting) entry.target.style.opacity = 1; });
},{threshold:0.1});
document.querySelectorAll('.section').forEach(s => {
  s.style.opacity = 0; s.style.transition = '0.8s'; observer.observe(s);
});
// Progress bar
const bar = document.createElement('div');
bar.id = 'progress';
document.body.appendChild(bar);

window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = max > 0 ? (window.scrollY / max) * 100 + '%' : '0';
});

// Fade in sections
const watcher = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      watcher.unobserve(entry.target);
    }
  });
});

document.querySelectorAll('.section').forEach((section) => {
  section.classList.add('reveal');
  watcher.observe(section);
});
// Accessibility menu
const menu = document.createElement('div');
menu.id = 'access';
menu.innerHTML = `
  <button id="accessOpen" aria-label="Accessibility options" aria-expanded="false">♿</button>
  <div id="accessPanel" hidden>
    <button id="bigger">A+ Bigger</button>
    <button id="smaller">A− Smaller</button>
    <button id="read">Read aloud</button>
  </div>`;
document.body.appendChild(menu);

const get = (id) => document.getElementById(id);
let size = 1;

function resize(change) {
  size = Math.min(1.4, Math.max(0.9, size + change));
  document.querySelectorAll('section').forEach((s) => (s.style.zoom = size));
}

get('accessOpen').onclick = () => {
  const panel = get('accessPanel');
  panel.hidden = !panel.hidden;
  get('accessOpen').setAttribute('aria-expanded', !panel.hidden);
};

get('bigger').onclick = () => resize(0.1);
get('smaller').onclick = () => resize(-0.1);


get('read').onclick = () => {
  if (speechSynthesis.speaking) {
    speechSynthesis.cancel();
    return;
  }
  const text = [...document.querySelectorAll('section')]
    .map((s) => s.innerText)
    .join('. ');
  speechSynthesis.speak(new SpeechSynthesisUtterance(text));
};