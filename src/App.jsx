import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import Increment from './hooks/useState/increment'
// import UseStateColorPick from './hooks/useState/useStatecolorpick'
// import UseStateCountryPick from './hooks/useState/usestatecountrypick'
// import UsestateLightBulb from './hooks/useState/useStatelight'
// import FAQ from './hooks/useState/FAQ'
// import DisplayColor from './hooks/useState/DisplayColor'
import TodoApp from './hooks/useState/TodoApp'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       {/* <Increment/> */}
       {/* <UseStateColorPick/> */}
       {/* <UseStateCountryPick/> */}
       {/* <UsestateLightBulb/> */}
       {/* <FAQ/> */}
       {/* <DisplayColor/> */}
       <TodoApp/>
       
    </>
  )
}

export default App
