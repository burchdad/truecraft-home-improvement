import {business} from './content.mjs';
import {coverageText} from './service-areas.mjs';

export function concierge(escape){
  return `<div class="tc-concierge" data-concierge data-coverage="${escape(coverageText)}" data-phone="${escape(business.phone)}" data-tel="${escape(business.tel)}">
    <a class="tc-concierge-launch" data-concierge-launch href="/request-estimate/" aria-expanded="false" aria-controls="tc-concierge-panel">
      <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 8.7 8.7 0 0 1-3.5-.8L4 20.5l1.3-4.2a8.5 8.5 0 1 1 15.2-4.8Z"/><path d="M8 11.5h8M8 14.5h5"/></svg>
      <span>Project Concierge</span>
    </a>
    <section class="tc-concierge-panel" id="tc-concierge-panel" aria-labelledby="tc-concierge-title" hidden>
      <header class="tc-concierge-head"><div><span class="tc-concierge-kicker">TRUECRAFT</span><h2 id="tc-concierge-title">Project Concierge</h2><p>Guided project assistant</p></div><button type="button" data-concierge-close aria-label="Close project concierge">×</button></header>
      <div class="tc-concierge-body" data-concierge-body><div class="tc-concierge-messages" data-concierge-messages role="log" aria-live="polite" aria-relevant="additions"></div><div class="tc-concierge-options" data-concierge-options></div></div>
      <div class="tc-concierge-question"><label for="tc-concierge-question">Ask a general question</label><div><input id="tc-concierge-question" data-concierge-input maxlength="180" placeholder="e.g. Do you serve Mineola?" autocomplete="off"><button type="button" data-concierge-send aria-label="Ask question">↗</button></div><small>Selections can carry into the consultation form. Keep contact details out of chat.</small></div>
      <footer class="tc-concierge-footer"><button type="button" data-concierge-reset>Start over</button><a href="${business.tel}">Call Bo · ${business.phone}</a></footer>
    </section>
  </div>`;
}
