// Smooth scroll behavior for nav links and buttons
document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
        // If mobile nav was open, close it
        const navToggle = document.getElementById('nav-toggle');
        if(navToggle && navToggle.getAttribute('aria-expanded') === 'true'){
          toggleMobileNav(false);
        }
      }
    });
  });
  
  /* =========================
     Mobile nav toggle
     ========================= */
  const navToggle = document.getElementById('nav-toggle');
  navToggle && navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    toggleMobileNav(!expanded);
  });
  function toggleMobileNav(open){
    const nav = document.querySelector('.main-nav');
    if(!nav) return;
    if(open){
      nav.style.display = 'block';
      navToggle.setAttribute('aria-expanded','true');
    } else {
      nav.style.display = '';
      navToggle.setAttribute('aria-expanded','false');
    }
  }
  
  /* =========================
     Intersection Observer for fade-in animations
     ========================= */
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },{threshold:0.15});
  
  document.querySelectorAll('.fade-in, .fade-in-up').forEach(el=>{
    observer.observe(el);
  });
  
  /* =========================
     Contact Form Validation + EmailJS submission
     ========================= */
  emailjs.init("0QHNgK163p0hLEMle"); // Replace with your EmailJS public key
  
  const form = document.getElementById('contactForm');
  
  function isValidEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  
  form && form.addEventListener('submit', function(e){
    e.preventDefault();
    document.querySelectorAll('.error').forEach(n=>n.textContent='');
  
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
  
    let ok = true;
  
    if(!name){ document.getElementById('error-name').textContent = 'Please enter your name.'; ok=false; }
    if(!email){ document.getElementById('error-email').textContent = 'Please enter your email.'; ok=false; }
    else if(!isValidEmail(email)){ document.getElementById('error-email').textContent = 'Please enter a valid email address.'; ok=false; }
    if(!subject){ document.getElementById('error-subject').textContent = 'Please provide a subject.'; ok=false; }
    if(!message){ document.getElementById('error-message').textContent = 'Please enter a message.'; ok=false; }
  
    if(!ok) return;
  
    // Send using EmailJS
    emailjs.send('service_p27xpbg', 'template_im2lyn', {
      from_name: name,
      from_email: email,
      subject: subject,
      message: message
    }).then(() => {
      alert('Message sent successfully!');
      form.reset();
    }, (error) => {
      console.error('EmailJS Error:', error);
      alert('There was an error sending your message. Please try again.');
    });
  });
  
  /* =========================
     Focus-visible accessibility helper
     ========================= */
  (function(){
    let usingMouse = false;
    window.addEventListener('mousedown', ()=> usingMouse = true);
    window.addEventListener('keydown', (e)=>{
      if(e.key === 'Tab') usingMouse = false;
    });
    document.body.addEventListener('focusin', (e)=>{
      if(!usingMouse) e.target.classList.add('focus-visible');
    });
    document.body.addEventListener('focusout', (e)=>{
      e.target.classList.remove('focus-visible');
    });
  })();
  