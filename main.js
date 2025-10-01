/*====== Toggle icon navbar (mobile) ======*/
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
  menuIcon.classList.toggle('fa-xmark'); 
  navbar.classList.toggle('active');   
});

/*====== Scroll sections & active navbar link ======*/
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');

window.addEventListener('scroll', () => {
  let scrollY = window.scrollY;

  // Sticky navbar
  const header = document.querySelector('header');
  header.classList.toggle('sticky', scrollY > 100);

  // Loop setiap section untuk active link
  sections.forEach(section => {
    const offset = section.offsetTop - 150;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollY >= offset && scrollY < offset + height) {
      navLinks.forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(`header nav a[href="#${id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
});

/*====== Smooth scroll for navbar links ======*/
navLinks.forEach(link => {
  const href = link.getAttribute('href');
  if (href.startsWith('#')) { 
    link.addEventListener('click', e => {
      e.preventDefault();
      const targetId = href.substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop - 80,
          behavior: 'smooth'
        });
      }

      // Tutup menu mobile setelah klik link
      if (navbar.classList.contains('active')) {
        navbar.classList.remove('active');
        menuIcon.classList.remove('fa-xmark');
      }
    });
  }
});

const form = document.getElementById("contact-form");
const popup = document.getElementById("popup");
const popupMessage = document.getElementById("popup-message");
const popupClose = document.getElementById("popup-close");

form.addEventListener("submit", function(e){
  e.preventDefault();

  fetch("https://script.google.com/macros/s/AKfycbzF7eG141tPfOyz8Lwqtyo1yC14P176LgA_6LADYiDwn4APzVN6kdR8uYu-U4nQzXlZXA/exec", {
    method: "POST",
    body: new FormData(form)
  })
  .then(response => {
    popupMessage.innerHTML = "✅ Pesan berhasil terkirim!";
    popup.style.display = "flex";
  })
  .catch(error => {
    popupMessage.innerHTML = "❌ Gagal mengirim pesan. Coba lagi.";
    popup.style.display = "flex";
  });

  form.reset();
});

popupClose.addEventListener("click", () => {
  popup.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target == popup) {
    popup.style.display = "none";
  }
});


// ScrollReveal global settings
ScrollReveal({
    distance: '80px',
    duration: 2000,
    delay: 200,
});

// Reveal dari atas
ScrollReveal().reveal('.home-content, .heading', { 
    origin: 'top'
});

// Reveal dari bawah
ScrollReveal().reveal('.home-img, .services-container, .portofolio-box, .contact form', { 
    origin: 'bottom'
});

// Reveal dari kiri
ScrollReveal().reveal('.home-content h1, .about-img', { 
    origin: 'left'
});

// Reveal dari kanan
ScrollReveal().reveal('.home-content p, .about-content', { 
    origin: 'right'
});

window.scrollTo({
  top: targetSection.offsetTop - 80,
  behavior: "smooth"
});

