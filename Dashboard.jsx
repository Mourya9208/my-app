import React, { useState } from "react";
import InternshipCard from "./InternshipCard";

const INITIAL_INTERNSHIPS = [
  {
    id: 1,
    title: "AI/ML Engineering Intern",
    company: "TechCorp India",
    location: "Bangalore, Karnataka",
    type: "Remote",
    duration: "6 months",
    rating: 4.8,
  },
  {
    id: 2,
    title: "Web Development Intern",
    company: "StartupXYZ",
    location: "Mumbai, Maharashtra",
    type: "Remote",
    duration: "4 months",
    rating: 4.6,
  },
  {
    id: 3,
    title: "Data Science Intern",
    company: "Analytics Pro",
    location: "Hyderabad, Telangana",
    type: "Hybrid",
    duration: "3 months",
    rating: 4.7,
  },
];

export default function Dashboard({ user, onSignOut }) {
  const [internships, setInternships] = useState(INITIAL_INTERNSHIPS);

  return (
    <div className="dashboard">
      <header className="navbar">
        <div className="logo">📘 Intern Connect</div>
        <div>
          <span className="user-chip">Hi, {user?.name}</span>
          <button className="signin-btn" onClick={onSignOut}>Sign Out</button>
        </div>
      </header>

      <section className="results">
        <h2>{internships.length} Internships Found</h2>
        <div className="cards">
          {internships.map((i) => (
            <InternshipCard key={i.id} data={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
