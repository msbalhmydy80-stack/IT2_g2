<meta name='viewport' content='width=device-width, initial-scale=1'/>/* main.js
 - يتحكم بالسلايدر (WowSlider) البسيط
 - يقوم بالتحقق من نماذج auth و contact (محاكاة frontend)
*/

document.addEventListener('DOMContentLoaded', function(){

  /* ======= WowSlider بسيط ======= */
  (function sliderInit(){
    const slides = Array.from(document.querySelectorAll('.slider img.slide'));
    const dots = Array.from(document.querySelectorAll('.wowslider-nav .dot'));
    const titles = [
      {t:'بيئة تعليمية حديثة', d:'مساحات تعلم ومصادر مفتوحة للطلاب.'},
      {t:'المكتبة الرقمية', d:'كتب وملاحظات ومراجع للمنهج الدراسي.'},
      {t:'المشاريع الطلابية', d:'نماذج عملية لمشاريع سابقة.'},
      {t:'الفيديوهات التعليمية', d:'شروحات مبسطة ومباشرة.'},
      {t:'التعلم التفاعلي', d:'تواصل وتعلم مع أقرانك.'}
    ];
    if(!slides.length || !dots.length) return;
    let idx = 0;
    const titleEl = document.getElementById('sliderTitle');
    const descEl = document.getElementById('sliderDesc');

    function show(i){
      slides.forEach((s,si)=> {
        s.classList.remove('active');
        s.classList.add('d-none');
        dots[si].classList.remove('active');
      });
      slides[i].classList.add('active');
      slides[i].classList.remove('d-none');
      dots[i].classList.add('active');
      if(titleEl) titleEl.textContent = titles[i].t;
      if(descEl) descEl.textContent = titles[i].d;
      idx = i;
    }

    // dots click
    dots.forEach(d => d.addEventListener('click', ()=> show(parseInt(d.dataset.i))));

    // auto rotate
    let timer = setInterval(()=> {
      let next = (idx + 1) % slides.length;
      show(next);
    }, 4000);

    // pause on hover
    const sliderEl = document.querySelector('.slider');
    sliderEl.addEventListener('mouseenter', ()=> clearInterval(timer));
    sliderEl.addEventListener('mouseleave', ()=> timer = setInterval(()=> { let next = (idx + 1) % slides.length; show(next); }, 4000));
  })();

  /* ======= Validation للنماذج (محاكاة) ======= */
  // auth form
  const authForm = document.getElementById('authForm');
  if(authForm){
    authForm.addEventListener('submit', function(e){
      e.preventDefault();
      const username = document.getElementById('username')?.value || document.getElementById('usernameAuth')?.value || '';
      const email = document.getElementById('emailAuth')?.value || document.getElementById('email')?.value || '';
      const pass = document.getElementById('passwordAuth')?.value || document.getElementById('password')?.value || '';
      if(!username || !email || !pass){
        alert('الرجاء ملء جميع الحقول المطلوبة.');
        return;
      }
      if(!email.includes('@')){ alert('البريد الإلكتروني غير صالح.'); return; }
      if(pass.length < 6){ alert('كلمة المرور قصيرة؛ يجب أن تكون 6 أحرف على الأقل.'); return; }
      alert('تم التحقق من البيانات -- (محاكاة) مرحبًا بك ' + username);
      authForm.reset();
    });
  }

  // contact form
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('name')?.value || '';
      const email = document.getElementById('emailContact')?.value || '';
      const msg = document.getElementById('message')?.value || '';
      if(!name || !email || !msg){
        alert('الرجاء ملء جميع الحقول في نموذج التواصل.');
        return;
      }
      alert('تم إرسال رسالتك -- (محاكاة). سنتواصل معك قريبًا.');
      contactForm.reset();
    });
  }

});<script>/* main.js
 - يتحكم بالسلايدر (WowSlider) البسيط
 - يقوم بالتحقق من نماذج auth و contact (محاكاة frontend)
*/

document.addEventListener('DOMContentLoaded', function(){

  /* ======= WowSlider بسيط ======= */
  (function sliderInit(){
    const slides = Array.from(document.querySelectorAll('.slider img.slide'));
    const dots = Array.from(document.querySelectorAll('.wowslider-nav .dot'));
    const titles = [
      {t:'بيئة تعليمية حديثة', d:'مساحات تعلم ومصادر مفتوحة للطلاب.'},
      {t:'المكتبة الرقمية', d:'كتب وملاحظات ومراجع للمنهج الدراسي.'},
      {t:'المشاريع الطلابية', d:'نماذج عملية لمشاريع سابقة.'},
      {t:'الفيديوهات التعليمية', d:'شروحات مبسطة ومباشرة.'},
      {t:'التعلم التفاعلي', d:'تواصل وتعلم مع أقرانك.'}
    ];
    if(!slides.length || !dots.length) return;
    let idx = 0;
    const titleEl = document.getElementById('sliderTitle');
    const descEl = document.getElementById('sliderDesc');

    function show(i){
      slides.forEach((s,si)=> {
        s.classList.remove('active');
        s.classList.add('d-none');
        dots[si].classList.remove('active');
      });
      slides[i].classList.add('active');
      slides[i].classList.remove('d-none');
      dots[i].classList.add('active');
      if(titleEl) titleEl.textContent = titles[i].t;
      if(descEl) descEl.textContent = titles[i].d;
      idx = i;
    }

    // dots click
    dots.forEach(d => d.addEventListener('click', ()=> show(parseInt(d.dataset.i))));

    // auto rotate
    let timer = setInterval(()=> {
      let next = (idx + 1) % slides.length;
      show(next);
    }, 4000);

    // pause on hover
    const sliderEl = document.querySelector('.slider');
    sliderEl.addEventListener('mouseenter', ()=> clearInterval(timer));
    sliderEl.addEventListener('mouseleave', ()=> timer = setInterval(()=> { let next = (idx + 1) % slides.length; show(next); }, 4000));
  })();

  /* ======= Validation للنماذج (محاكاة) ======= */
  // auth form
  const authForm = document.getElementById('authForm');
  if(authForm){
    authForm.addEventListener('submit', function(e){
      e.preventDefault();
      const username = document.getElementById('username')?.value || document.getElementById('usernameAuth')?.value || '';
      const email = document.getElementById('emailAuth')?.value || document.getElementById('email')?.value || '';
      const pass = document.getElementById('passwordAuth')?.value || document.getElementById('password')?.value || '';
      if(!username || !email || !pass){
        alert('الرجاء ملء جميع الحقول المطلوبة.');
        return;
      }
      if(!email.includes('@')){ alert('البريد الإلكتروني غير صالح.'); return; }
      if(pass.length < 6){ alert('كلمة المرور قصيرة؛ يجب أن تكون 6 أحرف على الأقل.'); return; }
      alert('تم التحقق من البيانات -- (محاكاة) مرحبًا بك ' + username);
      authForm.reset();
    });
  }

  // contact form
  const contactForm = document.getElementById('contactForm');
  if(contactForm){
    contactForm.addEventListener('submit', function(e){
      e.preventDefault();
      const name = document.getElementById('name')?.value || '';
      const email = document.getElementById('emailContact')?.value || '';
      const msg = document.getElementById('message')?.value || '';
      if(!name || !email || !msg){
        alert('الرجاء ملء جميع الحقول في نموذج التواصل.');
        return;
      }
      alert('تم إرسال رسالتك -- (محاكاة). سنتواصل معك قريبًا.');
      contactForm.reset();
    });
  }

});</script>