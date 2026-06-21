const features = [
  {
    title: "Anonymous report submission",
    text: "Employees can file a report without revealing identity, with a case ID and evidence upload.",
  },
  {
    title: "WhatsApp intake bot",
    text: "A secure WhatsApp flow lets users submit concerns from their phone in minutes.",
  },
  {
    title: "Tamper-proof audit trails",
    text: "Every action is recorded for regulator-ready compliance and accountability.",
  },
  {
    title: "Duplicate pattern detection",
    text: "The system identifies repeated complaints across the same department or accused party.",
  },
  {
    title: "Org-isolated data",
    text: "Each customer has separate access scopes and data boundaries with row-level controls.",
  },
  {
    title: "Workflow: Submitted → Reviewing → Resolved",
    text: "Compliance teams can manage cases from intake through closure with clear status updates.",
  },
];

const workflows = [
  {
    title: "1. Intake",
    text: "Anonymous submission via web or WhatsApp with evidence attachment support.",
  },
  {
    title: "2. Review",
    text: "HR or compliance teams assess, request clarification, and assign ownership.",
  },
  {
    title: "3. Resolve",
    text: "Cases are closed with documented actions, audit logs, and final status updates.",
  },
];

const pricing = [
  {
    tier: "Starter",
    price: "$150/mo",
    detail: "up to 500 employees",
    note: "A strong starting point for growing teams that need a compliant intake process.",
  },
  {
    tier: "Growth",
    price: "$250/mo",
    detail: "up to 1,000 employees",
    note: "Ideal for multi-location teams that need stronger governance and monitoring.",
    featured: true,
  },
  {
    tier: "Scale",
    price: "$400/mo",
    detail: "up to 2,000 employees",
    note: "Built for larger organizations that need a robust reporting and audit workflow.",
  },
  {
    tier: "Custom Employee Plan",
    price: "Custom",
    detail: "for 2,000+ employees or tailored requirements",
    note: "Perfect for companies that need onboarding support, SLAs, or custom workflows.",
  },
];

const highlights = [
  "SEBI-ready evidence retention",
  "Anonymous intake through web and WhatsApp",
  "Configurable workflow for review and resolution",
  "Multi-org isolation for every customer",
  "Audit continuity that supports compliance reviews",
];

const customBenefits = [
  "Custom employee-count pricing",
  "Dedicated onboarding and rollout support",
  "Advanced admin permissions and controls",
  "Optional SLA and escalation coverage",
];

