import { platformCards } from '../library/siteData.js';

export class PlatformPeek extends HTMLElement {
  connectedCallback() {
    const cardsHtml = platformCards.map(card => `
      <div class="pcard">
        <div class="pcard-mini">
          ${card.miniHtml}
        </div>
        <div class="icon-svg">${card.icon}</div>
        <h4>${card.title}</h4>
        <p>${card.desc}</p>
        <span class="plan">${card.plan}</span>
      </div>
    `).join('');

    this.innerHTML = `
      <section style="background:var(--panel)" class="reveal">
        <div class="wrap">
          <p class="eyebrow">What we do</p>
          <h2 class="display" style="font-size:clamp(28px,4.4vw,42px);font-weight:900;margin-bottom:6px">Our expert services</h2>
          <p style="color:var(--mut);max-width:640px;line-height:1.7;margin-bottom:20px">We don't just offer services &mdash; we deliver high-impact marketing technology and strategies tailored to your business. Here's what you unlock.</p>
          <div class="pstack">
            ${cardsHtml}
          </div>
        </div>
      </section>
    `;
  }
}

customElements.define('acceio-platform-peek', PlatformPeek);
