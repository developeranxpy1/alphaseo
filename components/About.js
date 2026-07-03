import { statsData, valuesData } from '../library/siteData.js';

export class About extends HTMLElement {
  connectedCallback() {
    const statsHtml = statsData.map(stat => `
      <div class="stat">
        <h3>${stat.value}</h3>
        <p>${stat.label}</p>
      </div>
    `).join('');

    const valuesHtml = valuesData.map(val => `
      <div class="vcard">
        <div class="icon-svg">${val.icon}</div>
        <h4>${val.title}</h4>
        <p>${val.desc}</p>
      </div>
    `).join('');

    this.innerHTML = `
      <section id="about" class="reveal">
        <div class="wrap">
          <p class="eyebrow">About the agency</p>
          <h2 class="display" style="font-size:clamp(32px,5vw,50px);font-weight:900;margin-bottom:20px">Built for high-growth companies</h2>
          <p style="color:var(--mut);max-width:680px;font-size:16px;line-height:1.8;margin-bottom:42px">AlphaSEO is your trusted partner for digital growth since 2020. We empower businesses across India and beyond with data-driven marketing strategies, cutting-edge SEO, and innovative campaigns &mdash; pairing every brand with a dedicated account manager and a full bench of specialists.</p>

          <div class="stats">
            ${statsHtml}
          </div>

          <div class="vgrid">
            ${valuesHtml}
          </div>
        </div>
      </section>
      
      <section style="padding-top:0" class="reveal">
        <div class="wrap">
          <p class="eyebrow">Our success stories</p>
          <h2 class="display" style="font-size:clamp(28px,4.4vw,42px);font-weight:900;margin-bottom:6px">Featured case studies</h2>
          <div class="toc">
            <a href="#case-1"><span class="num">01</span><span><span class="tt">SEO &amp; Organic Growth</span><span class="ts">Malibu Cycles &middot; 300% revenue growth</span></span></a>
            <a href="#case-2"><span class="num">02</span><span><span class="tt">Digital Transformation</span><span class="ts">The Orchid Villa &middot; direct booking engine</span></span></a>
            <a href="#case-3"><span class="num">03</span><span><span class="tt">Global Ad Scaling</span><span class="ts">UFC Store &middot; international PPC &amp; ROAS</span></span></a>
          </div>
        </div>
      </section>
    `;
  }
}

customElements.define('acceio-about', About);
