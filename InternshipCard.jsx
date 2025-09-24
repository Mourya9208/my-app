import React from "react";

export default function InternshipCard({ data }) {
  return (
    <div className="intern-card">
      <h3>{data.title}</h3>
      <p className="company">{data.company}</p>
      <p className="details">
        📍 {data.location} • ⏳ {data.duration}
      </p>

      {/* Skills */}
      <div className="skills">
        {data.skills.map((skill, i) => (
          <span key={i} className="skill-tag">{skill}</span>
        ))}
      </div>

      <span className={`type ${data.type.toLowerCase()}`}>{data.type}</span>
      <span className="rating">⭐ {data.rating}</span>
    </div>
  );
}
