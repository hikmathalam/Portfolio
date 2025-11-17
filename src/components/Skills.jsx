import React from 'react'

export default function Skills() {
  const skills = ['JavaScript', 'React', 'HTML & CSS']
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <ul className="skills-list">
        {skills.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </section>
  )
}