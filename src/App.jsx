import React from 'react'
import { Button } from "@/components/ui/button"
import { Route, Routes, Link } from 'react-router-dom'
import Home from './pages/Home'
import Important from './pages/Important'
import Error from './pages/Error'
import Navbar from './components/Navbar'
import Previous from './pages/Previous'
import { SignedOut, SignedIn } from '@clerk/clerk-react';
import { Import } from 'lucide-react'


function App() {
  return (
    <>
    

<SignedOut>
  <Home/>
</SignedOut>
   
<SignedIn>
  <Navbar/>
<Important/>
</SignedIn>

    <Routes>
      <Route path='/' element={<SignedOut/>} />
      <Route path='/previous' element={<Previous/>} />
      <Route path='/important' element={<Important/>} />
      <Route path='*' element={<Error/>} />
    </Routes>
    </>
  )
}

export default App
