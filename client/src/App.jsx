import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Home from './pages/Home/Home.jsx'
import Nav from './components/Nav/Nav.jsx'

const App = () => {
  return (
    <div>
      <Nav />
      <Home />
    </div>
  )
}

export default App;
