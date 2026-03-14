import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { createBrowserRouter, createRoutesFromElements, RouterProvider, Route } from 'react-router-dom'
import Home from "./components/Home/Home.jsx";
import About from "./components/About/About.jsx";
import Github from './components/Github/Github.jsx'


const router = createBrowserRouter(
  createRoutesFromElements(
      <>
      <Route path ="/" element={<Home/>}/>
      <Route path="about" element={<About />} />
      <Route
        path='github'
        loader={async() => {
          const res = await fetch('https://api.github.com/users/Kingpranav21')
          return res.json();
        }}
        element={<Github />} />
      </>
  )
)
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
