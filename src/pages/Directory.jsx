import { useEffect, useMemo, useState } from "react";
import StudentCard from "../components/StudentCard";
import { studyPreferences } from "../data/preferences";

export default function Directory({ students, loading, error, onRetry }) {
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState("All topics");
  const [view, setView] = useState("grid");

  const topics = useMemo(() => ["All topics", ...new Set(students.flatMap(s => s.topics || []))], [students]);
  const filtered = useMemo(() => students.filter(s => {
    const q = search.toLowerCase().trim();
    const matchesSearch = !q || [s.name, s.username, s.email].some(v => v.toLowerCase().includes(q));
    return matchesSearch && (topic === "All topics" || s.topics.includes(topic));
  }), [students, search, topic]);

  return <section>
    <div className="hero">
      <div><p className="eyebrow">FIND YOUR STUDY PARTNERS</p><h1>Student directory</h1>
      <p>Find classmates by topic and build your study group.</p></div>
      <div className="hero-art">📚 🎓 🌱</div>
    </div>
    <div className="search-row">
      <input aria-label="Search students" placeholder="⌕  Search by name, username or email" value={search} onChange={e => setSearch(e.target.value)} />
      <select aria-label="Filter by topic" value={topic} onChange={e => setTopic(e.target.value)}>
        {topics.map(t => <option key={t}>{t}</option>)}
      </select>
    </div>
    <div className="section-heading"><div><h2>All students <span className="count">{filtered.length}</span></h2>
      <p className="muted">{loading ? "Loading student profiles..." : `${filtered.length} profiles found`}</p></div>
      <div className="view-switch"><button className={view === "grid" ? "selected" : ""} onClick={() => setView("grid")}>▦</button><button className={view === "list" ? "selected" : ""} onClick={() => setView("list")}>☷</button></div>
    </div>
    {loading && <p className="notice">Loading students from the public API...</p>}
    {error && <div className="notice error">Could not load students. Check your internet connection. <button className="button small" onClick={onRetry}>Retry</button></div>}
    {!loading && !error && filtered.length === 0 && <p className="notice">No students found. Try another search or topic.</p>}
    <div className={view === "grid" ? "student-grid" : "student-grid list-view"}>
      {filtered.map(student => <StudentCard key={student.id} student={student} />)}
    </div>
  </section>;
}
