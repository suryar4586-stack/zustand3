import React from "react";
import Header from "../components/Header";
import Card from "../components/Card";
import useUserStore from "../store/userStore";

export default function Dashboard() {
  const { username } = useUserStore();

  const stats = [
    { title: "Active Users", value: "1,243", gradient: "linear-gradient(135deg,#6c63ff,#4cc9f0)" },
    { title: "Sales Today", value: "$4,320", gradient: "linear-gradient(135deg,#ff7eb3,#ff758c)" },
    { title: "Open Tickets", value: "12", gradient: "linear-gradient(135deg,#43e97b,#38f9d7)" },
    { title: "Pending Tasks", value: "8", gradient: "linear-gradient(135deg,#f7971e,#ffd200)" },
  ];

  return (
    <div className="app-shell">
      <Header />

      <main className="dashboard">
        <section className="user-profile">
          <div className="profile-card">
            <div className="avatar">{username[0]?.toUpperCase()}</div>
            <div className="profile-details">
              <h2>{username}</h2>
              <p className="muted">Frontend Developer • India</p>
            </div>
          </div>
        </section>

        <section className="cards-grid">
          {stats.map((s) => (
            <Card key={s.title} title={s.title} value={s.value} gradient={s.gradient}>
              <p className="muted">Insight about {s.title.toLowerCase()}.</p>
            </Card>
          ))}
        </section>

        <section className="panel">
          <h3>Overview</h3>
          <p className="muted">
            Here you can add charts, analytics, or summaries of recent performance.  
            The cards above are dynamically styled with gradient backgrounds for better visualization.
          </p>
        </section>
      </main>
    </div>
  );
}
