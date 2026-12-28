import { Link, useParams } from "react-router-dom";
import { useGroup } from "../context/GroupContext";

export default function Profile({ students }) {
  const { id } = useParams();
  const student = students.find(s => s.id === Number(id));
  const { memberIds, toggleMember } = useGroup();
  if (!student) return <div className="panel"><Link to="/" className="text-link">← Back to directory</Link><h2>Student not found</h2></div>;
  const inGroup = memberIds.includes(student.id);
  return <section className="profile-wrap">
    <Link to="/" className="text-link">← Back to directory</Link>
    <article className="profile-card">
      <div className="profile-banner"><div className="avatar large">{student.name.split(" ").map(p => p[0]).slice(0,2).join("")}</div>
        <div><h1>{student.name}</h1><p>@{student.username.toLowerCase()}</p></div></div>
      <div className="profile-details">
        <h3>Study topics</h3><div className="tags">{student.topics.map(t => <span className="tag" key={t}>{t}</span>)}</div>
        <div className="detail"><span>◷</span><div><small>Preferred time</small><strong>{student.preferredTime}</strong></div></div>
        <div className="detail"><span>✉</span><div><small>Email</small><strong>{student.email}</strong></div></div>
        <div className="detail"><span>⌖</span><div><small>City</small><strong>{student.city}</strong></div></div>
        <button className={inGroup ? "button danger" : "button primary"} onClick={() => toggleMember(student.id)}>{inGroup ? "− Remove from group" : "+ Add to group"}</button>
      </div>
    </article>
  </section>;
}
