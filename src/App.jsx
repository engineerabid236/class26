import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './Component/Counter'
import Toggle from './Component/Toggle/Toggle'
function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Counter />
      <Toggle/>
    
    </div>


  )
}

export default App
