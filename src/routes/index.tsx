import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  CheckCheck,
  CircleAlert,
  Coffee,
  Download,
  ExternalLink,
  FileSpreadsheet,
  GraduationCap,
  Lightbulb,
  Menu,
  ShieldCheck,
  TrendingUp,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import heroAsset from "@/assets/cafe-hero.asset.json";
import csvAsset from "@/assets/cafe-expenses.asset.json";
import {
  averageSpend,
  dashboardUrl,
  formatRupees,
  totalSpend,
  unusualThreshold,
} from "@/lib/cafe-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Monthly Expense Tracker for a Café | JECRC Live Prototype" },
      {
        name: "description",
        content:
          "Explore a verified six-month café expense dashboard: ₹8,36,670 in sample spending, category insights, and five manually checked business questions.",
      },
      {
        property: "og:title",
        content: "Monthly Expense Tracker for a Café | JECRC Live Prototype",
      },
      {
        property: "og:description",
        content:
          "An AI-assisted academic prototype turning 210 café expenses into clear, manually verified financial insights.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navigation = [
  { id: "home", label: "Overview" },
  { id: "approach", label: "Our Approach" },
  { id: "dashboard", label: "Live Dashboard" },
  { id: "insights", label: "Insights & Verification" },
  { id: "team", label: "The Team" },
];
const verification = [
  ["Total 6-month spending", "₹8,36,670"],
  ["Top 3 spending categories", "Salaries, Ingredients, Rent"],
  ["Average monthly spend & +20% threshold", "₹1,39,445 average · ₹1,67,334 threshold"],
  ["Unusual months (> +20% above average)", "None · Highest: Aug 2026, ₹1,46,940 (+5.37%)"],
  ["Lowest spending month", "Sep 2026 · ₹1,32,890"],
];
const team = [
  ["Nikunj Ojha", "26BBAN0708", "NO"],
  ["Dhruv Jangir", "26BBAN0695", "DJ"],
  ["Mohit Sharma", "26BBAN0681", "MS"],
  ["Keshav Sharma", "26BBAN0760", "KS"],
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    navigation.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header className="site-header">
        <div className="site-nav page-width">
          <a className="brand" href="#home" aria-label="Café Expense Tracker home">
            <span className="brand-icon">
              <Coffee size={24} strokeWidth={1.7} />
            </span>
            <span>
              <strong>Café Expense Tracker</strong>
              <small>A JECRC UNIVERSITY PROJECT</small>
            </span>
          </a>
          <nav
            className={menuOpen ? "navigation is-open" : "navigation"}
            aria-label="Main navigation"
          >
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={active === item.id ? "nav-link active" : "nav-link"}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <Button
            className="mobile-menu"
            variant="ghost"
            size="icon"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </header>

      <main>
        <section id="home" className="hero-section">
          <img
            className="hero-image"
            src={heroAsset.url}
            alt="A cappuccino and notebook on a sunlit neighbourhood café counter"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="page-width hero-content">
            <div className="hero-badge">
              <span className="status-dot" /> BCO570A <span className="badge-divider">•</span>{" "}
              Digital, Data & AI Literacy <span className="badge-divider">•</span> Live Prototype
            </div>
            <h1>
              Monthly Expense
              <br />
              Tracker for a <em>Café.</em>
            </h1>
            <p>
              An AI-assisted financial visibility prototype helping small neighbourhood cafés track
              category spend, spot monthly anomalies, and prevent silent cash leaks.
            </p>
            <div className="hero-actions">
              <Button asChild variant="cafe" size="lg">
                <a href="#dashboard">
                  Explore Live Dashboard <ArrowUpRight />
                </a>
              </Button>
              <Button asChild variant="hero" size="lg">
                <a href="#insights">
                  View Verification & Insights <ArrowRight />
                </a>
              </Button>
            </div>
            <div className="hero-footnote">
              <ShieldCheck size={16} />
              <span>Sample data. Real questions. Manually verified answers.</span>
            </div>
          </div>
          <a href="#approach" className="hero-scroll" aria-label="Scroll to our approach">
            <ArrowDown size={19} />
          </a>
        </section>

        <div className="stats-band">
          <div className="page-width stats-grid">
            <div className="stat">
              <span>Total sample spending</span>
              <strong>{formatRupees(totalSpend)}</strong>
              <small>June – November 2026</small>
            </div>
            <div className="stat">
              <span>Expense records</span>
              <strong>
                210 <small>transactions</small>
              </strong>
              <small>6 months of café operations</small>
            </div>
            <div className="stat">
              <span>Average monthly spend</span>
              <strong>{formatRupees(averageSpend)}</strong>
              <small>Across 9 expense categories</small>
            </div>
            <div className="stat">
              <span>Verification completed</span>
              <strong>
                5 / 5 <CheckCheck size={24} />
              </strong>
              <small>Business questions manually checked</small>
            </div>
          </div>
        </div>

        <section id="approach" className="page-section page-width">
          <div className="section-label">
            <span>01</span> THE PROBLEM & OUR APPROACH
          </div>
          <div className="section-heading">
            <h2>Beyond rows and receipts.</h2>
            <p>
              A little clarity can make a big difference
              <br className="desktop-break" /> to a neighbourhood café.
            </p>
          </div>
          <div className="approach-grid">
            <article className="approach-card">
              <span className="icon-tile">
                <FileSpreadsheet size={23} />
              </span>
              <div className="card-eyebrow">THE PROBLEM</div>
              <h3>
                Small expenses.
                <br />
                Silent cash leaks.
              </h3>
              <p>
                Plain expense tables show what was spent, but not what’s changing. Gradual
                overspending on ingredients, rent, salaries, and utilities can easily hide between
                the rows.
              </p>
              <div className="card-bottom">
                <TrendingUp size={16} /> More records don’t always mean more clarity.
              </div>
            </article>
            <article className="approach-card solution">
              <span className="icon-tile">
                <Lightbulb size={23} />
              </span>
              <div className="card-eyebrow">OUR SOLUTION</div>
              <h3>
                A clearer picture.
                <br />A more confident owner.
              </h3>
              <p>
                For the small neighbourhood café owner or manager: an AI-supported workflow that
                turns a 210-row sample dataset into category summaries, monthly comparisons, and
                checked answers.
              </p>
              <div className="workflow">
                <span>210 records</span>
                <ArrowRight size={14} />
                <span>AI-assisted analysis</span>
                <ArrowRight size={14} />
                <span>Manual verification</span>
              </div>
            </article>
          </div>
        </section>

        <section id="dashboard" className="dashboard-section page-section">
          <div className="page-width">
            <div className="section-label">
              <span>02</span> THE LIVE PROTOTYPE
            </div>
            <div className="section-heading">
              <div>
                <h2>Your café, by the numbers.</h2>
                <p className="heading-subtext">
                  Six months of spending. One clear financial snapshot.
                </p>
              </div>
              <Button asChild variant="outline">
                <a href={dashboardUrl} target="_blank" rel="noopener noreferrer">
                  Open Dashboard in New Tab <ExternalLink />
                </a>
              </Button>
            </div>
            <div className="dashboard-meta">
              <span className="sample-badge">
                <span className="status-dot" /> Sample Data — Fictional Dataset for Demonstration
                Only
              </span>
              <span className="date-label">JUN – NOV 2026</span>
            </div>
            <div className="dashboard-frame">
              <iframe
                src={dashboardUrl}
                title="Interactive café expense dashboard"
                loading="lazy"
                allow="fullscreen"
              />
            </div>
            <div className="dashboard-note">
              <CircleAlert size={18} />
              <p>
                <strong>The unusual-month rule:</strong> A month is flagged when spending is more
                than 20% above the six-month average of{" "}
                <strong>{formatRupees(averageSpend)}</strong> — that’s anything above{" "}
                <strong>{formatRupees(unusualThreshold)}</strong>.
              </p>
            </div>
          </div>
        </section>

        <section id="insights" className="page-section page-width">
          <div className="section-label">
            <span>03</span> INSIGHTS & VERIFICATION
          </div>
          <div className="section-heading">
            <h2>The story behind the spend.</h2>
            <span className="verified-badge">
              <ShieldCheck size={16} /> Checked against spreadsheet totals
            </span>
          </div>
          <div className="insight-grid">
            <article className="insight-card">
              <div className="insight-top">
                <BarChart3 size={21} />
                <span>01 / CATEGORY SPEND</span>
              </div>
              <strong className="insight-number">
                78.6<span>%</span>
              </strong>
              <h3>Three categories do the heavy lifting.</h3>
              <p>Salaries, ingredients, and rent account for nearly four-fifths of all spending.</p>
              <div className="category-row">
                <span>Salaries</span>
                <strong>
                  ₹2,79,000 <small>33.35%</small>
                </strong>
              </div>
              <div className="category-row">
                <span>Ingredients</span>
                <strong>
                  ₹2,10,390 <small>25.15%</small>
                </strong>
              </div>
              <div className="category-row">
                <span>Rent</span>
                <strong>
                  ₹1,68,000 <small>20.08%</small>
                </strong>
              </div>
            </article>
            <article className="insight-card">
              <div className="insight-top">
                <TrendingUp size={21} />
                <span>02 / MONTHLY STABILITY</span>
              </div>
              <strong className="insight-number">
                0 <span>unusual months</span>
              </strong>
              <h3>Steady spending. No sudden spikes.</h3>
              <p>
                Every month stayed below the ₹1,67,334 threshold. The highest was just 5.37% above
                average.
              </p>
              <div className="range-item">
                <span>Lowest · September 2026</span>
                <strong>₹1,32,890</strong>
              </div>
              <div className="range-item">
                <span>Highest · August 2026</span>
                <strong>₹1,46,940</strong>
              </div>
            </article>
            <article className="insight-card">
              <div className="insight-top">
                <Coffee size={21} />
                <span>03 / UTILITIES & PAYMENTS</span>
              </div>
              <strong className="insight-number">
                91 <span>UPI transactions</span>
              </strong>
              <h3>Everyday payments, bigger patterns.</h3>
              <p>
                UPI was the most-used payment method; bank transfers carried the highest rupee
                total.
              </p>
              <div className="range-item">
                <span>Bank Transfer total</span>
                <strong>₹3,77,110</strong>
              </div>
              <div className="utility-note">
                Electricity peaked in <strong>Aug (₹9,110)</strong>
                <br />
                and <strong>Sep (₹8,780)</strong>.
              </div>
            </article>
          </div>
          <div className="verification-heading">
            <div>
              <h3>Five questions. Five verified answers.</h3>
              <p>AI-assisted results, cross-checked manually against the original spreadsheet.</p>
            </div>
            <span className="verified-badge">
              <CheckCheck size={17} /> 5 of 5 passed
            </span>
          </div>
          <div className="table-scroll">
            <table className="verification-table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">BUSINESS QUESTION</th>
                  <th scope="col">MANUALLY VERIFIED RESULT</th>
                  <th scope="col">STATUS</th>
                </tr>
              </thead>
              <tbody>
                {verification.map(([question, answer], index) => (
                  <tr key={question}>
                    <td>{String(index + 1).padStart(2, "0")}</td>
                    <td>{question}</td>
                    <td>{answer}</td>
                    <td>
                      <span className="pass-badge">
                        <Check size={13} /> Pass
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="verification-source">
            <span>
              <FileSpreadsheet size={15} /> Source: 210 fictional expense records · June–November
              2026
            </span>
            <Button asChild variant="link" size="sm">
              <a
                href={csvAsset.url}
                download="cafe_expenses.csv"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download /> View Sample Dataset
              </a>
            </Button>
          </div>
        </section>

        <section id="team" className="closing-section">
          <div className="page-width">
            <div className="limitations">
              <CircleAlert size={23} />
              <div>
                <h3>A prototype, with perspective.</h3>
                <p>
                  This is fictional sample data for demonstration only. AI outputs were checked
                  manually. The +20% rule is a simple assumption, not financial advice. This
                  academic prototype is not accounting software.
                </p>
              </div>
              <span className="academic-tag">ACADEMIC USE ONLY</span>
            </div>
            <div className="team-heading">
              <div>
                <div className="section-label">
                  <span>04</span> THE PEOPLE BEHIND THE PROJECT
                </div>
                <h2>
                  Made with curiosity.
                  <br />
                  Verified with care.
                </h2>
              </div>
              <div className="course-details">
                <GraduationCap size={24} />
                <p>
                  <strong>JECRC University · BBA Domain</strong>
                  <br />
                  BCO570A — Digital, Data & AI Literacy
                  <br />
                  <span>
                    Faculty: Sumit Sir <span className="detail-divider">/</span> 23 November 2026
                  </span>
                </p>
              </div>
            </div>
            <div className="team-grid">
              {team.map(([name, id, initials]) => (
                <div className="team-member" key={id}>
                  <span className="team-avatar">{initials}</span>
                  <div>
                    <strong>{name}</strong>
                    <span>{id}</span>
                  </div>
                </div>
              ))}
            </div>
            <footer className="site-footer">
              <a href="#home" className="footer-brand">
                <Coffee size={18} /> Café Expense Tracker
              </a>
              <p>An academic exploration of data, AI & better everyday decisions.</p>
              <a href="#home">
                Back to top <ArrowUpRight size={15} />
              </a>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}
