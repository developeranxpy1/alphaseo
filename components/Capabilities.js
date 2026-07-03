import { capabilitiesData } from '../library/siteData.js';

export class Capabilities extends HTMLElement {
  connectedCallback() {
    const capsHtml = capabilitiesData.map(cap => `
      <div class="cap">
        <span class="tag">${cap.tag}</span>
        <h3>${cap.title}</h3>
        <p>${cap.desc}</p>
        <ul>
          ${cap.bullets.map(bullet => `<li>${bullet}</li>`).join('')}
        </ul>
      </div>
    `).join('');

    this.innerHTML = `
      <section id="capabilities" class="dark reveal" style="background:var(--ink)">
        <div class="wrap">
          <p class="eyebrow">Our capabilities</p>
          <h2 class="display" style="font-size:clamp(32px,5vw,50px);font-weight:900">Services built for growth</h2>
          <div class="caps">
            ${capsHtml}
          </div>
        </div>
      </section>
    `;
  }
}

customElements.define('acceio-capabilities', Capabilities);
