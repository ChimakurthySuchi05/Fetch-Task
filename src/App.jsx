import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
// import Sample from './Sample'
import First from './Pages/First'
import Second from './Pages/Second'
import Third from './Pages/Third'
import { Routes,Route } from 'react-router-dom'
import Nav from './Nav'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Nav/>
      <Routes>
        <Route path="/" element={<First />} />
        <Route path="/product" element={<Second />} />
        <Route path="/contact" element={<Third />} />
      </Routes>
      {/* <First/>
      <Second/>
      <Third/> */}
    </div>
  )
}

export default App


