import {html, css, nothing} from 'lit';
import {customElement} from 'lit/decorators.js';
import {
  AIUXWidgetElement,
  decorators
} from '@servicenow/aiux/aiux-components-core';
import {i18n} from '@servicenow/aiux-services';
import '@servicenow/aiux/aiux-components-control';

const {
  name,
  description,
  bestFor,
  chatCompatible,
  category,
  server,
  discoverable,
  acl
} = decorators;

@customElement('x-1738935-incident-producer')
@name('Incident Producer')
@description('Creates an incident from a focused request form.')
@bestFor('Collecting a short incident summary and details, then creating an incident.')
@chatCompatible(false)
@category('custom')
@server('./server-script.js')
@discoverable(true)
@acl([
  {
    decision: 'allow_if',
    securityAttribute: 'user_is_authenticated',
    id: 'incident-producer-authenticated'
  }
])
export default class IncidentProducer extends AIUXWidgetElement {
  static properties = {
    _shortDescription: {type: String, state: true},
    _description: {type: String, state: true},
    _step: {type: Number, state: true},
    _validationError: {type: String, state: true},
    _error: {type: String, state: true},
    _success: {type: String, state: true},
    _submitting: {type: Boolean, state: true}
  };

  static styles = css`
    :host {
      display: block;
    }
  `;

  constructor() {
    super();
    this._shortDescription = '';
    this._description = '';
    this._step = 0;
    this._validationError = '';
    this._error = '';
    this._success = '';
    this._submitting = false;
  }

  _handleShortDescriptionChange = e => {
    this._shortDescription = e.detail.value;
    this._validationError = '';
    this._error = '';
    this._success = '';
  };

  _handleDescriptionChange = e => {
    this._description = e.detail.value;
    this._error = '';
    this._success = '';
  };

  updated(changedProperties) {
    if (!changedProperties.has('_step')) return;
    if (changedProperties.get('_step') === undefined) return;
    this.renderRoot.querySelector('[data-step-heading]')?.focus();
  }

  _handleContinue = e => {
    e.preventDefault();
    if (this._step === 0 && !this._shortDescription.trim()) {
      this._validationError = i18n.getMessage(
        'Enter a short description before continuing.'
      );
      this.renderRoot.querySelector('aiux-control-input')?.focus();
      return;
    }

    this._validationError = '';
    this._step = Math.min(this._step + 1, 2);
  };

  _handleBack = () => {
    this._validationError = '';
    this._step = Math.max(this._step - 1, 0);
  };

  _handleSubmit = async e => {
    e.preventDefault();
    if (this._submitting) return;

    const shortDescription = this._shortDescription.trim();
    if (!shortDescription) {
      this._validationError = i18n.getMessage(
        'Enter a short description before creating the incident.'
      );
      this.renderRoot.querySelector('aiux-control-input')?.focus();
      return;
    }

    this._submitting = true;
    this._error = '';
    this._success = '';

    try {
      const response = await this.server.get({
        action: 'createIncident',
        shortDescription,
        description: this._description.trim()
      });

      if (response?.isError || !response?.created) {
        this._error =
          response.errorMessage || i18n.getMessage('Unable to create the incident.');
        return;
      }

      this._success = i18n.getMessage('Incident {0} was created.', [
        response?.number || ''
      ]);
      this._shortDescription = '';
      this._description = '';
      this._step = 0;
    } catch (_error) {
      this._error = i18n.getMessage('Unable to create the incident. Try again.');
    } finally {
      this._submitting = false;
    }
  };

