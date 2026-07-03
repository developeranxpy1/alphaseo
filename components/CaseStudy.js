import { caseStudiesData } from '../library/siteData.js';

export class CaseStudy {
  static render(data) {
    const chipsHtml = data.chips.map(chip => `<span class="chip">${chip}</span>`).join('');

    let leftHtml = '';
    data.leftSections.forEach(section => {
      if (section.type === 'list') {
        leftHtml += `
          <p class="block-h">${section.header}</p>
          <ul class="${section.className}">
            ${section.items.map(item => `<li>${item}</li>`).join('')}
          </ul>
        `;
      } else if (section.type === 'paragraph') {
        leftHtml += `
          <p class="block-h">${section.header}</p>
          <p class="lead-p">${section.text}</p>
        `;
      }
    });

    if (data.id === 'case-2') {
      leftHtml += `
        <p class="block-h" style="margin-top:34px">${data.platformsHeader}</p>
        <div class="pills">
          ${data.platforms.map(p => `<span class="pill"><b>&middot;</b> ${p}</span>`).join('')}
        </div>
      `;
    }

    const metricsHtml = data.metrics.map(m => `
      <div class="metric">
        <div class="row">
          <span class="lbl">${m.label}</span>
          <span class="val lime">${m.val}</span>
        </div>
        <div class="bar">
          <div class="fill ${m.class || ''}" data-fill="${m.fill}"></div>
        </div>
      </div>
    `).join('');

    let strategyHtml = '';
    if (data.strategy) {
      const header = data.strategyHeader || 'Our strategy';
      strategyHtml += `
        <p class="block-h" style="margin-top:54px">${header}</p>
        <div class="sgrid">
          ${data.strategy.map((s, idx) => {
            const stepNum = String(idx + 1).padStart(2, '0');
            return `
              <div class="scard">
                <div class="n">${stepNum}</div>
                <p>${s}</p>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    if (data.approachGrid) {
      strategyHtml += `
        <p class="block-h" style="margin-top:54px">${data.approachHeader}</p>
        <div class="agrid">
          ${data.approachGrid.map(a => `
            <div class="acard">
              <h4>${a.header}</h4>
              <p>${a.desc}</p>
            </div>
          `).join('')}
        </div>
      `;
    }

    let achievementsHtml = '';
    if (data.achievements) {
      achievementsHtml += `
        <p class="block-h" style="margin-top:54px">Achievements</p>
        <div class="split" style="grid-template-columns:1fr;gap:0">
          <ul class="ulist">
            ${data.achievements.map(a => `<li>${a}</li>`).join('')}
          </ul>
        </div>
      `;
    }

    const resultsHtml = data.results.map(r => `
      <div class="rcard">
        <div class="big ${r.class || ''}">${r.big}</div>
        <p>${r.desc}</p>
      </div>
    `).join('');

    let quoteHtml = '';
    if (data.quote) {
      quoteHtml += `
        <div class="quote">
          <p>${data.quote.text}</p>
          <div class="by"><b>${data.quote.author}</b> &middot; ${data.quote.company}</div>
        </div>
      `;
    }

    return `
      <!-- Case Divider -->
      <section id="${data.id}" class="divider reveal">
        <div class="inner">
          <div class="wrap">
            <div class="case-no display">${data.number}</div>
            <h2 class="display">${data.discipline}</h2>
            <div class="who">Client&nbsp;&middot;&nbsp;<b>${data.client}</b></div>
            <div class="disc">
              ${chipsHtml}
            </div>
          </div>
        </div>
      </section>

      <!-- Case Body -->
      <section class="case-body reveal">
        <div class="wrap">
          <div class="split">
            <div>
              ${leftHtml}
            </div>
            <div class="metrics">
              <div class="mh">${data.metricsTitle}</div>
              ${metricsHtml}
            </div>
          </div>

          ${strategyHtml}
          ${achievementsHtml}

          <div class="results">
            ${resultsHtml}
          </div>

          ${quoteHtml}
        </div>
      </section>
    `;
  }
}

export class CaseStudies extends HTMLElement {
  connectedCallback() {
    this.innerHTML = caseStudiesData.map(data => CaseStudy.render(data)).join('');
  }
}

customElements.define('acceio-case-studies', CaseStudies);
