import React, { useState } from "react";
import InternshipCard from "./InternshipCard";

const internships = [
  {
    id: 1,
    title: "AI/ML Engineering Intern",
    company: "TechCorp India",
    location: "Bangalore, Karnataka",
    duration: "6 months",
    type: "Full-time",
    rating: 4.8,
    skills: ["Python", "Machine Learning", "TensorFlow"],
  },
  {
    id: 2,
    title: "Web Development Intern",
    company: "StartupXYZ",
    location: "Mumbai, Maharashtra",
    duration: "4 months",
    type: "Remote",
    rating: 4.6,
    skills: ["React", "JavaScript", "CSS"],
  },
  {
    id: 3,
    title: "Data Science Intern",
    company: "Analytics Pro",
    location: "Hyderabad, Telangana",
    duration: "3 months",
    type: "Hybrid",
    rating: 4.7,
    skills: ["Python", "Pandas", "Data Visualization"],
  },
  {
    id: 4,
    title: "Mobile App Development Intern",
    company: "Appify Labs",
    location: "Chennai, Tamil Nadu",
    duration: "5 months",
    type: "Remote",
    rating: 4.5,
    skills: ["Flutter", "Dart", "Firebase"],
  },
  {
    id: 5,
    title: "Cybersecurity Intern",
    company: "SecureNet",
    location: "Pune, Maharashtra",
    duration: "6 months",
    type: "Full-time",
    rating: 4.4,
    skills: ["Networking", "Ethical Hacking", "Linux"],
  },
  {
    id: 6,
    title: "Cloud Computing Intern",
    company: "CloudCore",
    location: "Delhi",
    duration: "4 months",
    type: "Hybrid",
    rating: 4.6,
    skills: ["AWS", "Docker", "Kubernetes"],
  },
];

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredInternships = internships.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase()) ||
    job.skills.join(" ").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home">
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">
          <span role="img" aria-label="intern">💼</span> Intern Connect
        </div>
        <button className="signin-btn">Sign In</button>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h1>Find Your Dream Internship</h1>
        <p>
          Discover amazing internship opportunities with our AI-powered multilingual voice search. 
          Speak in your preferred language and let AI find the perfect match for you.
        </p>

        {/* Search Bar */}
        <div className="search-bar">
          <select>
            <option>English</option>
            <option>Hindi</option>
            <option>Telugu</option>
          </select>
          <input
            placeholder="Search for internships or use voice..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn">🎤</button>
          <button className="btn">🔍</button>
        </div>

        {/* Filters */}
        <div className="filters">
          <button>All Types</button>
          <button className="remote">Remote</button>
          <button className="tech">Tech</button>
          <button className="marketing">Marketing</button>
        </div>
      </section>

      {/* Results */}
      <section className="results">
        <h2>{filteredInternships.length} Internships Found</h2>
        <div className="cards">
          {filteredInternships.map((job) => (
            <InternshipCard key={job.id} data={job} />
          ))}
        </div>
      </section>
    </div>
  );
}
