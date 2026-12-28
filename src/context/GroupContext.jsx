import { createContext, useContext, useEffect, useState } from "react";

const GroupContext = createContext(null);
const MEMBERS_KEY = "studycircle-members";
const PLAN_KEY = "studycircle-plan";

export function GroupProvider({ children }) {
  const [memberIds, setMemberIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem(MEMBERS_KEY)) || []; }
    catch { return []; }
  });
  const [plan, setPlan] = useState(() => {
    try { return JSON.parse(localStorage.getItem(PLAN_KEY)); }
    catch { return null; }
  });

  useEffect(() => localStorage.setItem(MEMBERS_KEY, JSON.stringify(memberIds)), [memberIds]);
  useEffect(() => {
    if (plan) localStorage.setItem(PLAN_KEY, JSON.stringify(plan));
    else localStorage.removeItem(PLAN_KEY);
  }, [plan]);

  const toggleMember = (id) => setMemberIds(current =>
    current.includes(id) ? current.filter(x => x !== id) : [...current, id]
  );

  return <GroupContext.Provider value={{ memberIds, toggleMember, plan, setPlan }}>
    {children}
  </GroupContext.Provider>;
}

export function useGroup() {
  const context = useContext(GroupContext);
  if (!context) throw new Error("useGroup must be used inside GroupProvider");
  return context;
}
