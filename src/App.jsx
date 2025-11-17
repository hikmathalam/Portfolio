import React from 'react'
import Header from './components/Header'
import About from './components/About'
import Hobbies from './components/Hobbies'
import Skills from './components/Skills'

export default function App() {
  return (
    <div className="page">
      <Header />
      <main className="container">
        <About />
        <Hobbies />
        <Skills />
      </main>
      <footer className="footer">
        © {new Date().getFullYear()} — Hikmath alam
      </footer>
    </div>
  )
}