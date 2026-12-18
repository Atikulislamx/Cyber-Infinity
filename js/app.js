// Shared header/footer + dynamic rendering. Edit nav here once.
(function(){
  const page = location.pathname.split('/').pop() || 'index.html';
  const links = [["index.html","Home"],["about.html","About"],["service.html","Services"],
    ["hackpage.html","Page Recovery"],["allsocialissu.html","All Social Issues"],
    ["fanpage.html","Fan Page Verified"],["metasubscription.html","Meta Subscription"],
    ["marketing.html","Marketing"],["testimonial.html","Testimonials"],
    ["quote.html","Get A Quote"],["contact.html","Contact"]];
  const wa = "https://wa.me/" + SITE_CONFIG.whatsapp;
  document.body.insertAdjacentHTML('afterbegin',
    `<header><div class="nav"><a class="logo" href="index.html"><img src="logo.png" alt="Cyber Infinity logo" onerror="this.remove()"> <span>∞</span> CYBER <b>INFINITY</b></a>
     <button class="menu-btn" aria-label="Menu" onclick="document.querySelector('nav.links').classList.toggle('open')">☰</button>
     <nav class="links">${links.map(l=>`<a href="${l[0]}" class="${l[0]===page?'active':''}">${l[1]}</a>`).join('')}</nav></div></header>`);
  document.body.insertAdjacentHTML('beforeend',
    `<footer><div class="wrap"><div class="foot">
      <div><a class="logo" href="index.html"><img src="logo.png" alt="Cyber Infinity logo" onerror="this.remove()"> <span>∞</span> CYBER <b>INFINITY</b></a>
        <p style="margin-top:14px">Online security solutions, account recovery and social media marketing.</p></div>
      <div><h4>Get in touch</h4>
        <a href="${wa}" target="_blank" rel="noopener">WhatsApp: +880 1300-228105</a>
        <a href="mailto:${SITE_CONFIG.email}">${SITE_CONFIG.email}</a>
        <a href="${SITE_CONFIG.facebook}" target="_blank" rel="noopener">Facebook</a>
        <a href="${SITE_CONFIG.messenger}" target="_blank" rel="noopener">Messenger</a>
        <a href="${SITE_CONFIG.telegram}" target="_blank" rel="noopener">Telegram</a></div>
      <div><h4>Quick Links</h4><a href="about.html">About Us</a><a href="contact.html">Contact Us</a>
        <a href="service.html">Our Services</a><a href="testimonial.html">Testimonials</a><a href="quote.html">Get A Quote</a></div>
      <div><h4>Business Hours</h4>${SITE_CONFIG.hours.map(h=>`<p>${h[0]}<br><b style="color:var(--text)">${h[1]}</b></p>`).join('')}</div>
    </div><p style="margin-top:36px">© ${new Date().getFullYear()} Cyber Infinity, All Rights Reserved. Designed by Cyber Infinity.</p>
    <p style="font-size:.85rem">Cyber Infinity is an independent service provider and is not affiliated with Meta, Facebook, Instagram or Google. Recovery and verification support is provided through official, policy-compliant channels.</p>
    </div></footer>
    <a class="wa-float" href="${wa}" target="_blank" rel="noopener">💬 WhatsApp</a>`);

  // Render service cards where a grid placeholder exists
  document.querySelectorAll('[data-services]').forEach(el=>{
    el.innerHTML = SERVICES.map(s=>`<article class="card reveal"><div class="icon">${s.icon}</div>
      <h3>${s.title}</h3><p>${s.text}</p><a class="more" href="${s.page}">Read More →</a></article>`).join('');
  });

  // WhatsApp forms (replaces old PHP forms — no data stored)
  document.querySelectorAll('form[data-wa-form]').forEach(form=>{
    form.addEventListener('submit', e=>{
      e.preventDefault();
      const d = new FormData(form);
      const lines = [`Hello Cyber Infinity! (${form.dataset.waForm})`];
      for (const [k,v] of d.entries()) if (String(v).trim()) lines.push(`${k}: ${v}`);
      window.open(wa + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
    });
  });

  // Scroll reveal
  const io = new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
})();
