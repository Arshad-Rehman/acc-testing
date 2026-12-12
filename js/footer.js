var AC_FOOTER_HTML = `<div class="n2" style="display:contents">
<footer class="foot" style="background:#12292B;padding:72px 0 0;overflow:hidden">
  <div class="w">
    <div class="g2" style="display:grid;grid-template-columns:minmax(0,1.3fr) repeat(3,minmax(0,1fr));gap:40px">
      <div style="display:flex;flex-direction:column;gap:18px">
        <a href="/" aria-label="Acappella Consultants home" style="align-self:flex-start;display:inline-flex;align-items:center;background:#FFFFFF;border-radius:999px;padding:8px 16px">
          <img src="/assets/images/acappella-logo.png" alt="Acappella Consultants" style="height:34px;width:auto;display:block">
        </a>
        <p class="tx" style="max-width:300px;color:#9FB0AE">Clear direction, practical programmes and progress that lasts &mdash; learning, leadership, OD and HR consultants based in New Delhi, working across India.</p>
        <div style="display:flex;gap:10px;margin-top:4px">
          <a href="https://www.linkedin.com/company/we-acappellaz/" target="_blank" rel="nofollow" aria-label="LinkedIn" style="width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;color:#EEF1EA"><i class="fab fa-linkedin-in"></i></a>
          <a href="https://www.instagram.com/acappellaconsultants/" target="_blank" rel="nofollow" aria-label="Instagram" style="width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;color:#EEF1EA"><i class="fab fa-instagram"></i></a>
          <a href="https://www.youtube.com/@acappellaconsultants" target="_blank" rel="nofollow" aria-label="YouTube" style="width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;color:#EEF1EA"><i class="fab fa-youtube"></i></a>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:14px;font-size:15px">
        <span style="font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#F2C48D">We&rsquo;d love to hear from you</span>
        <a href="mailto:solutions@we-acappellaz.com" style="color:#EEF1EA;font-size:17px;font-weight:600">solutions@we-acappellaz.com</a>
        <a href="tel:+919599926090" style="color:#9FB0AE">+91 95999 26090</a>
        <a href="tel:+919589901838" style="color:#9FB0AE">+91 95899 01838</a>
        <span style="color:#9FB0AE">Offices: New Delhi, Hyderabad, Mumbai and Bangalore</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;font-size:15px">
        <span style="font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#F2C48D;margin-bottom:4px">Explore</span>
        <a href="/" style="color:#9FB0AE">Home</a>
        <a href="/our-work.html" style="color:#9FB0AE">Our Work</a>
        <a href="/resources.html" style="color:#9FB0AE">Resources</a>
        <a href="/about-us.html" style="color:#9FB0AE">About</a>
        <a href="/contact-us.html" style="color:#9FB0AE">Contact</a>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;font-size:15px">
        <span style="font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#F2C48D;margin-bottom:4px">Services</span>
        <a href="/leading-corporate-training-company.html" style="color:#9FB0AE">Corporate Training</a>
        <a href="/best-leadership-development-consulting-firm.html" style="color:#9FB0AE">Leadership Development</a>
        <a href="/best-team-building-company.html" style="color:#9FB0AE">Team Building &amp; Offsites</a>
        <a href="/be-your-own-hero.html" style="color:#9FB0AE">Be Your Own Hero</a>
        <a href="/happiness-at-work.html" style="color:#9FB0AE">Happiness at Work</a>
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px;margin-top:56px;padding:24px 0;border-top:1px solid rgba(255,255,255,.08);font-size:13.5px;color:#7E8B8A">
      <span>&copy; 2026 Acappella Consultants. All rights reserved.</span>
      <span style="display:flex;flex-wrap:wrap;gap:22px">
        <a href="/privacy-policy.html" rel="nofollow" style="color:#7E8B8A">Privacy Policy</a>
        <a href="/terms-conditions.html" rel="nofollow" style="color:#7E8B8A">Terms &amp; Conditions</a>
        <a href="/disclaimer.html" rel="nofollow" style="color:#7E8B8A">Disclaimer</a>
      </span>
    </div>
  </div>
  <div style="position:relative;margin-top:40px;padding:8px 0 0;text-align:center">
    <div style="position:absolute;inset:0;background:radial-gradient(60% 140% at 50% 120%,rgba(242,196,141,.16),transparent 70%)"></div>
    <p class="pp" aria-hidden="true" style="position:relative;margin:0;font-size:min(14vw,190px);font-weight:600;letter-spacing:-.04em;line-height:.85;color:rgba(238,241,234,.08);white-space:nowrap">ACAPPELLA</p>
  </div>
</footer>
</div>
`;

(function () {
  var wrapper = document.getElementById("footer-wrapper");
  if (!wrapper) return;
  wrapper.innerHTML = AC_FOOTER_HTML;
})();
