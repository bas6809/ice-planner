/**
 * Copyright 2025 bas6809
 * @license Apache-2.0, see LICENSE for full text.
 */
import { LitElement, html, css } from "lit";
import { DDDSuper } from "@haxtheweb/d-d-d/d-d-d.js";
import { I18NMixin } from "@haxtheweb/i18n-manager/lib/I18NMixin.js";
import "./number-input.js";
import "./app-button.js";

/**
 * `ice-planner`
 * Ice hockey team cost calculator with customizable parameters
 * 
 * @demo index.html
 * @element ice-planner
 */
export class IcePlanner extends DDDSuper(I18NMixin(LitElement)) {

  static get tag() {
    return "ice-planner";
  }

  constructor() {
    super();
    this.teamName = "Team Hawks";
    this.logo = "";
    
    this.iceCostPerHour = 300;
    this.numberOfSlots = 50;
    this.overheadPercentage = 2;
    this.coachesCost = 3000;
    this.jerseysCost = 88;
    this.numberOfPlayers = 1;
    
    this.totalCost = 0;
    this.costPerPlayer = 0;
    
    this.t = {
      title: "Ice Hockey Team Cost Calculator",
    };

    this.registerLocalization({
      context: this,
      localesPath:
        new URL("./locales/ice-planner.ar.json", import.meta.url).href +
        "/../",
      locales: ["ar", "es", "hi", "zh"],
    });
    
    this.calculateCosts();
  }

  static get properties() {
    return {
      ...super.properties,
      teamName: { type: String },
      logo: { type: String },
      iceCostPerHour: { type: Number },
      numberOfSlots: { type: Number },
      overheadPercentage: { type: Number },
      coachesCost: { type: Number },
      jerseysCost: { type: Number },
      numberOfPlayers: { type: Number },
      totalCost: { type: Number },
      costPerPlayer: { type: Number },
    };
  }

  updated(changedProperties) {
    if (super.updated) {
      super.updated(changedProperties);
    }
    if (
      changedProperties.has("numberOfPlayers") ||
      changedProperties.has("iceCostPerHour") ||
      changedProperties.has("numberOfSlots") ||
      changedProperties.has("overheadPercentage") ||
      changedProperties.has("coachesCost") ||
      changedProperties.has("jerseysCost")
    ) {
      if (this.numberOfPlayers <= 1) {
        this.numberOfPlayers = 1;
      }
      if (this.numberOfSlots <= 1) {
        this.numberOfSlots = 1;
      }
      this.calculateCosts();
    }
  }

  reset() {
    this.iceCostPerHour = 300;
    this.numberOfSlots = 50;
    this.overheadPercentage = 2;
    this.coachesCost = 3000;
    this.jerseysCost = 88;
    this.numberOfPlayers = 1;
    this.calculateCosts();
  }

  addOneToSlots() {
    this.numberOfSlots++;
    this.calculateCosts();
  }

  minusOneFromSlots() {
    if (this.numberOfSlots > 1) {
      this.numberOfSlots--;
      this.calculateCosts();
    }
  }

  addOneToPlayers() {
    this.numberOfPlayers++;
    this.calculateCosts();
  }

  minusOneFromPlayers() {
    if (this.numberOfPlayers > 1) {
      this.numberOfPlayers--;
      this.calculateCosts();
    }
  }

  calculateCosts() {
    const iceTotal = this.iceCostPerHour * this.numberOfSlots;
    const overheadCost = iceTotal * (this.overheadPercentage / 100);
    const jerseyTotal = this.jerseysCost * this.numberOfPlayers;
    
    this.totalCost =
      iceTotal + overheadCost + this.coachesCost + jerseyTotal;
    this.costPerPlayer =
      this.numberOfPlayers > 0
        ? this.totalCost / this.numberOfPlayers
        : 0;
  }

  _handleValueChange(e) {
    const property = e.target.getAttribute("data-property");
    if (property) {
      this[property] = e.detail.value;
      this.calculateCosts();
    }
  }

  _handleTeamNameChange(e) {
    this.teamName = e.target.value;
  }

  _handleLogoChange(e) {
    this.logo = e.target.value;
  }

