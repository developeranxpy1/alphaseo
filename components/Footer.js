export class Footer extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer>
        <div class="wrap fgrid">
          <div>
            <h3>AlphaSEO</h3>
            <p>Your trusted partner for digital growth since 2020. Empowering businesses across India and beyond with data-driven marketing strategies.</p>
          </div>
          <div>
            <h5>Services</h5>
            <a href="#capabilities">SEO Optimization</a>
            <a href="#capabilities">Social Media Marketing</a>
            <a href="#capabilities">Google Ads &amp; PPC</a>
            <a href="#capabilities">Web Development</a>
            <a href="#capabilities">Content Marketing</a>
          </div>
          <div>
            <h5>Contact</h5>
            <a href="mailto:agencyroy0@gmail.com">agencyroy0@gmail.com</a>
            <a href="tel:+918906581045">+91 89065 81045</a>
            <a href="https://www.instagram.com/alphaseo.in/" target="_blank" rel="noopener">@alphaseo.in</a>
            <a href="https://wa.me/918906581045" target="_blank" rel="noopener">WhatsApp</a>
          </div>
        </div>
        <div class="wrap">
          <div class="copy">&copy; 2026 <b>AlphaSEO</b> &mdash; Digital Marketing Agency &middot; Kolkata, India &middot; <a href="https://alphaseo.in" target="_blank" rel="noopener">alphaseo.in</a></div>
        </div>
      </footer>
    `;
  }
}

customElements.define('acceio-footer', Footer);
