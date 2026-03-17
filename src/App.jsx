import { useEffect, useState } from 'react'

import './App.css'

function App() {
  console.log(import.meta.env.VITE_REDIRECT_URL);



const handleOpen=()=>{
 window.location.replace(import.meta.env.VITE_REDIRECT_URL);
}

  return (
    <>

    <button className='openBtn' onClick={handleOpen}><h3>OPEN APK</h3></button>
     
    </>
  )
}

export default App
