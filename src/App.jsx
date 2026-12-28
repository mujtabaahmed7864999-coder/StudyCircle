import { useCallback, useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Directory from "./pages/Directory";
import Profile from "./pages/Profile";
import Group from "./pages/Group";
import { studyPreferences } from "./data/preferences";

export default function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadStudents = useCallback(async () => {
    setLoading(true); setError(false);
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!response.ok) throw new Error("Request failed");
      const data = await response.json();
      const combined = data.map((student, index) => ({
        ...student,
        topics: studyPreferences[index % studyPreferences.length].topics,
        preferredTime: studyPreferences[index % studyPreferences.length].time,
        city: studyPreferences[index % studyPreferences.length].city
      }));
      setStudents(combined);
    } catch (e) { setError(true); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadStudents(); }, [loadStudents]);

  return <Layout><Routes>
    <Route path="/" element={<Directory students={students} loading={loading} error={error} onRetry={loadStudents} />} />
    <Route path="/students/:id" element={<Profile students={students} />} />
    <Route path="/group" element={<Group students={students} />} />
    <Route path="*" element={<div className="panel"><h2>Page not found</h2><a href="/">Go to directory</a></div>} />
  </Routes></Layout>;
}
