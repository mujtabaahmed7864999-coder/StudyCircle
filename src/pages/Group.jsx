import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import StudentCard from "../components/StudentCard";
import { useGroup } from "../context/GroupContext";

const TIMES = ["Weekday mornings", "Weekday afternoons", "Weekday evenings", "Weekend mornings", "Weekend afternoons", "Weekend evenings"];

export default function Group({ students }) {
  const { memberIds, plan, setPlan } = useGroup();
  const [topic, setTopic] = useState(plan?.topic || "");
  const [time, setTime] = useState(plan?.time || TIMES[2]);
  const members = useMemo(() => students.filter(s => memberIds.includes(s.id)), [students, memberIds]);
  const matches = members.filter(m => m.preferredTime === time);
  const save = (e) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setPlan({ topic: topic.trim(), time, memberIds, savedAt: new Date().toISOString() });
  };
  return <section>
    <div className="section-heading"><div><p className="eyebrow">YOUR LEARNING SPACE</p><h1>My study group <span className="count">{members.length}</span></h1>
      <p className="muted">Your group and plan stay in this browser. No invitations are sent.</p></div></div>
    <form className="planner panel" onSubmit={save}>
      <h2>Plan a study session</h2>
      <div className="form-row"><label>Session topic<input value={topic} onChange={e => setTopic(e.target.value)} placeholder="e.g. React revision" /></label>
      <label>Study time<select value={time} onChange={e => setTime(e.target.value)}>{TIMES.map(t => <option key={t}>{t}</option>)}</select></label>
      <button className="button primary" type="submit">Save plan</button></div>
      <p className="match-note">{matches.length} of {members.length} members prefer this time{matches.length ? `: ${matches.map(m => m.name).join(", ")}` : "."}</p>
      {plan && <div className="saved-plan"><strong>Saved plan:</strong> {plan.topic} · {plan.time}
        <button type="button" className="text-link" onClick={() => { setTopic(plan.topic); setTime(plan.time); }}>Edit</button>
        <button type="button" className="text-link" onClick={() => setPlan(null)}>Clear plan</button></div>}
    </form>
    <div className="section-heading"><h2>Members <span className="count">{members.length}</span></h2><Link className="text-link" to="/">＋ Find classmates</Link></div>
    {members.length ? <div className="student-grid">{members.map(m => <StudentCard key={m.id} student={m} />)}</div> :
      <div className="notice">Your study group is empty. Visit the <Link to="/" className="text-link">directory</Link> and add classmates.</div>}
  </section>;
}
