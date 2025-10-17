// ...existing code...
document.addEventListener('DOMContentLoaded',()=>{

  // mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav');
  navToggle?.addEventListener('click',()=>nav.classList.toggle('show'));

  // smooth scroll for anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',e=>{
      const href = a.getAttribute('href');
      if(!href || href === '#') return;
      const target = document.querySelector(href);
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth',block:'start'});
        nav.classList.remove('show');
      }
    });
  });

  // modules toggle for projects
  document.querySelectorAll('.modules-toggle').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const id = btn.getAttribute('data-target');
      const el = document.getElementById(id);
      if(!el) return;
      const open = !el.hidden;
      if(open){
        el.hidden = true;
        btn.setAttribute('aria-expanded','false');
        btn.textContent = 'Модули ▼';
      } else {
        el.hidden = false;
        btn.setAttribute('aria-expanded','true');
        btn.textContent = 'Скрыть ▲';
      }
    });
  });

  // simple contact form handling
  const form = document.getElementById('contact-form');
  const msg = document.getElementById('form-msg');
  form?.addEventListener('submit', e=>{
    e.preventDefault();
    const fd = new FormData(form);
    if(!fd.get('name')||!fd.get('email')||!fd.get('message')){
      msg.textContent = 'Пожалуйста, заполните все поля.';
      msg.style.color = 'crimson';
      return;
    }
    msg.style.color = 'lightgreen';
    msg.textContent = 'Сообщение отправлено (пример).';
    form.reset();
  });

});
// ...existing code...