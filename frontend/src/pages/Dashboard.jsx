
import React, { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import ChatAssistant from "../components/ChatAssistant";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [stats, setStats] = useState({});
  const [languages, setLanguages] = useState({});
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [aiSuggestions, setAISuggestions] = useState("");
  const [summary, setSummary] = useState("");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);

      if (parsedUser.accessToken) {
        fetchGitHubData(parsedUser.accessToken);
        fetchGitHubStats(parsedUser.accessToken);
        fetchLanguages(parsedUser.accessToken);
      }
    }
  }, []);

  const fetchGitHubData = async (token) => {
    try {
      const res = await fetch("https://api.github.com/user/repos", {
        headers: { Authorization: `token ${token}` },
      });
      const data = await res.json();
      setRepos(data);
    } catch (err) {
      console.error("Error fetching repos:", err);
    }
  };

  const fetchGitHubStats = async (token) => {
    try {
      const res = await fetch("https://api.github.com/user", {
        headers: { Authorization: `token ${token}` },
      });
      const data = await res.json();
      setStats({
        followers: data.followers,
        following: data.following,
        publicRepos: data.public_repos,
      });
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  };

  const fetchLanguages = async (token) => {
    try {
      const res = await fetch("https://api.github.com/user/repos", {
        headers: { Authorization: `token ${token}` },
      });
      const reposData = await res.json();
      let langTotals = {};
      for (let repo of reposData) {
        const langRes = await fetch(repo.languages_url, {
          headers: { Authorization: `token ${token}` },
        });
        const langData = await langRes.json();
        for (let [lang, bytes] of Object.entries(langData)) {
          langTotals[lang] = (langTotals[lang] || 0) + bytes;
        }
      }
      setLanguages(langTotals);
    } catch (err) {
      console.error("Error fetching languages:", err);
    }
  };

  const fetchAISuggestions = async () => {
    try {
      const payload = {
        prompt: "Analyze this GitHub profile.",
        stats,
        languages,
        repos: repos.map((r) => ({
          name: r.name,
          stars: r.stargazers_count,
          forks: r.forks_count,
          lastPush: r.pushed_at,
          hasLicense: !!r.license,
          hasReadme: r.has_wiki || false,
        })),
      };

      const response = await fetch("http://localhost:5000/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Backend error: ${response.status} - ${await response.text()}`);
      }

      const data = await response.json();
      setAISuggestions(data.suggestions || "No suggestions available.");

      // (you keep your existing auto-summary building elsewhere if you want)
    } catch (error) {
      console.error("Error fetching AI suggestions:", error);
      setAISuggestions("Failed to fetch AI suggestions.");
    }
  };

  const fetchSummary = async () => {
    
    try {
      const payload = {
        prompt: `Summarize these GitHub profile improvement suggestions into 3-5 key actionable points: ${aiSuggestions}`,
      };

      const response = await fetch("http://localhost:5000/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Backend error: ${response.status} - ${await response.text()}`);
      }

      const data = await response.json();
      setSummary(data.suggestions || "No summary available.");
    } catch (error) {
      console.error("Error fetching summary:", error);
      setSummary("Failed to fetch summary.");
    }
  };

  if (!user) return <p style={{ textAlign: "center", marginTop: "50px" }}>Loading...</p>;

  const langChartData = Object.entries(languages).map(([lang, bytes]) => ({
    name: lang,
    value: bytes,
  }));

  const COLORS = ["#FF6B6B", "#4ECDC4", "#FFD93D", "#1A535C", "#FF9F1C"];

  const activeRepos = [...repos]
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, 5);

  const popularRepos = [...repos]
    .sort((a, b) => b.stargazers_count + b.forks_count - (a.stargazers_count + a.forks_count))
    .slice(0, 5);

  const qualityChecks = repos.map((repo) => ({
    name: repo.name,
    hasReadme: repo.has_wiki || false,
    hasLicense: !!repo.license,
    lastPush: repo.pushed_at,
  }));

  const repoLinkStyle = { color: "#FFD93D", textDecoration: "none", fontWeight: "bold" };
  const repoLinkHoverStyle = { color: "#FF9F1C" };

  /* ===== styling objects (ONLY styling, no logic changes) ===== */
  const aiSectionStyle = {
    marginTop: 12,
    maxWidth: 1000,
    marginLeft: "auto",
    marginRight: "auto",
  };

  const categoryHeadingBase = {
    fontWeight: 700,
    marginTop: 18,
    marginBottom: 8,
    lineHeight: 1.2,
  };

  const categoryColors = {
    "code quality": "#4ECDC4", // teal
    "repository visibility": "#63a4ff", // blue
    "collaboration potential": "#ff7ab6", // pink
    "overall github profile": "#b692ff", // purple
    default: "#FFD93D",
  };

  const numberedListStyle = {
    marginLeft: 28,
    paddingLeft: 6,
    marginBottom: 8,
    lineHeight: 1.6,
    fontSize: 15,
    color: "#E6EDF3",
  };

  const summaryCardStyle = {
    marginTop: 18,
    background: "rgba(255,255,255,0.03)",
    padding: 16,
    borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.04)",
    maxWidth: 980,
    marginLeft: "auto",
    marginRight: "auto",
  };

  const summaryTitleStyle = {
    fontSize: 18,
    fontWeight: 700,
    color: "#FFD93D",
    marginBottom: 12,
  };

  const smallCategoryLabelStyle = {
    fontSize: 13,
    fontWeight: 600,
    color: "#FFD93D",
    marginBottom: 6,
  };

  /* =========================================================== */

  return (
    <div style={pageStyle}>
      {/* Profile */}
      <div style={profileCard}>
        <img src={user.photoURL} alt="avatar" style={avatarStyle} />
        <h1 style={nameStyle}>{user.displayName}</h1>
        <p style={emailStyle}>{user.email}</p>

        <div style={statsRow}>
          <div style={statBox}><h3>{stats.followers}</h3><p>Followers</p></div>
          <div style={statBox}><h3>{stats.following}</h3><p>Following</p></div>
          <div style={statBox}><h3>{stats.publicRepos}</h3><p>Repos</p></div>
        </div>
      </div>

      {/* Analyze Profile Button */}
      {!showAnalysis && (
        <div style={{ textAlign: "center", margin: "20px 0" }}>
          <button
            style={{ padding: "10px 25px", fontSize: "1rem", borderRadius: "50px", border: "none", background: "#28a745", color: "white", cursor: "pointer" }}
            onClick={() => {
              setShowAnalysis(true);
              fetchAISuggestions();
            }}
          >
            Analyze Profile
          </button>
        </div>
      )}

      {showAnalysis && (
        <>
          {/* Language Breakdown */}
          <div style={{ marginTop: "50px" }}>
            <h2 style={repoTitle}>Language Breakdown</h2>
            <ResponsiveContainer width="100%" height={400}>
              <PieChart>
                <Pie data={langChartData} dataKey="value" nameKey="name" outerRadius={150} fill="#8884d8" label>
                  {langChartData.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Most Active Repos */}
          <div style={reposSection}>
            <h2 style={repoTitle}>Most Active Repositories</h2>
            <ul>
              {activeRepos.map((repo) => (
                <li key={repo.id}>
                  <a href={repo.html_url} target="_blank" rel="noreferrer" style={repoLinkStyle} onMouseOver={(e) => Object.assign(e.target.style, repoLinkHoverStyle)} onMouseOut={(e) => Object.assign(e.target.style, repoLinkStyle)}>{repo.name}</a>
                  {" "} (Last push: {new Date(repo.pushed_at).toDateString()})
                </li>
              ))}
            </ul>
          </div>

          {/* Most Popular Repos */}
          <div style={reposSection}>
            <h2 style={repoTitle}>Most Popular Repositories</h2>
            <ul>
              {popularRepos.map((repo) => (
                <li key={repo.id}>
                  <a href={repo.html_url} target="_blank" rel="noreferrer" style={repoLinkStyle} onMouseOver={(e) => Object.assign(e.target.style, repoLinkHoverStyle)} onMouseOut={(e) => Object.assign(e.target.style, repoLinkStyle)}>{repo.name}</a>
                  {" "} ⭐ {repo.stargazers_count} | 🍴 {repo.forks_count}
                </li>
              ))}
            </ul>
          </div>

          {/* Quality Checks */}
          <div style={reposSection}>
            <h2 style={repoTitle}>Repo Quality Checks</h2>
            <ul>
              {qualityChecks.map((repo) => (
                <li key={repo.name}>
                  <strong>{repo.name}</strong> – {repo.hasLicense ? "✅ License" : "❌ No License"},{" "}{repo.hasReadme ? "✅ README" : "❌ No README"},{" "} Last Push: {new Date(repo.lastPush).toDateString()}
                </li>
              ))}
            </ul>
          </div>
{/* AI Suggestions */}
<h2 style={repoTitle}>AI Suggestions</h2>
<div style={aiSectionStyle}>
  {aiSuggestions
    .split(/\n\s*\n/)
    .filter((line) => line.trim().length > 0)
    .map((line, idx) => {
      // normalize colons and strip unwanted chars
      let cleaned = line
        .replace(/Actionable suggestion:?/gi, "Actionable suggestion:")
        .replace(/Problem:?/gi, "Problem:")
        .replace(/\*/g, "")
        .replace(/`/g, "")
        .trim();

      // detect category headings (EXACT match only, not whole paragraph)
      if (/^code quality$/i.test(cleaned)) {
        return (
          <div key={idx} style={{ ...categoryHeadingBase, color: categoryColors["code quality"] }}>
            ✅ Code Quality
          </div>
        );
      }
      if (/^repository visibility$/i.test(cleaned)) {
        return (
          <div key={idx} style={{ ...categoryHeadingBase, color: categoryColors["repository visibility"] }}>
            📂 Repository Visibility
          </div>
        );
      }
      if (/^collaboration potential$/i.test(cleaned)) {
        return (
          <div key={idx} style={{ ...categoryHeadingBase, color: categoryColors["collaboration potential"] }}>
            🤝 Collaboration Potential
          </div>
        );
      }
      if (/^overall github profile$/i.test(cleaned)) {
        return (
          <div key={idx} style={{ ...categoryHeadingBase, color: categoryColors["overall github profile"] }}>
            🌍 Overall GitHub Profile
          </div>
        );
      }

      // render as bullet points only (not headings)
      return (
        <ul key={idx} style={{ marginLeft: 20, marginBottom: 6 }}>
          <li style={{ color: "#E6EDF3" }}>{cleaned}</li>
        </ul>
      );
    })}
</div>




          {/* Summary Button */}
          <div style={{ textAlign: "center", marginTop: 20 }}> <button style={{ padding: "8px 20px", fontSize: "1rem", borderRadius: "30px", border: "none", background: "#007bff", color: "white", cursor: "pointer", }} onClick={fetchSummary} > Summarize Suggestions </button> </div>
          {/* Summary Output */}
{/* Summary Output */}
{summary && (
  <div style={summaryCardStyle}>
    <div style={summaryTitleStyle}>📌 Summary</div>
    {summary
      .split(/\n\s*\n/)
      .filter((s) => s.trim().length > 0)
      .map((chunk, idx) => {
        let cleaned = chunk
          .replace(/Actionable suggestion:?/gi, "Actionable suggestion:")
          .replace(/Problem:?/gi, "Problem:")
          .replace(/\*/g, "")
          .replace(/`/g, "")
          .trim();

        // category blocks with only 2 bullet points
        if (/^code quality$/i.test(cleaned)) {
          return (
            <div key={idx} style={{ marginTop: 10 }}>
              <div style={smallCategoryLabelStyle}>Code Quality</div>
            </div>
          );
        }
        if (/^repository visibility$/i.test(cleaned)) {
          return (
            <div key={idx} style={{ marginTop: 10 }}>
              <div style={{ ...smallCategoryLabelStyle, color: categoryColors["repository visibility"] }}>
                Repository Visibility
              </div>
            </div>
          );
        }
        if (/^collaboration potential$/i.test(cleaned)) {
          return (
            <div key={idx} style={{ marginTop: 10 }}>
              <div style={{ ...smallCategoryLabelStyle, color: categoryColors["collaboration potential"] }}>
                Collaboration Potential
              </div>
            </div>
          );
        }
        if (/^overall github profile$/i.test(cleaned)) {
          return (
            <div key={idx} style={{ marginTop: 10 }}>
              <div style={{ ...smallCategoryLabelStyle, color: categoryColors["overall github profile"] }}>
                Overall GitHub Profile
              </div>
            </div>
          );
        }

        // default: take only first 2 bullet points
        const points = cleaned
          .split(/[-•]\s+/)
          .filter((l) => l.trim().length > 0)
          .slice(0, 2);

        return (
          <ul key={idx} style={{ marginLeft: 18 }}>
            {points.map((p, i) => (
              <li key={i} style={{ marginBottom: 6, color: "#E6EDF3" }}>
                {p.trim()}
              </li>
            ))}
          </ul>
        );
      })}
  </div>
)}


          {/* Chat Assistant */}
          <ChatAssistant />
        </>
      )}

      {/* Logout Button */}
      <button
        onClick={() => {
          localStorage.removeItem("user");
          localStorage.removeItem("userStats");
          window.location.href = "/";
        }}
        style={{
          position: "fixed",
          bottom: "20px",
          left: "20px",
          padding: "10px 15px",
          borderRadius: "50px",
          border: "none",
          background: "#dc3545",
          color: "white",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "5px"
        }}
      >
        <span>🔒</span> Log Out
      </button>
    </div>
  );
}

/* --- Styles (unchanged layout styling) --- */
const pageStyle = { minHeight: "100vh", padding: "40px", background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)", color: "white", fontFamily: "'Poppins', sans-serif" };
const profileCard = { textAlign: "center", marginBottom: "40px" };
const avatarStyle = { width: "120px", borderRadius: "50%", marginBottom: "15px", border: "3px solid #fff" };
const nameStyle = { fontSize: "2rem", marginBottom: "5px" };
const emailStyle = { fontSize: "1rem", opacity: 0.8 };
const statsRow = { display: "flex", justifyContent: "center", gap: "40px", marginTop: "20px" };
const statBox = { textAlign: "center" };
const reposSection = { maxWidth: "1000px", margin: "40px auto" };
const repoTitle = { fontSize: "1.8rem", marginBottom: "20px" };