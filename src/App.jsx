import { useEffect, useState } from 'react'

import './App.css'

function App() {
  console.log(import.meta.env.VITE_REDIRECT_URL);


useEffect(() => {
  window.location.replace(import.meta.env.VITE_REDIRECT_URL);
}, []);

  return (
    <>
     
    </>
  )
}

export default App
