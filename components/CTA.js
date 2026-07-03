export class CTA extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section id="contact" class="reveal">
        <div class="wrap">
          <div class="cta">
            <div>
              <h2 class="display">Ready to grow?</h2>
              <p>Let's discuss how we can help achieve your goals. Claim your free consultation &mdash; no commitment, just clarity.</p>
            </div>
            <a href="mailto:agencyroy0@gmail.com" class="btn-blk">Claim Free Consultation &rarr;</a>
          </div>
        </div>
      </section>
    `;
  }
}

customElements.define('acceio-cta', CTA);
