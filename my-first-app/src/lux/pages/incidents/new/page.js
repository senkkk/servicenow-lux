import {html, css} from 'lit';
import {customElement} from 'lit/decorators.js';
import {AIUXElement, decorators} from '@servicenow/aiux/aiux-components-core';
import {i18n} from '@servicenow/aiux-services';
import '../../../widgets/incident-producer/index.js';
import {setDocumentTitle} from '../../../utils/document-title.js';

const {acl} = decorators;

@customElement('x-1738935-my-first-incident-create-page')
@acl([
  {
    decision: 'allow_if',
    securityAttribute: 'user_is_authenticated',
    id: 'incident-create-authenticated'
  }
])
export default class IncidentCreatePage extends AIUXElement {
  static styles = css`
    :host {
      display: block;
    }
  `;

  firstUpdated() {
    setDocumentTitle(i18n.getMessage('Create an incident'));
  }

  render() {
    return html`
      <main class="mx-auto flex w-full max-w-5xl flex-col gap-6 p-3 sm:p-4 lg:p-8">
        <header class="flex flex-col gap-3">
          <a class="aiux-link w-fit" href="/incidents">
            ${i18n.getMessage('Back to incidents')}
          </a>
          <div class="flex flex-col gap-2">
            <h1 class="break-words text-3xl font-bold tracking-tight text-text-primary">
              ${i18n.getMessage('Create an incident')}
            </h1>
            <p class="max-w-3xl break-words text-text-secondary">
              ${i18n.getMessage(
                'Describe the issue. Your account will be set as the caller.'
              )}
            </p>
          </div>
        </header>

        <section
          class="aiux-card min-w-0 border border-base-300 bg-base-100 shadow-sm"
        >
          <x-1738935-incident-producer></x-1738935-incident-producer>
        </section>
      </main>
    `;
  }
}