export default function Home() {
  return (
    <main>
      <header className="navbar">
        <div className="container nav-wrap">
          <a className="brand" href="#top">
            <span className="brand-mark">O</span>
            <span>Open Whistle</span>
          </a>
          <nav className="nav-links">
            <a href="#features">Features</a>
            <a href="#dashboard">Dashboard</a>
            <a href="#pricing">Pricing</a>
            <a href="#report">Report</a>
          </nav>
          <a className="btn btn-primary" href="#report">
            Book a Pilot
          </a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">SEBI- and Companies Act-compliant</p>
            <h1>Anonymous whistleblower reporting built for Indian SMBs.</h1>
            <p className="lead">
              Give employees and vendors a secure way to report misconduct while helping HR and compliance teams manage a regulator-ready workflow.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#report">Start a report</a>
              <a className="btn btn-secondary" href="#dashboard">See dashboard</a>
            </div>
            <div className="hero-metrics">
              <div className="metric">
                <strong>48 hrs</strong>
                <span>to launch pilot</span>
              </div>
              <div className="metric">
                <strong>60 days</strong>
                <span>free pilot</span>
              </div>
              <div className="metric">
                <strong>100%</strong>
                <span>audit trail</span>
              </div>
            </div>
          </div>

          <div className="panel hero-card">
            <div className="panel-top">
              <span>Compliance Snapshot</span>
              <span className="badge success">Live</span>
            </div>
            <div className="card-grid">
              <div>
                <small>Open cases</small>
                <h2>14</h2>
              </div>
              <div>
                <small>Resolved</small>
                <h2>32</h2>
              </div>
            </div>
            <div className="chart-bars">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="panel-bottom">
              <div>
                <small>Duplicate alerts</small>
                <strong>3</strong>
              </div>
              <div>
                <small>Audit log</small>
                <strong>Verified</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="logo-strip">
        <div className="container logo-strip-inner">
          <span>Built for</span>
          <div>
            <strong>Listed SMBs</strong>
            <strong>Compliance Teams</strong>
            <strong>HR Leaders</strong>
          </div>
        </div>
      </section>

      <section className="section" id="features">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">V1 capabilities</p>
            <h2>What the platform covers in V1.</h2>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section dashboard-section" id="dashboard">
        <div className="container dashboard-grid">
          <div className="audit-panel">
            <p className="eyebrow">Case management</p>
            <h2>HR and compliance can review every case in one place.</h2>
            <div className="case-list">
              <div className="case-item">
                <div className="small-row">
                  <h4>#OW-1042</h4>
                  <span className="status-pill">Submitted</span>
                </div>
                <p className="list-meta">Finance · Vendor concern · 2 attachments</p>
              </div>
              <div className="case-item">
                <div className="small-row">
                  <h4>#OW-1041</h4>
                  <span className="status-pill">Reviewing</span>
                </div>
                <p className="list-meta">Operations · Duplicate pattern flagged</p>
              </div>
              <div className="case-item">
                <div className="small-row">
                  <h4>#OW-1040</h4>
                  <span className="status-pill">Resolved</span>
                </div>
                <p className="list-meta">HR · Final action recorded</p>
              </div>
            </div>
          </div>

          <div className="audit-card">
            <p className="eyebrow">Audit log</p>
            <h3>Tamper-proof evidence trail</h3>
            <p>
              Every status change, evidence access, and reviewer action is logged so the record is defensible during inspection.
            </p>
            <div className="case-list">
              <div className="case-item">
                <p className="list-meta">09:14 AM</p>
                <h4>Report submitted</h4>
              </div>
              <div className="case-item">
                <p className="list-meta">09:27 AM</p>
                <h4>Case assigned to Compliance</h4>
              </div>
              <div className="case-item">
                <p className="list-meta">10:03 AM</p>
                <h4>Status updated to Reviewing</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Workflow</p>
            <h2>A simple workflow that stays compliant.</h2>
          </div>
          <div className="workflow-grid">
            {workflows.map((step) => (
              <article className="workflow-card" key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Why teams choose us</p>
            <h2>Designed for governance, not guesswork.</h2>
          </div>
          <div className="feature-grid">
            {highlights.map((item) => (
              <article className="feature-card" key={item}>
                <h3>{item}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="report">
        <div className="container report-grid">
          <div className="report-panel">
            <p className="eyebrow">Anonymous reporting</p>
            <h2>Submit a report safely.</h2>
            <form className="report-form">
              <label>
                Category
                <select>
                  <option>Harassment</option>
                  <option>Fraud</option>
                  <option>Policy Breach</option>
                  <option>Safety Concern</option>
                  <option>Other</option>
                </select>
              </label>
              <label>
                Details
                <textarea placeholder="Describe what happened in as much detail as you are comfortable sharing." />
              </label>
              <label>
                Upload evidence
                <input type="file" multiple />
              </label>
              <div className="file-preview">
                <div>Screenshot</div>
                <div>PDF</div>
                <div>Audio</div>
              </div>
              <button className="btn btn-primary" type="button">Submit anonymously</button>
            </form>
          </div>

          <div className="report-card">
            <p className="eyebrow">WhatsApp bot</p>
            <h3>Mobile-first reporting for employees</h3>
            <p>
              Users can report via WhatsApp, receive a case reference, and continue the conversation without revealing their identity.
            </p>
            <div className="case-list">
              <div className="case-item">
                <h4>1. Start chat</h4>
                <p className="list-meta">Send a message to the reporting bot</p>
              </div>
              <div className="case-item">
                <h4>2. Submit details</h4>
                <p className="list-meta">Share category, description, and attachments</p>
              </div>
              <div className="case-item">
                <h4>3. Get case ID</h4>
                <p className="list-meta">Track progress without exposing identity</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="pricing">
        <div className="container">
          <div className="section-header">
            <p className="eyebrow">Pricing</p>
            <h2>Simple plans for growing companies.</h2>
          </div>
          <div className="pricing-grid">
            {pricing.map((plan) => (
              <article
                className={`pricing-card${plan.featured ? " featured" : ""}`}
                key={plan.tier}
              >
                <h4>{plan.tier}</h4>
                <h3>{plan.price}</h3>
                <p>{plan.detail}</p>
                <p>{plan.note}</p>
                <a className="btn btn-secondary" href="#report">Talk to sales</a>
              </article>
            ))}
          </div>

          <div className="custom-plan-panel">
            <div>
              <p className="eyebrow">Custom employee plan</p>
              <h3>Need a plan for a larger or more specific setup?</h3>
              <p>
                We tailor pricing for companies that need custom employee counts, onboarding support, or dedicated compliance rollout help.
              </p>
            </div>
            <ul>
              {customBenefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className="btn btn-primary" href="#report">Request a custom quote</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-row">
          <p>© 2026 Open Whistle</p>
          <div className="footer-notes">
            <a href="/terms">Terms</a>
            <a href="/privacy">Privacy</a>
            <a href="/cookies">Cookies</a>
            <a href="/disclaimer">Disclaimer</a>
            <a href="/refunds">Refunds</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
