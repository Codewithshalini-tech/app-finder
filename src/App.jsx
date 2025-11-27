import React, { useState } from "react";

const demoApps = [
  {
    title: "Instagram",
    snippet: "Photo & Video sharing app with Stories, Reels and messaging.",
    link: "https://apps.apple.com/app/instagram/id389801252"
  },
  {
    title: "Spotify",
    snippet: "Music streaming with playlists, podcasts & offline listening.",
    link: "https://apps.apple.com/app/spotify-music/id324684580"
  },
  {
    title: "Snapchat",
    snippet: "Share short-lived snaps, chat and creative AR filters.",
    link: "https://apps.apple.com/app/snapchat/id447188370"
  }
];

export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(demoApps);
  const [loading, setLoading] = useState(false);

  async function searchApps() {
    if (!query.trim()) return;
    setLoading(true);

    try {
      const appleRes = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(
          query
        )}&entity=software&limit=12`
      );
      const appleData = await appleRes.json();

      const appleApps = (appleData.results || []).map((app) => ({
        title: app.trackName,
        snippet: app.description,
        link: app.trackViewUrl
      }));

      setResults(appleApps.length ? appleApps : demoApps);
    } catch {
      setResults(demoApps);
    } finally {
      setLoading(false);
    }
  }

  const short = (t, n = 90) => (t.length > n ? t.slice(0, n) + "…" : t);

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.brand}>AppFinder</div>

          <nav style={styles.navRight}>
            <a style={styles.navLink} href="#features">Features</a>
            <a style={styles.navLink} href="#top">Top Apps</a>
            <a style={styles.navLink} href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main style={styles.main}>
        {/* SEARCH */}
        <div style={styles.searchBox}>
          <input
            style={styles.input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search apps (Spotify, Instagram...)"
          />
          <button style={styles.btn} onClick={searchApps}>
            Search
          </button>
        </div>

        {/* HERO */}
        <section style={styles.hero}>
          <h1 style={styles.heroTitle}>Find the perfect app — fast</h1>
          <p style={styles.heroText}>
            Discover trending apps across categories with one simple search.
          </p>
          <button style={styles.heroBtn}>Explore Now</button>
        </section>

        {/* FEATURES */}
        <section id="features" style={styles.features}>
          <div style={styles.featureCard}>
            ⚡ Fast Search
            <p>Instant results from multiple stores.</p>
          </div>
          <div style={styles.featureCard}>
            🔒 Safe & Secure
            <p>No login required. 100% safe.</p>
          </div>
          <div style={styles.featureCard}>
            🌍 Global Apps
            <p>Find apps from all around the world.</p>
          </div>
        </section>

        {/* STATS */}
        <section style={styles.stats}>
          <div>10K+ Searches Daily</div>
          <div>5K+ Apps Indexed</div>
          <div>100% Free</div>
        </section>

        {/* RESULTS */}
        <section id="top" style={{ marginTop: "40px" }}>
          <h2 style={styles.sectionTitle}>Top Results</h2>
          {loading && <p>Loading...</p>}

          <div style={styles.grid}>
            {results.map((app, i) => (
              <div key={i} style={styles.card}>
                <h3>{app.title}</h3>
                <p>{short(app.snippet)}</p>
                <a href={app.link} target="_blank" rel="noreferrer">
                  View App →
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section style={styles.testimonials}>
          <h2 style={styles.sectionTitle}>What Users Say</h2>
          <div style={styles.testimonialGrid}>
            <div style={styles.testimonialCard}>
              ⭐⭐⭐⭐⭐
              <p>“AppFinder helped me discover amazing apps instantly.”</p>
              <strong>— Rahul</strong>
            </div>
            <div style={styles.testimonialCard}>
              ⭐⭐⭐⭐☆
              <p>“Very useful for students. Clean and fast UI.”</p>
              <strong>— Shalini</strong>
            </div>
            <div style={styles.testimonialCard}>
              ⭐⭐⭐⭐⭐
              <p>“Looks like a real professional website.”</p>
              <strong>— Aman</strong>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section style={styles.pricing}>
          <h2 style={styles.sectionTitle}>Simple Pricing</h2>
          <div style={styles.pricingGrid}>
            <div style={styles.priceCard}>
              <h3>Free</h3>
              <p>₹0 / month</p>
              <p>Basic Search, Limited Results</p>
              <button style={styles.priceBtn}>Get Started</button>
            </div>

            <div style={styles.priceCard}>
              <h3>Pro</h3>
              <p>₹299 / month</p>
              <p>Unlimited Search, Priority Support</p>
              <button style={styles.priceBtn}>Buy Now</button>
            </div>

            <div style={styles.priceCard}>
              <h3>Enterprise</h3>
              <p>₹999 / month</p>
              <p>All Pro Features + API Access</p>
              <button style={styles.priceBtn}>Contact Us</button>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section style={styles.faq}>
          <h2 style={styles.sectionTitle}>Frequently Asked Questions</h2>

          <div style={styles.faqItem}>
            <h4>Is AppFinder completely free?</h4>
            <p>Yes, basic version is 100% free.</p>
          </div>

          <div style={styles.faqItem}>
            <h4>Do I need to sign up?</h4>
            <p>No sign-up needed for searches.</p>
          </div>

          <div style={styles.faqItem}>
            <h4>Are the apps safe?</h4>
            <p>All apps come from verified app stores.</p>
          </div>
        </section>

        {/* NEWSLETTER */}
        <section style={styles.newsletter}>
          <h2>Stay Updated</h2>
          <p>Get trending apps in your inbox.</p>

          <div style={styles.newsletterBox}>
            <input style={styles.newsInput} placeholder="Enter your email" />
            <button style={styles.newsBtn}>Subscribe</button>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="contact" style={styles.footer}>
        <p>© {new Date().getFullYear()} AppFinder | All Rights Reserved</p>
        <p>Made with ❤️ for learners & developers</p>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    width: "100vw",
    minHeight: "100vh",
    background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
    color: "#fff",
    fontFamily: "Arial",
    display: "flex",
    flexDirection: "column"
  },

  header: {
    background: "rgba(0,0,0,0.4)",
    padding: "14px 30px"
  },
  headerInner: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  brand: { fontSize: "22px", fontWeight: "bold" },

  navRight: { display: "flex", gap: "22px" },

  navLink: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "14px"
  },

  main: { flex: 1, padding: "40px 20px" },

  searchBox: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "40px"
  },

  input: {
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    width: "260px"
  },

  btn: {
    padding: "12px 18px",
    borderRadius: "6px",
    border: "none",
    background: "#22c55e",
    fontWeight: "bold",
    cursor: "pointer"
  },

  hero: { textAlign: "center", marginBottom: "50px" },
  heroTitle: { fontSize: "38px", marginBottom: "10px" },
  heroText: { fontSize: "16px", opacity: 0.9 },

  heroBtn: {
    marginTop: "20px",
    padding: "12px 40px",
    borderRadius: "30px",
    border: "none",
    background: "#22c55e",
    fontWeight: "bold",
    cursor: "pointer"
  },

  features: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginBottom: "40px"
  },

  featureCard: {
    background: "#111827",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center"
  },

  stats: {
    display: "flex",
    justifyContent: "space-around",
    marginBottom: "40px",
    fontWeight: "bold"
  },

  sectionTitle: { marginBottom: "20px", textAlign: "center" },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "15px"
  },

  card: {
    background: "#111827",
    padding: "14px",
    borderRadius: "8px",
    fontSize: "13px"
  },

  testimonials: { marginTop: "60px", textAlign: "center" },

  testimonialGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "20px"
  },

  testimonialCard: {
    background: "#111827",
    padding: "20px",
    borderRadius: "10px"
  },

  pricing: { marginTop: "70px", textAlign: "center" },
  pricingGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "25px"
  },

  priceCard: {
    background: "#111827",
    padding: "25px",
    borderRadius: "14px"
  },

  priceBtn: {
    marginTop: "12px",
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    background: "#22c55e",
    fontWeight: "bold"
  },

  faq: {
    marginTop: "80px",
    background: "#020617",
    padding: "40px 20px",
    borderRadius: "14px"
  },

  faqItem: {
    maxWidth: "800px",
    margin: "18px auto",
    padding: "16px",
    background: "#111827",
    borderRadius: "10px"
  },

  newsletter: {
    marginTop: "70px",
    textAlign: "center",
    background: "#020617",
    padding: "40px 20px",
    borderRadius: "12px"
  },

  newsletterBox: {
    marginTop: "16px",
    display: "flex",
    justifyContent: "center",
    gap: "10px"
  },

  newsInput: {
    padding: "12px",
    width: "260px",
    borderRadius: "6px",
    border: "none"
  },

  newsBtn: {
    padding: "12px 20px",
    borderRadius: "6px",
    border: "none",
    background: "#22c55e",
    fontWeight: "bold",
    cursor: "pointer"
  },

  footer: {
    padding: "20px",
    background: "#020617",
    textAlign: "center",
    fontSize: "13px"
  }
};