import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color,setcolor] = useState("olive")
  const ChangeColor = (color) => {
    setcolor(color);
  }
 
  return (
    <>
      <div className='w-full h-screen duration-200'style={{backgroundColor: color}}>
      <h1 className='mb-10'>Background Changer</h1>
      <div className='bg-white px-3 py-2 rounded-2xl'>
      <button style={{backgroundColor: "red"}} onClick={() => ChangeColor("red")}>Red</button>&nbsp;
      <button style={{backgroundColor: "green"}}onClick={()=>ChangeColor("green")}>Green</button>&nbsp;
      <button style={{backgroundColor: "blue"}}onClick={()=>ChangeColor("blue")}>Blue</button>&nbsp;
      <button style={{backgroundColor: "purple"}}onClick={()=>ChangeColor("purple")}>Purple</button>&nbsp;
      <button style={{backgroundColor: "orange"}}onClick={()=>ChangeColor("orange")}>Orange</button>&nbsp;
      <button style={{backgroundColor: "yellow"}}onClick={()=>ChangeColor("yellow")}>Yellow</button>&nbsp;
          <button style={{ backgroundColor: "pink" }} onClick={() => ChangeColor("pink")}>Pink</button>
          <button className='bg-black' onClick={()=>ChangeColor("black")}>black</button>
        </div>
        </div>
    </>
  )
}

export default App