  static get styles() {
    return [
      super.styles,
      css`
        :host {
          display: block;
          background: linear-gradient(
            180deg,
            var(--ddd-theme-primary-light),
            var(--ddd-theme-default-white)
          );
          font-family: var(--ddd-font-navigation);
          min-height: 100vh;
        }

        .wrapper {
          max-width: 1200px;
          margin: 0 auto;
          padding: var(--ddd-spacing-5);
        }

        .header {
          text-align: center;
          padding: var(--ddd-spacing-5);
          border-radius: var(--ddd-radius-lg);
          background: linear-gradient(
            135deg,
            var(--ddd-theme-primary),
            var(--ddd-theme-accent)
          );
          color: var(--ddd-theme-default-white);
          box-shadow: var(--ddd-boxShadow-md);
        }

        .team-info {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: var(--ddd-spacing-3);
        }

        .logo {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          border: 3px solid var(--ddd-theme-default-white);
        }

        .content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--ddd-spacing-6);
          margin-top: var(--ddd-spacing-6);
        }

        .form-section,
        .results-section {
          padding: var(--ddd-spacing-5);
          border-radius: var(--ddd-radius-lg);
          background-color: var(--ddd-theme-default-white);
          box-shadow: var(--ddd-boxShadow-sm);
        }

        .results-section {
          background: linear-gradient(
            135deg,
            var(--ddd-theme-accent),
            var(--ddd-theme-default-white)
          );
        }

        .section-title {
          font-weight: bold;
          border-bottom: 2px solid var(--ddd-theme-primary);
          padding-bottom: var(--ddd-spacing-2);
          margin-bottom: var(--ddd-spacing-4);
        }

        .cost-item {
          display: flex;
          justify-content: space-between;
          padding: var(--ddd-spacing-3);
          border-radius: var(--ddd-radius-md);
          background-color: var(--ddd-theme-default-limestoneLight);
          margin-bottom: var(--ddd-spacing-2);
        }

        .cost-item.total {
          background-color: var(--ddd-theme-primary);
          color: var(--ddd-theme-default-white);
          font-weight: bold;
        }

        @media (max-width: 768px) {
          .content {
            grid-template-columns: 1fr;
          }
        }
      `
    ];
  }

  render() {
    return html`
      <div class="wrapper">
        <div class="header">
          <h1>${this.t.title}</h1>
          <div class="team-info">
            ${this.logo
              ? html`<img class="logo" src="${this.logo}" alt="${this.teamName} logo" />`
              : ""}
            <h2>${this.teamName}</h2>
          </div>
        </div>

        <div class="content">
          <div class="form-section">
            <h3 class="section-title">Team Configuration</h3>

            <div class="basic-input">
              <label>Team Name</label>
              <input
                type="text"
                .value="${this.teamName}"
                @input="${this._handleTeamNameChange}"
              />
            </div>

            <div class="basic-input">
              <label>Logo URL</label>
              <input
                type="url"
                .value="${this.logo}"
                @input="${this._handleLogoChange}"
              />
            </div>

            <number-input
              label="Ice Cost (per Hour)"
              .value="${this.iceCostPerHour}"
              prefix="$"
              data-property="iceCostPerHour"
              @value-changed="${this._handleValueChange}"
            ></number-input>

            <number-input
              label="Number of Ice Slots"
              .value="${this.numberOfSlots}"
              data-property="numberOfSlots"
              @value-changed="${this._handleValueChange}"
            ></number-input>

            <number-input
              label="Coaches Cost"
              .value="${this.coachesCost}"
              prefix="$"
              data-property="coachesCost"
              @value-changed="${this._handleValueChange}"
            ></number-input>

            <number-input
              label="Jersey Cost (per Player)"
              .value="${this.jerseysCost}"
              prefix="$"
              data-property="jerseysCost"
              @value-changed="${this._handleValueChange}"
            ></number-input>

            <number-input
              label="Number of Players"
              .value="${this.numberOfPlayers}"
              data-property="numberOfPlayers"
              @value-changed="${this._handleValueChange}"
            ></number-input>

            <number-input
              label="Overhead Percentage"
              .value="${this.overheadPercentage}"
              suffix="%"
              data-property="overheadPercentage"
              @value-changed="${this._handleValueChange}"
            ></number-input>

            <app-button @click="${this.reset}">Reset</app-button>
          </div>

          <div class="results-section">
            <h3 class="section-title">Cost Breakdown</h3>

            <div class="cost-item">
              <span>Ice Time</span>
              <span>$${(this.iceCostPerHour * this.numberOfSlots).toLocaleString()}</span>
            </div>

            <div class="cost-item">
              <span>Coaches</span>
              <span>$${this.coachesCost.toLocaleString()}</span>
            </div>

            <div class="cost-item">
              <span>Jerseys</span>
              <span>$${(this.jerseysCost * this.numberOfPlayers).toLocaleString()}</span>
            </div>

            <div class="cost-item">
              <span>Overhead</span>
              <span>$${((this.iceCostPerHour * this.numberOfSlots) * (this.overheadPercentage / 100)).toLocaleString()}</span>
            </div>

            <div class="cost-item total">
              <span>Total</span>
              <span>$${this.totalCost.toLocaleString()}</span>
            </div>

            <div class="cost-item total">
              <span>Cost per Player</span>
              <span>$${Math.round(this.costPerPlayer).toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  static get haxProperties() {
    return new URL(`./lib/${this.tag}.haxProperties.json`, import.meta.url).href;
  }
}

globalThis.customElements.define(IcePlanner.tag, IcePlanner);
