import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">

      <h1 className="text-5xl font-bold text-blue-600">
        Hello Nutan!
      </h1>

      <p className="text-xl text-gray-700 mt-4">
        React + Tailwind CSS is working !
      </p>

      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg mt-6 hover:bg-blue-800">
        Get Started
      </button>

    </div>
  )
}

export default App

