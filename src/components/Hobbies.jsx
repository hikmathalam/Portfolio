import React from 'react'

const hobbies = [
  { title: 'Coding', desc: 'Building small apps, learning new libraries and tools.' },
  { title: 'Reading', desc: 'Reading tech blogs, short stories, and documentation.' },
  { title: 'Photography', desc: 'Capturing landscapes and everyday moments.' },
]

export default function Hobbies() {
  return (
    <section id="hobbies" className="section">
      <h2>Hobbies & Interests</h2>
      <div className="grid">
        {hobbies.map((h, i) => (
          <div key={i} className="card">
            <h3>{h.title}</h3>
            <p>{h.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}