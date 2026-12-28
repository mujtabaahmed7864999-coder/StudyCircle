import { Link } from "react-router-dom";
import { useGroup } from "../context/GroupContext";

export default function StudentCard({ student }) {
  const { memberIds, toggleMember } = useGroup();
  const inGroup = memberIds.includes(student.id);
  return (
    <article className="student-card">
      <div className="student-heading">
        <div className="avatar">{student.name.split(" ").map(p => p[0]).slice(0,2).join("")}</div>
        <div><h3>{student.name}</h3><p className="muted">@{student.username.toLowerCase()}</p></div>
      </div>
      <div className="tags">{student.topics.map(topic => <span className="tag" key={topic}>{topic}</span>)}</div>
      <div className="card-actions">
        <Link className="text-link" to={`/students/${student.id}`}>View profile →</Link>
        <button className={inGroup ? "button danger small" : "button soft small"} onClick={() => toggleMember(student.id)}>
          {inGroup ? "− Remove" : "+ Add to group"}
        </button>
      </div>
    </article>
  );
}