  render() {
    const steps = [
      i18n.getMessage('Describe the issue'),
      i18n.getMessage('Add details'),
      i18n.getMessage('Review and send')
    ];
    const requiredMessage = this._validationError
      ? [{status: 'critical', content: this._validationError}]
      : [];

    return html`
      <div class="aiux-card-body min-w-0 p-3 sm:p-6">
        <form
          aria-label=${i18n.getMessage('Create incident')}
          class="flex min-w-0 flex-col gap-5"
          @submit=${this._handleSubmit}
        >
          ${this._error
            ? html`<div class="aiux-alert aiux-alert-error aiux-alert-soft" role="alert">
                ${this._error}
              </div>`
            : ''}
          ${this._success
            ? html`<div class="aiux-alert aiux-alert-success aiux-alert-soft" role="status">
                ${this._success}
              </div>`
            : ''}

          <ol
            aria-label=${i18n.getMessage('Incident request steps')}
            class="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3"
          >
            ${steps.map(
              (label, index) => html`
                <li
                  aria-current=${this._step === index ? 'step' : nothing}
                  class="flex min-w-0 items-center gap-2 rounded-lg border border-base-300 px-3 py-2 ${
                    this._step === index
                      ? 'bg-base-200 font-semibold text-text-primary'
                      : 'text-text-secondary'
                  }"
                >
                  <span
                    aria-hidden="true"
                    class="flex size-7 shrink-0 items-center justify-center rounded-full border border-base-300 text-sm"
                  >
                    ${index + 1}
                  </span>
                  <span class="break-words">${label}</span>
                </li>
              `
            )}
          </ol>

          ${this._step === 0
            ? html`
                <section aria-labelledby="incident-step-heading">
                  <h2
                    id="incident-step-heading"
                    data-step-heading
                    class="mb-4 text-xl font-semibold text-text-primary"
                    tabindex="-1"
                  >
                    ${steps[0]}
                  </h2>
                  <aiux-control-input
                    name="short_description"
                    label=${i18n.getMessage('Short description')}
                    .value=${this._shortDescription}
                    .messages=${requiredMessage}
                    .invalid=${Boolean(this._validationError)}
                    required
                    maxlength="160"
                    @AIUX_CONTROL_INPUT#VALUE_CHANGED=${this
                      ._handleShortDescriptionChange}
                  ></aiux-control-input>
                </section>
              `
            : ''}

          ${this._step === 1
            ? html`
                <section aria-labelledby="incident-step-heading">
                  <h2
                    id="incident-step-heading"
                    data-step-heading
                    class="mb-4 text-xl font-semibold text-text-primary"
                    tabindex="-1"
                  >
                    ${steps[1]}
                  </h2>
                  <aiux-control-textarea
                    name="description"
                    label=${i18n.getMessage('Description')}
                    .value=${this._description}
                    rows="5"
                    autoresize
                    maxlength="4000"
                    @AIUX_CONTROL_TEXTAREA#VALUE_CHANGED=${this
                      ._handleDescriptionChange}
                  ></aiux-control-textarea>
                </section>
              `
            : ''}

          ${this._step === 2
            ? html`
                <section aria-labelledby="incident-step-heading">
                  <h2
                    id="incident-step-heading"
                    data-step-heading
                    class="mb-4 text-xl font-semibold text-text-primary"
                    tabindex="-1"
                  >
                    ${steps[2]}
                  </h2>
                  <dl class="grid min-w-0 gap-4 rounded-lg border border-base-300 p-4">
                    <div class="min-w-0">
                      <dt class="text-sm font-medium text-text-secondary">
                        ${i18n.getMessage('Short description')}
                      </dt>
                      <dd class="mt-1 break-words text-text-primary">
                        ${this._shortDescription}
                      </dd>
                    </div>
                    <div class="min-w-0">
                      <dt class="text-sm font-medium text-text-secondary">
                        ${i18n.getMessage('Description')}
                      </dt>
                      <dd class="mt-1 break-words whitespace-pre-wrap text-text-primary">
                        ${this._description || i18n.getMessage('No description provided.')}
                      </dd>
                    </div>
                    <div>
                      <dt class="text-sm font-medium text-text-secondary">
                        ${i18n.getMessage('Caller')}
                      </dt>
                      <dd class="mt-1 text-text-primary">
                        ${i18n.getMessage('Current user')}
                      </dd>
                    </div>
                  </dl>
                </section>
              `
            : ''}

          <div class="flex flex-wrap justify-between gap-2 border-t border-base-300 pt-4">
            ${this._step > 0
              ? html`<button
                  class="aiux-btn aiux-btn-outline"
                  type="button"
                  @click=${this._handleBack}
                >
                  ${i18n.getMessage('Back')}
                </button>`
              : html`<span></span>`}
            ${this._step < 2
              ? html`<button
                  class="aiux-btn aiux-btn-primary"
                  type="button"
                  @click=${this._handleContinue}
                >
                  ${i18n.getMessage('Continue')}
                </button>`
              : html`<button
                  class="aiux-btn aiux-btn-primary"
                  type="submit"
                  ?disabled=${this._submitting}
                >
                  ${this._submitting
                    ? i18n.getMessage('Creating incident…')
                    : i18n.getMessage('Create incident')}
                </button>`}
          </div>
        </form>
      </div>
    `;
  }
}
