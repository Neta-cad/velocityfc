// Scroll to waitlist
function scrollToWaitlist() {
  document.getElementById('waitlist').scrollIntoView({ behavior: 'smooth' });
}

// Scroll to any section
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Waitlist form
function joinWaitlist() {
  const name = document.getElementById('nameInput').value.trim();
  const email = document.getElementById('emailInput').value.trim();
  const msg = document.getElementById('formMsg');
  const counter = document.getElementById('counter');

  if (!name || !email) {
    msg.style.color = '#ff5555';
    msg.textContent = '⚠️ Please enter your name and email.';
    return;
  }

  if (!email.includes('@') || !email.includes('.')) {
    msg.style.color = '#ff5555';
    msg.textContent = '⚠️ Please enter a valid email address.';
    return;
  }

  msg.style.color = '#00e676';
  msg.textContent = `⚡ Welcome to VELOCITY FC, ${name}! We'll reach you at ${email}`;

  let current = parseInt(counter.textContent.replace(',', ''));
  current += 1;
  counter.textContent = current.toLocaleString();

  document.getElementById('nameInput').value = '';
  document.getElementById('emailInput').value = '';
}

// Animate cards on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card, .earn-card, .mode-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.borderBottom = '1px solid #2a2500';
  } else {
    navbar.style.borderBottom = '1px solid #1a1a1a';
  }
});