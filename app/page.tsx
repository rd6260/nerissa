import { Suspense } from "react";
import { connection } from "next/server";
import { supabase } from "@/lib/supabase";
import { WaitlistForm } from "./waitlist-form";
import { LandingInteractions } from "./landing-interactions";

async function getCount() {
  await connection();
  const { data, error } = await supabase.rpc("waitlist_count");
  return error || data == null ? null : Number(data);
}

async function WaitlistCount() {
  const count = await getCount();
  if (count == null) return null;

  return (
    <p
      className="waitlist__count"
      style={{ marginTop: "16px", fontSize: "13px", color: "#a3a3a3" }}
    >
      {count.toLocaleString()} {count === 1 ? "advocate" : "advocates"} already on the waitlist
    </p>
  );
}

export default function Home() {
  return (
    <>
      <LandingInteractions />
      <a href="#main-content" className="skip-link visually-hidden">Skip to main content</a>

        {/* Site Header / Navigation */}
        <header className="site-header">
          <div className="container site-header__inner">
            <a href="#top" className="wordmark" aria-label="Nerissa home">Nerissa</a>

            <nav className="site-nav" aria-label="Primary">
              <a href="#platform" className="site-nav__link">Platform</a>
              <a href="#workforce" className="site-nav__link">Workforce</a>
              <a href="#workflow" className="site-nav__link">Workflow</a>
              <a href="#waitlist" className="site-nav__link">Early Access</a>
            </nav>

            <div className="site-header__actions">
              <a href="#waitlist" className="btn btn--primary btn--sm">Join the Waitlist</a>
              <button
                type="button"
                className="nav-toggle"
                id="navToggle"
                aria-expanded="false"
                aria-controls="mobileMenu"
                aria-label="Toggle navigation menu"
              >
                <span className="material-symbols-outlined" aria-hidden="true">menu</span>
              </button>
            </div>
          </div>

          {/* Mobile Navigation Drawer */}
          <div className="mobile-menu" id="mobileMenu" hidden>
            <nav aria-label="Mobile navigation" className="mobile-menu__nav">
              <a href="#platform" className="mobile-menu__link">Platform</a>
              <a href="#workforce" className="mobile-menu__link">Workforce</a>
              <a href="#workflow" className="mobile-menu__link">Workflow</a>
              <a href="#waitlist" className="mobile-menu__link">Early Access</a>
              <a href="#waitlist" className="btn btn--primary btn--full">Join the Waitlist</a>
            </nav>
          </div>
        </header>

        <main id="main-content" tabIndex={-1}>
          {/* SECTION 1 — HERO */}
          <section id="top" className="hero">
            <div className="container hero__header">
              <h1 className="hero__title">Your practice. Your AI workforce.</h1>
              <p className="hero__subtitle">One desktop workspace for cases, legal research, drafting and document intelligence—coordinated by AI, guided by you.</p>
              <div className="hero__ctas">
                <a href="#waitlist" className="btn btn--primary">Join the Waitlist</a>
                <a href="#workforce" className="btn btn--outline">Explore Platform</a>
              </div>
              <ul className="hero__capabilities" aria-label="What Nerissa brings together">
                <li>Case management</li>
                <li>Legal research</li>
                <li>AI drafting</li>
                <li>Document intelligence</li>
              </ul>
            </div>

            {/* Central Product Showcase: Main Nerissa Dashboard (Stitch Export) */}
            <div id="platform" className="container hero__showcase">
              <div className="app-frame" role="region" aria-label="Nerissa Main Dashboard Interface">
                <div className="app-shell">
                  {/* Stitch Sidebar */}
                  <aside className="app-sidebar" aria-label="Dashboard navigation">
                    <div>
                      <div className="app-sidebar__brand">Nerissa</div>
                      <div className="app-sidebar__nav">
                        <button type="button" className="app-nav-item is-active" data-dashboard-tab="overview">
                          <span className="material-symbols-outlined" aria-hidden="true">dashboard</span>
                          <span>Overview</span>
                        </button>
                        <button type="button" className="app-nav-item" data-dashboard-tab="cases">
                          <span className="material-symbols-outlined" aria-hidden="true">gavel</span>
                          <span>My Cases</span>
                        </button>
                        <button type="button" className="app-nav-item" data-dashboard-tab="documents">
                          <span className="material-symbols-outlined" aria-hidden="true">description</span>
                          <span>Documents</span>
                        </button>
                        <button type="button" className="app-nav-item" data-dashboard-tab="research">
                          <span className="material-symbols-outlined" aria-hidden="true">search</span>
                          <span>Research</span>
                        </button>
                        <button type="button" className="app-nav-item" data-dashboard-tab="drafts">
                          <span className="material-symbols-outlined" aria-hidden="true">edit_note</span>
                          <span>Drafts</span>
                        </button>
                        <button type="button" className="app-nav-item" data-dashboard-tab="tasks">
                          <span className="material-symbols-outlined" aria-hidden="true">check_box</span>
                          <span>Tasks</span>
                        </button>
                      </div>
                    </div>
                    <div className="app-sidebar__footer">
                      <span className="app-nav-item">
                        <span className="material-symbols-outlined" aria-hidden="true">settings</span>
                        <span>Settings</span>
                      </span>
                    </div>
                  </aside>

                  {/* Stitch Main Area */}
                  <div className="app-main">
                    <div className="app-topbar">
                      <div className="app-topbar__mobile-brand">Nerissa</div>
                      <div className="app-topbar__right">
                        <span className="app-icon-btn" aria-hidden="true">
                          <span className="material-symbols-outlined">search</span>
                        </span>
                        <span className="app-icon-btn" aria-hidden="true">
                          <span className="material-symbols-outlined">notifications</span>
                        </span>
                        <span className="app-avatar" aria-hidden="true">
                          <span className="material-symbols-outlined">person</span>
                        </span>
                      </div>
                    </div>

                    <div className="app-content">
                      {/* Greeting Header */}
                      <div className="dash-header">
                        <div>
                          <h2 className="dash-header__title">Good morning, Advocate.</h2>
                          <p className="dash-header__meta">Tuesday, 24 March 2026 · New Delhi Chambers</p>
                        </div>
                        <div className="dash-header__actions">
                          <span className="ui-btn ui-btn--outline">
                            <span className="material-symbols-outlined" aria-hidden="true">add</span>
                            New Filing
                          </span>
                          <span className="ui-profile-chip">
                            <span className="ui-profile-chip__badge">AS</span>
                            <span className="ui-profile-chip__name">Adv. A. Singhania</span>
                            <span className="material-symbols-outlined" aria-hidden="true">expand_more</span>
                          </span>
                        </div>
                      </div>

                      {/* 3 KPI Cards */}
                      <div className="dash-kpis">
                        <div className="kpi-card">
                          <div className="kpi-card__top">
                            <span className="kpi-card__label">Active Cases</span>
                            <span className="material-symbols-outlined" aria-hidden="true">gavel</span>
                          </div>
                          <div className="kpi-card__bottom">
                            <span className="kpi-card__value">24</span>
                            <span className="kpi-card__sub">Across 4 Courts</span>
                          </div>
                        </div>
                        <div className="kpi-card">
                          <div className="kpi-card__top">
                            <span className="kpi-card__label">Upcoming Hearings</span>
                            <span className="material-symbols-outlined" aria-hidden="true">event</span>
                          </div>
                          <div className="kpi-card__bottom">
                            <span className="kpi-card__value">06</span>
                            <span className="kpi-card__sub">Next: Tomorrow, 10:30 AM</span>
                          </div>
                        </div>
                        <div className="kpi-card">
                          <div className="kpi-card__top">
                            <span className="kpi-card__label">Pending Tasks</span>
                            <span className="material-symbols-outlined" aria-hidden="true">check_box</span>
                          </div>
                          <div className="kpi-card__bottom">
                            <span className="kpi-card__value">12</span>
                            <span className="kpi-card__sub">4 High Priority Filings</span>
                          </div>
                        </div>
                      </div>

                      {/* My Cases + Upcoming Hearings */}
                      <div className="dash-grid-primary">
                        <div className="ui-panel">
                          <div className="ui-panel__header">
                            <h3 className="ui-panel__title">My Cases</h3>
                            <span className="ui-panel__action">View all cases →</span>
                          </div>
                          <div className="ui-table-wrap">
                            <table className="ui-table">
                              <thead>
                                <tr>
                                  <th scope="col">Case</th>
                                  <th scope="col">Client</th>
                                  <th scope="col">Next Hearing</th>
                                  <th scope="col">Status</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>
                                    <div className="ui-table__main">Writ Petition (C) 142/2026</div>
                                    <div className="ui-table__sub">Sharma vs. State of Maharashtra</div>
                                  </td>
                                  <td>R.K. Sharma</td>
                                  <td className="ui-table__muted">25 Mar 2026</td>
                                  <td><span className="ui-badge ui-badge--solid">Arguments</span></td>
                                </tr>
                                <tr>
                                  <td>
                                    <div className="ui-table__main">Arb.P. 89/2026</div>
                                    <div className="ui-table__sub">Apex Infrastructure vs. NHAI</div>
                                  </td>
                                  <td>Apex Infrastructure Pvt. Ltd.</td>
                                  <td className="ui-table__muted">27 Mar 2026</td>
                                  <td><span className="ui-badge">Evidence</span></td>
                                </tr>
                                <tr>
                                  <td>
                                    <div className="ui-table__main">SLP (Crl.) 412/2025</div>
                                    <div className="ui-table__sub">Mehta &amp; Associates vs. Union of India</div>
                                  </td>
                                  <td>Mehta &amp; Associates</td>
                                  <td className="ui-table__muted">26 Mar 2026</td>
                                  <td><span className="ui-badge">Orders Reserved</span></td>
                                </tr>
                                <tr>
                                  <td>
                                    <div className="ui-table__main">CS (COMM) 204/2026</div>
                                    <div className="ui-table__sub">Bharat FinTech vs. Zenith Systems</div>
                                  </td>
                                  <td>Bharat FinTech Ltd.</td>
                                  <td className="ui-table__muted">02 Apr 2026</td>
                                  <td><span className="ui-badge">Notice Issued</span></td>
                                </tr>
                                <tr>
                                  <td>
                                    <div className="ui-table__main">O.S. 55/2026</div>
                                    <div className="ui-table__sub">Rao Holdings vs. Metro Estates</div>
                                  </td>
                                  <td>Rao Holdings</td>
                                  <td className="ui-table__muted">04 Apr 2026</td>
                                  <td><span className="ui-badge ui-badge--solid">Arguments</span></td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>

                        <div className="ui-panel">
                          <div className="ui-panel__header">
                            <h3 className="ui-panel__title">Upcoming Hearings</h3>
                            <span className="ui-panel__action">Cause list</span>
                          </div>
                          <div className="ui-list">
                            <div className="hearing-item">
                              <div className="hearing-item__top">
                                <span className="hearing-item__date">25 Mar 2026 · 10:30 AM</span>
                                <span className="ui-badge ui-badge--solid ui-badge--xs">Tomorrow</span>
                              </div>
                              <div className="hearing-item__title">Writ Petition (C) 142/2026</div>
                              <div className="hearing-item__court">
                                <span className="material-symbols-outlined" aria-hidden="true">account_balance</span>
                                <span>High Court of Delhi - Court No. 4</span>
                              </div>
                            </div>
                            <div className="hearing-item">
                              <div className="hearing-item__top">
                                <span className="hearing-item__date">26 Mar 2026 · 11:15 AM</span>
                                <span className="ui-badge ui-badge--xs">Item #14</span>
                              </div>
                              <div className="hearing-item__title">SLP (Crl.) 412/2025</div>
                              <div className="hearing-item__court">
                                <span className="material-symbols-outlined" aria-hidden="true">account_balance</span>
                                <span>Supreme Court of India - Court No. 2</span>
                              </div>
                            </div>
                            <div className="hearing-item">
                              <div className="hearing-item__top">
                                <span className="hearing-item__date">27 Mar 2026 · 02:00 PM</span>
                                <span className="ui-badge ui-badge--xs">Item #08</span>
                              </div>
                              <div className="hearing-item__title">Arb.P. 89/2026</div>
                              <div className="hearing-item__court">
                                <span className="material-symbols-outlined" aria-hidden="true">account_balance</span>
                                <span>NCLT Mumbai Bench - Court III</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Recent Documents + AI Workforce Activity */}
                      <div className="dash-grid-secondary">
                        <div className="ui-panel">
                          <div className="ui-panel__header">
                            <h3 className="ui-panel__title">Recent Documents</h3>
                            <span className="ui-panel__action">All files</span>
                          </div>
                          <div className="ui-list">
                            <div className="doc-row">
                              <div className="doc-row__info">
                                <span className="material-symbols-outlined" aria-hidden="true">description</span>
                                <div className="min-w-0">
                                  <div className="doc-row__name">Counter_Affidavit_WP_142_2026.pdf</div>
                                  <div className="doc-row__meta">Edited 2 hours ago · 4.2 MB</div>
                                </div>
                              </div>
                              <span className="material-symbols-outlined doc-row__ext" aria-hidden="true">open_in_new</span>
                            </div>
                            <div className="doc-row">
                              <div className="doc-row__info">
                                <span className="material-symbols-outlined" aria-hidden="true">edit_document</span>
                                <div className="min-w-0">
                                  <div className="doc-row__name">Arbitration_Award_Draft_v3.docx</div>
                                  <div className="doc-row__meta">Edited 5 hours ago · 1.8 MB</div>
                                </div>
                              </div>
                              <span className="material-symbols-outlined doc-row__ext" aria-hidden="true">open_in_new</span>
                            </div>
                            <div className="doc-row">
                              <div className="doc-row__info">
                                <span className="material-symbols-outlined" aria-hidden="true">description</span>
                                <div className="min-w-0">
                                  <div className="doc-row__name">Vakalatnama_Apex_Infra.pdf</div>
                                  <div className="doc-row__meta">Viewed yesterday · 640 KB</div>
                                </div>
                              </div>
                              <span className="material-symbols-outlined doc-row__ext" aria-hidden="true">open_in_new</span>
                            </div>
                          </div>
                        </div>

                        <div className="ui-panel">
                          <div className="ui-panel__header">
                            <h3 className="ui-panel__title">AI Workforce Activity</h3>
                            <span className="ui-panel__action">3 Active Agents</span>
                          </div>
                          <div className="ui-list">
                            <div className="activity-row">
                              <div className="activity-row__left">
                                <span className="material-symbols-outlined" aria-hidden="true">smart_toy</span>
                                <div>
                                  <div className="activity-row__title">AI Clerk organized documents for Case #2026/142.</div>
                                  <div className="activity-row__meta">12 mins ago · Indexed 18 annexures</div>
                                </div>
                              </div>
                              <span className="ui-badge">Completed</span>
                            </div>
                            <div className="activity-row">
                              <div className="activity-row__left">
                                <span className="material-symbols-outlined" aria-hidden="true">manage_search</span>
                                <div>
                                  <div className="activity-row__title">Research Agent found relevant judgments.</div>
                                  <div className="activity-row__meta">45 mins ago · Supreme Court precedents</div>
                                </div>
                              </div>
                              <span className="ui-badge">3 Citations</span>
                            </div>
                            <div className="activity-row">
                              <div className="activity-row__left">
                                <span className="material-symbols-outlined" aria-hidden="true">edit_note</span>
                                <div>
                                  <div className="activity-row__title">Drafting Agent prepared a draft for review.</div>
                                  <div className="activity-row__meta">2 hours ago · Rejoinder Affidavit</div>
                                </div>
                              </div>
                              <span className="ui-badge ui-badge--solid">Needs Review</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2 — THE AI WORKFORCE */}
          <section id="workforce" className="section workforce">
            <div className="container">
              <div className="section-header">
                <span className="section-eyebrow">The AI Workforce</span>
                <h2 className="section-title">One platform. A specialized workforce.</h2>
                <p className="section-lead">Five coordinated modules working across your entire docket—not a generic chat window.</p>
              </div>

              <div className="workforce-stack">
                {/* 1. Nerissa — Your AI command centre */}
                <article className="capability" id="cap-command">
                  <div className="capability__header">
                    <div className="capability__meta">
                      <span className="capability__index">01</span>
                      <h3 className="capability__title">Nerissa — Your AI command centre.</h3>
                    </div>
                    <p className="capability__desc">Monitor every active matter, cause list item, and agent handoff from a single chamber overview.</p>
                  </div>

                  <div className="app-frame app-frame--compact">
                    <div className="command-grid">
                      <div className="ui-panel">
                        <div className="ui-panel__header">
                          <span className="ui-panel__title">Coordinated Agent Queue</span>
                          <span className="ui-badge ui-badge--solid ui-badge--xs">3 Agents Active</span>
                        </div>
                        <div className="ui-list">
                          <div className="activity-row">
                            <div className="activity-row__left">
                              <span className="material-symbols-outlined" aria-hidden="true">smart_toy</span>
                              <div>
                                <div className="activity-row__title">AI Clerk · WP (C) 142/2026</div>
                                <div className="activity-row__meta">Indexed 28 filings · 0 dead cross-references</div>
                              </div>
                            </div>
                            <span className="ui-badge">Bench-Ready</span>
                          </div>
                          <div className="activity-row">
                            <div className="activity-row__left">
                              <span className="material-symbols-outlined" aria-hidden="true">manage_search</span>
                              <div>
                                <div className="activity-row__title">Research Agent · Natural Justice</div>
                                <div className="activity-row__meta">Pinned 2 SC/HC authorities to Research Summary</div>
                              </div>
                            </div>
                            <span className="ui-badge">3 Citations</span>
                          </div>
                          <div className="activity-row">
                            <div className="activity-row__left">
                              <span className="material-symbols-outlined" aria-hidden="true">edit_note</span>
                              <div>
                                <div className="activity-row__title">Drafting Agent · Counter Affidavit v3</div>
                                <div className="activity-row__meta">2 suggested improvements awaiting advocate review</div>
                              </div>
                            </div>
                            <span className="ui-badge ui-badge--solid">Needs Review</span>
                          </div>
                        </div>
                      </div>

                      <div className="ui-panel">
                        <div className="ui-panel__header">
                          <span className="ui-panel__title">Chamber Cause List</span>
                          <span className="ui-panel__action">Next 72 hours</span>
                        </div>
                        <div className="ui-list">
                          <div className="hearing-item">
                            <div className="hearing-item__top">
                              <span className="hearing-item__date">25 Mar · 10:30 AM</span>
                              <span className="ui-badge ui-badge--solid ui-badge--xs">Tomorrow</span>
                            </div>
                            <div className="hearing-item__title">Writ Petition (C) 142/2026</div>
                            <div className="hearing-item__court">
                              <span className="material-symbols-outlined" aria-hidden="true">account_balance</span>
                              <span>High Court of Delhi · Court No. 4</span>
                            </div>
                          </div>
                          <div className="hearing-item">
                            <div className="hearing-item__top">
                              <span className="hearing-item__date">26 Mar · 11:15 AM</span>
                              <span className="ui-badge ui-badge--xs">Item #14</span>
                            </div>
                            <div className="hearing-item__title">SLP (Crl.) 412/2025</div>
                            <div className="hearing-item__court">
                              <span className="material-symbols-outlined" aria-hidden="true">account_balance</span>
                              <span>Supreme Court of India · Court No. 2</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>

                {/* 2. AI Clerk — Cases. Organized. (AI_Clerk Stitch Export) */}
                <article className="capability" id="cap-clerk">
                  <div className="capability__header">
                    <div className="capability__meta">
                      <span className="capability__index">02</span>
                      <h3 className="capability__title">AI Clerk — Cases. Organized.</h3>
                    </div>
                    <p className="capability__desc">Automatically classifies pleadings, court orders, and annexures into a bench-ready digital paperbook.</p>
                  </div>

                  <div className="app-frame">
                    <div className="clerk-shell">
                      {/* Matter Sub-Header */}
                      <div className="sub-bar">
                        <div className="sub-bar__left">
                          <span className="sub-bar__crumb">My Cases</span>
                          <span className="material-symbols-outlined sub-bar__sep" aria-hidden="true">chevron_right</span>
                          <span className="sub-bar__title">Writ Petition (C) 142/2026 — Sharma vs. State of Maharashtra</span>
                          <span className="status-pill"><span className="status-dot"></span>Hearing Pending · Active</span>
                        </div>
                        <div className="sub-bar__actions">
                          <span className="ui-btn ui-btn--outline ui-btn--xs">Upload Document</span>
                          <span className="ui-btn ui-btn--outline ui-btn--xs">Auto-Index File</span>
                          <span className="ui-btn ui-btn--solid ui-btn--xs">Export Case Bundle</span>
                        </div>
                      </div>

                      {/* Matter Context Strip */}
                      <div className="clerk-meta-grid">
                        <div className="meta-tile">
                          <div className="meta-tile__top">
                            <span>Petitioner / Client</span>
                            <span className="material-symbols-outlined" aria-hidden="true">person</span>
                          </div>
                          <div className="meta-tile__val">Rajeshwar Kulkarni</div>
                          <div className="meta-tile__sub">Jt. Secy, Dept of Urban Dev</div>
                        </div>
                        <div className="meta-tile">
                          <div className="meta-tile__top">
                            <span>Next Listing</span>
                            <span className="material-symbols-outlined" aria-hidden="true">event</span>
                          </div>
                          <div className="meta-tile__val">Tomorrow, 25 Mar 2026</div>
                          <div className="meta-tile__sub">Item No. 12 · Court No. 4</div>
                        </div>
                        <div className="meta-tile">
                          <div className="meta-tile__top">
                            <span>Court / Bench</span>
                            <span className="material-symbols-outlined" aria-hidden="true">account_balance</span>
                          </div>
                          <div className="meta-tile__val">High Court of Delhi</div>
                          <div className="meta-tile__sub">Hon&apos;ble Division Bench</div>
                        </div>
                        <div className="meta-tile">
                          <div className="meta-tile__top">
                            <span>Docket Status</span>
                            <span className="mono-tag">DLHC01-004291-2026</span>
                          </div>
                          <div className="meta-tile__val"><span className="ui-badge ui-badge--solid ui-badge--xs">Bench-Ready</span> 28 Files / 114 Pages</div>
                          <div className="meta-tile__sub">42 Cross-Statutory Notes</div>
                        </div>
                      </div>

                      {/* Repository + AI Clerk Assistant */}
                      <div className="clerk-workspace">
                        <div className="clerk-repo">
                          <div className="clerk-tabs" role="tablist" aria-label="Document categories">
                            <button type="button" role="tab" aria-selected="true" className="clerk-tab is-active" data-clerk-tab="all">All Documents (28)</button>
                            <button type="button" role="tab" aria-selected="false" className="clerk-tab" data-clerk-tab="pleadings">Pleadings (6)</button>
                            <button type="button" role="tab" aria-selected="false" className="clerk-tab" data-clerk-tab="orders">Orders (4)</button>
                            <button type="button" role="tab" aria-selected="false" className="clerk-tab" data-clerk-tab="evidence">Evidence (11)</button>
                          </div>

                          <div className="ui-panel" data-clerk-section="pleadings">
                            <div className="ui-panel__header ui-panel__header--muted">
                              <span className="ui-panel__title">Pleadings <span className="ui-panel__count">(3 items)</span></span>
                              <span className="ui-panel__action">Main Paperbook Vol. I</span>
                            </div>
                            <div className="ui-list">
                              <div className="clerk-file-row">
                                <div className="min-w-0">
                                  <div className="clerk-file-row__name">
                                    <span>Writ_Petition_Original_WP_142_2026.pdf</span>
                                    <span className="mono-pill">Ver 1.0</span>
                                    <span className="mono-pill">OCR Indexed</span>
                                  </div>
                                  <div className="clerk-file-row__meta">42 pages · Filed: 12 Jan 2026 · Ref: Para 1–118</div>
                                </div>
                                <div className="clerk-file-row__btns">
                                  <span className="ui-btn ui-btn--outline ui-btn--xs">View</span>
                                  <span className="ui-btn ui-btn--outline ui-btn--xs">Citations (14)</span>
                                </div>
                              </div>
                              <div className="clerk-file-row">
                                <div className="min-w-0">
                                  <div className="clerk-file-row__name">
                                    <span>Counter_Affidavit_Resp_1_Final.pdf</span>
                                    <span className="mono-pill">Ver 3.2</span>
                                    <span className="ui-badge ui-badge--solid ui-badge--xs">Digitally Signed</span>
                                  </div>
                                  <div className="clerk-file-row__meta">18 pages · Filed: 18 Feb 2026 · Respondent Dept.</div>
                                </div>
                                <div className="clerk-file-row__btns">
                                  <span className="ui-btn ui-btn--outline ui-btn--xs">View</span>
                                  <span className="ui-btn ui-btn--outline ui-btn--xs">Citations (6)</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="ui-panel" data-clerk-section="orders">
                            <div className="ui-panel__header ui-panel__header--muted">
                              <span className="ui-panel__title">Orders &amp; Record of Proceedings <span className="ui-panel__count">(2 items)</span></span>
                              <span className="ui-panel__action">Judicial Directives</span>
                            </div>
                            <div className="ui-list">
                              <div className="clerk-file-row">
                                <div className="min-w-0">
                                  <div className="clerk-file-row__name">
                                    <span>Order_Notice_Issuance_18_Jan_2026.pdf</span>
                                    <span className="mono-pill">Court Order</span>
                                    <span className="mono-pill">Notice Returnable: 04 Feb 2026</span>
                                  </div>
                                  <div className="clerk-file-row__meta">3 pages · Coram: Hon&apos;ble Division Bench · Compliance: Complete</div>
                                </div>
                                <div className="clerk-file-row__btns">
                                  <span className="ui-btn ui-btn--outline ui-btn--xs">View Order</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="ui-panel" data-clerk-section="evidence">
                            <div className="ui-panel__header ui-panel__header--muted">
                              <span className="ui-panel__title">Evidence &amp; Annexures <span className="ui-panel__count">(3 items shown of 11)</span></span>
                              <span className="ui-panel__action">View All (11)</span>
                            </div>
                            <div className="ui-list">
                              <div className="clerk-file-row">
                                <div className="min-w-0">
                                  <div className="clerk-file-row__name">
                                    <span>Annexure_A1_Impugned_Notice_14_11_2025.pdf</span>
                                    <span className="mono-pill">Verified Timestamp</span>
                                  </div>
                                  <div className="clerk-file-row__meta">4 pages · Cited in Para 3 of WP · Municipal Notice #84/B</div>
                                </div>
                                <div className="clerk-file-row__btns">
                                  <span className="ui-btn ui-btn--outline ui-btn--xs">View</span>
                                </div>
                              </div>
                              <div className="clerk-file-row">
                                <div className="min-w-0">
                                  <div className="clerk-file-row__name">
                                    <span>Vakalatnama_Advocate_Record.pdf</span>
                                    <span className="ui-badge ui-badge--solid ui-badge--xs">Executed &amp; Stamped</span>
                                  </div>
                                  <div className="clerk-file-row__meta">2 pages · Welfare Stamp Affixed · Court Fee Paid</div>
                                </div>
                                <div className="clerk-file-row__btns">
                                  <span className="ui-btn ui-btn--outline ui-btn--xs">View</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* AI Clerk Assistant Panel */}
                        <aside className="ui-panel clerk-assistant" aria-label="AI Clerk Assistant">
                          <div className="ui-panel__header ui-panel__header--muted">
                            <span className="ui-panel__title">AI Clerk Assistant</span>
                            <div className="flex-row-gap">
                              <span className="mono-pill"><span className="status-dot"></span>Syncing</span>
                              <span className="mono-pill">v2.4</span>
                            </div>
                          </div>
                          <div className="assistant-section">
                            <div className="assistant-section__head">
                              <span>1. Docket Health &amp; Integrity</span>
                              <strong>100% Ready</strong>
                            </div>
                            <div className="health-grid">
                              <div className="health-tile">
                                <span className="health-tile__label">Index Integrity</span>
                                <strong className="health-tile__val">28 / 28</strong>
                                <span className="health-tile__sub">Full OCR Coverage</span>
                              </div>
                              <div className="health-tile">
                                <span className="health-tile__label">Cross Citations</span>
                                <strong className="health-tile__val">42 Valid</strong>
                                <span className="health-tile__sub">0 Dead References</span>
                              </div>
                              <div className="health-tile">
                                <span className="health-tile__label">Annexure Audit</span>
                                <strong className="health-tile__val">0 Missing</strong>
                                <span className="health-tile__sub">All A1–A11 Verified</span>
                              </div>
                              <div className="health-tile">
                                <span className="health-tile__label">Bundle Status</span>
                                <strong className="health-tile__val">Bench-Ready</strong>
                                <span className="health-tile__sub">Item 12 Ready</span>
                              </div>
                            </div>
                          </div>
                          <div className="assistant-section">
                            <div className="assistant-section__head">
                              <span>2. Recent Clerk Activity</span>
                              <span className="mono-tag">Live</span>
                            </div>
                            <div className="mini-card">
                              <div className="mini-card__top">
                                <strong>Auto-Indexed Annexures</strong>
                                <span className="mono-tag">09:42 AM</span>
                              </div>
                              <p>Indexed 4 new annexures with verified stamp dates into Section 3.</p>
                            </div>
                            <div className="mini-card">
                              <div className="mini-card__top">
                                <strong>Extracted Mandates</strong>
                                <span className="mono-tag">09:15 AM</span>
                              </div>
                              <p>Parsed Order dated 04 Feb 2026 — Section 80 CPC reply requirement flagged.</p>
                            </div>
                          </div>
                          <div className="assistant-section assistant-section--muted">
                            <div className="assistant-section__head">
                              <span>3. Instruct AI Clerk</span>
                              <span className="mono-tag">Docket: WP 142/2026</span>
                            </div>
                            <div className="clerk-prompt-box">Find all mentions of Section 48 MRTP Act across all filings...</div>
                          </div>
                        </aside>
                      </div>
                    </div>
                  </div>
                </article>

                {/* 3. Drafting Agent — Your drafting, your style. (document_analysis Stitch Export) */}
                <article className="capability" id="cap-drafting">
                  <div className="capability__header">
                    <div className="capability__meta">
                      <span className="capability__index">03</span>
                      <h3 className="capability__title">Drafting Agent — Your drafting, your style.</h3>
                    </div>
                    <p className="capability__desc">Drafts pleadings, affidavits, and legal submissions grounded in your case record and chamber style.</p>
                  </div>

                  <div className="app-frame">
                    <div className="draft-shell">
                      <div className="sub-bar">
                        <div className="sub-bar__left">
                          <span className="sub-bar__crumb">Drafts</span>
                          <span className="material-symbols-outlined sub-bar__sep" aria-hidden="true">chevron_right</span>
                          <span className="sub-bar__title">Writ Petition (C) 142/2026 — Sharma vs. State of Maharashtra</span>
                          <span className="status-pill"><span className="status-dot"></span>Draft ready for review</span>
                        </div>
                        <div className="sub-bar__actions">
                          <span className="ui-btn ui-btn--outline ui-btn--xs">Export DOCX</span>
                          <span className="ui-btn ui-btn--outline ui-btn--xs">Version History</span>
                          <span className="ui-btn ui-btn--solid ui-btn--xs">Finalize Draft</span>
                        </div>
                      </div>

                      <div className="draft-workspace">
                        {/* Left Column: Matter & Outline */}
                        <aside className="draft-left" aria-label="Matter outline">
                          <div className="draft-left__block">
                            <span className="assistant-label">Active Matter</span>
                            <div className="draft-left__matter">WP (C) 142/2026</div>
                            <div className="draft-left__court">High Court of Delhi</div>
                          </div>
                          <div className="draft-left__block">
                            <span className="assistant-label">Case Documents (5)</span>
                            <ul className="doc-nav-list">
                              <li className="is-active">Draft_Counter_Affidavit_v3.docx</li>
                              <li>Writ_Petition_Original.pdf</li>
                              <li>Annexure_A1_Notice.pdf</li>
                              <li>Annexure_A2_Order_2025.pdf</li>
                            </ul>
                          </div>
                          <div className="draft-left__block">
                            <span className="assistant-label">Section Outline</span>
                            <ul className="outline-list">
                              <li>1. Preliminary Objections</li>
                              <li>2. Brief Facts</li>
                              <li>3. Grounds</li>
                              <li>4. Prayer</li>
                            </ul>
                          </div>
                          <div className="draft-left__footer">
                            <span>Word count</span>
                            <strong>1,482 words</strong>
                          </div>
                        </aside>

                        {/* Center Column: Legal Paper Editor */}
                        <div className="draft-center">
                          <div className="draft-toolbar">
                            <div className="draft-toolbar__left">
                              <span className="toolbar-chip">Times New Roman</span>
                              <span className="toolbar-chip">12 pt</span>
                              <span className="toolbar-divider"></span>
                              <span className="toolbar-btn"><strong>B</strong></span>
                              <span className="toolbar-btn"><em>I</em></span>
                              <span className="toolbar-btn"><u>U</u></span>
                              <span className="toolbar-chip">Insert Citation</span>
                            </div>
                            <div className="draft-toolbar__right">
                              <span>Track Changes</span>
                              <span className="toggle-pill" aria-hidden="true"><span className="toggle-pill__knob"></span></span>
                            </div>
                          </div>

                          <div className="legal-paper-wrap">
                            <div className="legal-paper">
                              <div className="legal-paper__court">
                                <div>IN THE HIGH COURT OF DELHI AT NEW DELHI</div>
                                <div className="legal-paper__jurisdiction">(EXTRAORDINARY CIVIL WRIT JURISDICTION)</div>
                                <div className="legal-paper__wp">WRIT PETITION (CIVIL) NO. 142 OF 2026</div>
                              </div>
                              <div className="legal-paper__cause">
                                <div className="legal-paper__matter">IN THE MATTER OF:</div>
                                <div className="legal-paper__party">
                                  <span>R.K. Sharma</span>
                                  <em>... Petitioner</em>
                                </div>
                                <div className="legal-paper__vs">VERSUS</div>
                                <div className="legal-paper__party">
                                  <span>State of Maharashtra &amp; Ors.</span>
                                  <em>... Respondents</em>
                                </div>
                              </div>
                              <div className="legal-paper__heading">COUNTER AFFIDAVIT ON BEHALF OF RESPONDENT NO. 1</div>
                              <div className="legal-paper__body">
                                <p>I, Rajeshwar Kulkarni, aged about 48 years, presently posted as Joint Secretary, Department of Urban Development, Government of Maharashtra, do hereby solemnly affirm and state as under:</p>
                                <p><strong>2. PRELIMINARY OBJECTIONS:</strong> That the present Writ Petition is not maintainable either in law or on facts and deserves to be dismissed <em>in limine</em>. The Petitioner has an efficacious, statutory, and alternate remedy available under Section 48 of the Maharashtra Regional and Town Planning Act, 1966.</p>
                                <p id="draft-para-3"><strong>3. BRIEF FACTS:</strong> That Respondent No. 1 issued the impugned Show Cause Notice dated 14.11.2025 (Annexure A-1) strictly in accordance with the statutory mandate, affording the Petitioner thirty (30) days to submit a comprehensive reply.</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Right Column: AI Drafting Assistant */}
                        <aside className="draft-right" aria-label="AI Drafting Assistant">
                          <div className="ui-panel__header">
                            <span className="ui-panel__title">AI Drafting Assistant</span>
                            <span className="mono-pill">v3</span>
                          </div>
                          <div className="assistant-section">
                            <span className="assistant-label">1. Drafting Instructions</span>
                            <div className="instruction-box">Draft preliminary objections citing Article 226 maintainability and alternate statutory remedy.</div>
                          </div>
                          <div className="assistant-section">
                            <span className="assistant-label">2. Advocate Writing Preferences</span>
                            <div className="pref-pills">
                              <button type="button" className="pref-pill is-active" aria-pressed="true">Formal &amp; Concise</button>
                              <button type="button" className="pref-pill is-active" aria-pressed="true">Cite SC Precedents</button>
                              <button type="button" className="pref-pill" aria-pressed="false">Strict Statutory Tone</button>
                            </div>
                          </div>
                          <div className="assistant-section">
                            <span className="assistant-label">3. Reference Documents</span>
                            <div className="ref-row">
                              <span>Writ_Petition_Original.pdf</span>
                              <span className="mono-pill">p. 4–12</span>
                            </div>
                            <div className="ref-row">
                              <span>Maneka Gandhi v. UOI</span>
                              <span className="mono-pill">(1978) 1 SCC 248</span>
                            </div>
                          </div>
                          <div className="assistant-section">
                            <div className="assistant-section__head">
                              <span>4. Suggested Improvements</span>
                              <span className="mono-tag" id="suggestionCount">2 pending</span>
                            </div>
                            <div className="suggestion-card" data-suggestion>
                              <p>Strengthen Para 3 with Section 80 CPC notice compliance and statutory timeline.</p>
                              <div className="suggestion-card__actions">
                                <button type="button" className="ui-btn ui-btn--outline ui-btn--xs js-dismiss-suggestion">Dismiss</button>
                                <button type="button" className="ui-btn ui-btn--solid ui-btn--xs js-apply-suggestion">Apply</button>
                              </div>
                            </div>
                            <div className="suggestion-card" data-suggestion>
                              <p>Verify annexure numbering on page 2 (Annexure A-1 vs. Annexure A-2).</p>
                              <div className="suggestion-card__actions">
                                <button type="button" className="ui-btn ui-btn--outline ui-btn--xs js-dismiss-suggestion">Dismiss</button>
                                <button type="button" className="ui-btn ui-btn--solid ui-btn--xs js-apply-suggestion">Apply</button>
                              </div>
                            </div>
                          </div>
                        </aside>
                      </div>
                    </div>
                  </div>
                </article>

                {/* 4. Research Agent — Research with citations. (Legal_Research Stitch Export) */}
                <article className="capability" id="cap-research">
                  <div className="capability__header">
                    <div className="capability__meta">
                      <span className="capability__index">04</span>
                      <h3 className="capability__title">Research Agent — Research with citations.</h3>
                    </div>
                    <p className="capability__desc">Finds binding precedents across courts, isolates legal principles, and exports verified citations.</p>
                  </div>

                  <div className="app-frame">
                    <div className="research-shell">
                      <div className="research-search-bar">
                        <div className="research-input-wrap">
                          <span className="material-symbols-outlined" aria-hidden="true">search</span>
                          <span className="research-query-text">Relevant judgments on principles of natural justice in administrative proceedings.</span>
                        </div>
                        <span className="ui-btn ui-btn--solid ui-btn--xs">Search</span>
                      </div>
                      <div className="research-meta-bar">
                        <span>42 illustrative results · Sorted by Relevance · Illustrative Sample Data</span>
                        <span>Sort: Relevance</span>
                      </div>

                      <div className="research-workspace">
                        {/* Filters */}
                        <aside className="research-filters" aria-label="Research filters">
                          <div className="research-filters__head">
                            <strong>Filters</strong>
                            <span>Reset filters</span>
                          </div>
                          <div className="filter-group">
                            <span className="assistant-label">Court</span>
                            <div className="filter-item is-checked"><span>Supreme Court of India</span><span>14</span></div>
                            <div className="filter-item is-checked"><span>High Court of Delhi</span><span>12</span></div>
                            <div className="filter-item is-checked"><span>High Court of Bombay</span><span>9</span></div>
                            <div className="filter-item"><span>Central Admin. Tribunal</span><span>7</span></div>
                          </div>
                          <div className="filter-group">
                            <span className="assistant-label">Jurisdiction</span>
                            <div className="filter-item is-checked"><span>Constitutional / Writ</span><span>18</span></div>
                            <div className="filter-item is-checked"><span>Administrative Law</span><span>24</span></div>
                            <div className="filter-item"><span>Service &amp; Disciplinary</span><span>11</span></div>
                          </div>
                          <div className="filter-group">
                            <span className="assistant-label">Legal Topic</span>
                            <div className="filter-item is-checked"><span>Audi Alteram Partem</span><span>28</span></div>
                            <div className="filter-item is-checked"><span>Reasoned Orders</span><span>19</span></div>
                          </div>
                        </aside>

                        {/* Judgment Results */}
                        <div className="research-results">
                          <div className="judgment-card">
                            <div className="judgment-card__top">
                              <div>
                                <div className="judgment-card__title">R.K. Enterprises v. Union of India &amp; Ors. [Illustrative]</div>
                                <div className="judgment-card__court">High Court of Delhi · 14 Mar 2024 · Justice A.K. Sharma, Justice R. Menon</div>
                              </div>
                              <span className="ui-badge ui-badge--solid ui-badge--xs">2024 SCC OnLine Del 1482</span>
                            </div>
                            <p className="judgment-card__quote">“Where an administrative authority exercises quasi-judicial powers affecting civil rights, adherence to <u>audi alteram partem</u> is not an empty formality. The impugned blacklisting order is vitiated for breach of <u>principles of natural justice</u>.”</p>
                            <div className="judgment-card__actions">
                              <span>View Full Judgment</span>
                              <span>Add to Summary</span>
                              <button type="button" className="copy-cite-btn" data-citation="2024 SCC OnLine Del 1482">Copy Citation</button>
                            </div>
                          </div>

                          <div className="judgment-card">
                            <div className="judgment-card__top">
                              <div>
                                <div className="judgment-card__title">State of Maharashtra v. Deshmukh Infra Pvt. Ltd. [Illustrative]</div>
                                <div className="judgment-card__court">Supreme Court of India · 09 Nov 2023 · Justice D.Y. Rao, Justice S.K. Iyer</div>
                              </div>
                              <span className="ui-badge ui-badge--solid ui-badge--xs">(2023) 4 SCC 219</span>
                            </div>
                            <p className="judgment-card__quote">“A <u>speaking order</u> recording cogent reasons is the indispensable link between the materials on record and the administrative conclusion. Cryptic rejection without addressing pleaded grounds violates <u>Article 14</u>.”</p>
                            <div className="judgment-card__actions">
                              <span>View Full Judgment</span>
                              <span>Add to Summary</span>
                              <button type="button" className="copy-cite-btn" data-citation="(2023) 4 SCC 219">Copy Citation</button>
                            </div>
                          </div>
                        </div>

                        {/* Research Summary */}
                        <aside className="research-summary" aria-label="Research summary">
                          <div className="ui-panel__header">
                            <span className="ui-panel__title">Research Summary</span>
                            <span className="ui-btn ui-btn--solid ui-btn--xs">Export Research</span>
                          </div>
                          <div className="summary-block">
                            <span className="assistant-label">1. Key Legal Principles</span>
                            <ul className="summary-list">
                              <li><strong>Audi Alteram Partem:</strong> Administrative actions with civil consequences require prior notice and a meaningful hearing.</li>
                              <li><strong>Speaking Orders:</strong> Authorities must record reasoned findings demonstrating application of mind.</li>
                              <li><strong>Prejudice Test:</strong> Procedural infractions invalidate an order where demonstrable prejudice is established.</li>
                            </ul>
                          </div>
                          <div className="summary-block">
                            <span className="assistant-label">2. Relevant Authorities</span>
                            <div className="authority-chip">
                              <strong>R.K. Enterprises v. Union of India</strong>
                              <span>2024 SCC OnLine Del 1482 (Illustrative)</span>
                            </div>
                            <div className="authority-chip">
                              <strong>State of Maharashtra v. Deshmukh Infra</strong>
                              <span>(2023) 4 SCC 219 (Illustrative)</span>
                            </div>
                          </div>
                          <div className="summary-block">
                            <span className="assistant-label">3. Source References</span>
                            <div className="source-tags">
                              <span className="mono-pill">Constitution of India, Art. 14</span>
                              <span className="mono-pill">Art. 226</span>
                              <span className="mono-pill">Admin. Tribunals Act, 1985</span>
                            </div>
                          </div>
                        </aside>
                      </div>
                    </div>
                  </div>
                </article>

                {/* 5. Document Intelligence — Understand every document. */}
                <article className="capability" id="cap-intelligence">
                  <div className="capability__header">
                    <div className="capability__meta">
                      <span className="capability__index">05</span>
                      <h3 className="capability__title">Document Intelligence — Understand every document.</h3>
                    </div>
                    <p className="capability__desc">Extracts dates, statutory anchors, and factual contradictions from dense filings and scanned annexures.</p>
                  </div>

                  <div className="app-frame">
                    <div className="intel-shell">
                      <div className="sub-bar">
                        <div className="sub-bar__left">
                          <span className="sub-bar__crumb">Documents</span>
                          <span className="material-symbols-outlined sub-bar__sep" aria-hidden="true">chevron_right</span>
                          <span className="sub-bar__title">Annexure_A2_Site_Inspection_Report.pdf</span>
                          <span className="mono-pill">22 Pages</span>
                          <span className="mono-pill">OCR 98.4%</span>
                        </div>
                        <div className="sub-bar__actions">
                          <span className="ui-btn ui-btn--outline ui-btn--xs">Compare with Petition</span>
                          <span className="ui-btn ui-btn--solid ui-btn--xs">Send to Drafting Agent</span>
                        </div>
                      </div>

                      <div className="intel-workspace">
                        {/* Document Excerpt Pane */}
                        <div className="intel-doc-pane">
                          <div className="intel-doc-pane__bar">
                            <span>Page 4 of 22 · Field Surveyor Inspection Record</span>
                            <span className="mono-pill">Verified Scan</span>
                          </div>
                          <div className="intel-doc-excerpt">
                            <p className="intel-doc-ref">MUNICIPAL CORPORATION · WARD IV INSPECTION NOTE</p>
                            <p>Inspection conducted on <mark className="intel-mark">11 November 2025</mark> at Plot No. 48-B, Industrial Estate. Prior written intimation was <mark className="intel-mark">not served on the recorded lessee</mark> due to urgent municipal directive.</p>
                            <p>Proceedings initiated under <mark className="intel-mark">Section 48, MRTP Act, 1966</mark> pursuant to Show Cause Notice #84/B dated <mark className="intel-mark">14 November 2025</mark>, granting 30 days for statutory reply.</p>
                          </div>
                        </div>

                        {/* Extracted Intelligence Pane */}
                        <aside className="intel-extract-pane" aria-label="Document Intelligence Extraction">
                          <div className="intel-tabs" role="tablist" aria-label="Extraction views">
                            <button type="button" role="tab" aria-selected="true" className="intel-tab is-active" data-intel-tab="summary">Summary &amp; Flags</button>
                            <button type="button" role="tab" aria-selected="false" className="intel-tab" data-intel-tab="dates">Key Dates (3)</button>
                            <button type="button" role="tab" aria-selected="false" className="intel-tab" data-intel-tab="statutes">Statutes (2)</button>
                          </div>

                          <div className="intel-panel is-active" data-intel-panel="summary">
                            <div className="mini-card">
                              <div className="mini-card__top">
                                <strong>Contradiction Detected · Para 3 vs. Annexure A-2</strong>
                                <span className="ui-badge ui-badge--solid ui-badge--xs">High Priority</span>
                              </div>
                              <p>Respondent claims prior hearing was afforded, but Page 4 confirms inspection occurred without prior written intimation to the lessee.</p>
                            </div>
                            <div className="mini-card">
                              <div className="mini-card__top">
                                <strong>Plain-Language Brief</strong>
                                <span className="mono-tag">22 Pages → 3 Points</span>
                              </div>
                              <p>Surveyor inspection preceded Show Cause Notice #84/B by 3 days. Handwritten margin notes confirm no site representative was present.</p>
                            </div>
                          </div>

                          <div className="intel-panel" data-intel-panel="dates" hidden>
                            <div className="mini-card">
                              <div className="mini-card__top"><strong>11 Nov 2025</strong><span className="mono-tag">Page 4</span></div>
                              <p>Site inspection conducted without prior notice to lessee.</p>
                            </div>
                            <div className="mini-card">
                              <div className="mini-card__top"><strong>14 Nov 2025</strong><span className="mono-tag">Page 4</span></div>
                              <p>Show Cause Notice #84/B issued; 30-day statutory reply window.</p>
                            </div>
                            <div className="mini-card">
                              <div className="mini-card__top"><strong>14 Dec 2025</strong><span className="mono-tag">Derived</span></div>
                              <p>Statutory reply deadline under Section 48 MRTP Act.</p>
                            </div>
                          </div>

                          <div className="intel-panel" data-intel-panel="statutes" hidden>
                            <div className="mini-card">
                              <div className="mini-card__top"><strong>Section 48, MRTP Act, 1966</strong><span className="mono-tag">Cited 3×</span></div>
                              <p>Governs alternate statutory remedy and notice procedure.</p>
                            </div>
                            <div className="mini-card">
                              <div className="mini-card__top"><strong>Section 80, CPC</strong><span className="mono-tag">Cross-Ref</span></div>
                              <p>Flagged by AI Clerk against Order dated 04 Feb 2026.</p>
                            </div>
                          </div>
                        </aside>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>

          {/* SECTION 3 — HOW IT WORKS */}
          <section id="workflow" className="section workflow">
            <div className="container">
              <div className="section-header">
                <span className="section-eyebrow">Workflow</span>
                <h2 className="section-title">From case to completion.</h2>
                <p className="section-lead">Every agent operates on the same structured case record, passing context without manual copy-pasting.</p>
              </div>

              <ol className="workflow-grid">
                <li className="workflow-step">
                  <div className="workflow-step__head">
                    <span className="workflow-step__num">01</span>
                    <span className="material-symbols-outlined" aria-hidden="true">upload_file</span>
                  </div>
                  <h3 className="workflow-step__title">Case Intake</h3>
                  <p className="workflow-step__desc">Upload petitions, court orders, handwritten notes, and scanned annexures into a single matter.</p>
                </li>
                <li className="workflow-step">
                  <div className="workflow-step__head">
                    <span className="workflow-step__num">02</span>
                    <span className="material-symbols-outlined" aria-hidden="true">folder_managed</span>
                  </div>
                  <h3 className="workflow-step__title">Organization</h3>
                  <p className="workflow-step__desc">AI Clerk runs OCR, classifies pleadings and evidence, verifies annexures, and builds the paperbook.</p>
                </li>
                <li className="workflow-step">
                  <div className="workflow-step__head">
                    <span className="workflow-step__num">03</span>
                    <span className="material-symbols-outlined" aria-hidden="true">edit_note</span>
                  </div>
                  <h3 className="workflow-step__title">Research &amp; Drafting</h3>
                  <p className="workflow-step__desc">Research Agent surfaces binding authorities while Drafting Agent prepares filings in your chamber style.</p>
                </li>
                <li className="workflow-step">
                  <div className="workflow-step__head">
                    <span className="workflow-step__num">04</span>
                    <span className="material-symbols-outlined" aria-hidden="true">event_available</span>
                  </div>
                  <h3 className="workflow-step__title">Case Tracking</h3>
                  <p className="workflow-step__desc">Monitor upcoming hearings, compliance mandates, and pending filings from one command centre.</p>
                </li>
              </ol>
            </div>
          </section>

          {/* SECTION 4 — FINAL CTA (Black Background) */}
          <section id="waitlist" className="section waitlist">
            <div className="container waitlist__inner">
              <div className="waitlist__copy">
                <span className="section-eyebrow section-eyebrow--dark">Early Access</span>
                <h2 className="waitlist__title">Practice law. We&apos;ll handle the workflows.</h2>
                <p className="waitlist__subtitle">Request early access for your chambers or legal practice.</p>
                <Suspense fallback={null}>
                  <WaitlistCount />
                </Suspense>
              </div>

              <WaitlistForm />
            </div>
          </section>
        </main>

        {/* SECTION 5 — FOOTER */}
        <footer className="site-footer">
          <div className="container site-footer__inner">
            <div className="site-footer__brand">
              <span className="wordmark">Nerissa</span>
              <span className="site-footer__tagline">An operating system built for advocates.</span>
            </div>
            <nav className="site-footer__nav" aria-label="Footer">
              <a href="#platform">Platform</a>
              <a href="#workforce">Workforce</a>
              <a href="#workflow">Workflow</a>
              <a href="#waitlist">Early Access</a>
            </nav>
            <p className="site-footer__copy">© 2026 Nerissa. All rights reserved.</p>
          </div>
        </footer>
    </>
  );
}
