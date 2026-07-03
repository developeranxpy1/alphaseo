import { toolsData } from '../library/siteData.js';

export class Tools extends HTMLElement {
  connectedCallback() {
    const pillsHtml = toolsData.map(t => `
      <span class="pill"><b>${t.category}</b> &nbsp;${t.desc}</span>
    `).join('');

    this.innerHTML = `
      <section style="background:var(--ink)" class="reveal">
        <div class="wrap">
          <p class="eyebrow">Our toolkit</p>
          <h2 class="display" style="font-size:clamp(28px,4.4vw,42px);font-weight:900;margin-bottom:4px">High-impact marketing technology</h2>
          <p style="color:var(--mut);max-width:620px;line-height:1.7;margin-bottom:20px">We leverage cutting-edge technologies to build high-performance websites, run campaigns, and deliver transparent reporting.</p>
          <div class="pills">
            ${pillsHtml}
          </div>
        </div>
      </section>
    `;
  }
}

customElements.define('acceio-tools', Tools);
