import React, { useState } from "react";
import "./StudyMaterial.css";

export default function StudyMaterialDashboard() {
  const [year, setYear] = useState("");
  const [subjectSearch, setSubjectSearch] = useState("");

  const subjects = [
    { name: "Subject 1", color: "#F7BFB9" }, // soft pink
    { name: "Subject 2", color: "#F7E0A9" }, // soft yellow
    { name: "Subject 3", color: "#CFF2D0" }, // soft green
    { name: "Subject 4", color: "#CFF0FF" }, // soft cyan
    { name: "Subject 5", color: "#E2D6FF" }, // soft purple
  ];

  // previous year papers with required colors
  const previousYears = [
    { year: 2022, color: "#FFF1B8" }, // soft yellow
    { year: 2023, color: "#F8D7DD" }, // light pink
    { year: 2024, color: "#D9F0FF" }, // light blue
  ];

  // filter subjects by subjectSearch text (case-insensitive)
  const filtered = subjects.filter((s) =>
    s.name.toLowerCase().includes(subjectSearch.trim().toLowerCase())
  );

  const handleSearch = (e) => {
    e.preventDefault();
    // currently no backend — you can implement search logic here
    // we simply keep the filtered view updated via subjectSearch state
  };

  return (
    <div className="sm-wrapper">
      <div className="dashboard">
        <header className="dashboard-header">
          <div className="book-icon" aria-hidden>
            📘
          </div>
          <h1 className="dashboard-title">Study Material Dashboard</h1>
          <p className="dashboard-subtitle">
            Search and download your subject-wise notes
          </p>
        </header>

        <form className="search-row" onSubmit={handleSearch}>
          <input
            className="search-input"
            placeholder="Enter your class/year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            aria-label="Class or year"
          />
          <input
            className="search-input"
            placeholder="Enter subject"
            value={subjectSearch}
            onChange={(e) => setSubjectSearch(e.target.value)}
            aria-label="Subject"
          />
          <button className="search-btn" type="submit">
            Search Notes
          </button>
        </form>

        <section className="subjects-grid">
          {filtered.map((s, idx) => (
            <article
              key={idx}
              className="subject-card"
              style={{ backgroundColor: s.color }}
            >
              <h3 className="subject-title">{s.name}</h3>
              <p className="subject-desc">Notes available for download</p>
              <a className="download-btn" href="#" download>
                Download Notes
              </a>
            </article>
          ))}
        </section>

        <section className="papers-section">
          <h2 className="section-heading">Previous Year Question Papers</h2>
          <div className="papers-row">
            {previousYears.map((p) => (
              <div
                key={p.year}
                className="paper-card"
                style={{ backgroundColor: p.color }}
              >
                <div className="paper-year">{p.year}</div>
                <a className="paper-download" href="#" download>
                  Download
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="references-section">
          <h2 className="section-heading">Reference Materials</h2>
          <div className="references-row">
            <a className="reference-card" href="#" target="_blank" rel="noreferrer">
              <div className="ref-icon">🔗</div>
              <div className="ref-text">Reference Link</div>
            </a>

            <a className="reference-card" href="#" target="_blank" rel="noreferrer">
              <div className="ref-icon">📚</div>
              <div className="ref-text">Reference Book</div>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
