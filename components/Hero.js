export class Hero extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="cover reveal">
        <div class="wrap">
          <span class="kicker">● #1 Digital Marketing Agency in Kolkata</span>
          <h1 class="display">
            Transform Your<br>
            <span class="ln2">Digital</span><br>
            <span class="ln3">Presence</span>
          </h1>
          <p class="lead">We help businesses grow with cutting-edge SEO strategies, innovative marketing campaigns, and data-driven solutions.</p>
          <div class="cover-meta">
            <div><div class="k">Agency</div><div class="v">AlphaSEO</div></div>
            <div><div class="k">Services</div><div class="v">SEO &middot; Social &middot; Ads &middot; Dev</div></div>
            <div><div class="k">Coverage</div><div class="v">India &middot; Worldwide</div></div>
            <div><div class="k">Contact</div><div class="v"><a href="mailto:agencyroy0@gmail.com">agencyroy0@gmail.com</a></div></div>
          </div>
        </div>
      </section>
    `;
  }
}

customElements.define('acceio-hero', Hero);
