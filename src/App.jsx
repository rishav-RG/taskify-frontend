import { Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

import Home from './components/Home.jsx'
import Login from './components/Login.jsx'
import Signup from './components/Signup.jsx'
import PageNotFound from './components/PageNotFound.jsx'

function App() {



  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* defining a universal route (for any random route by mistake) */}
        {/* its order doesnt matter , even if defined at top , if no routes match then below will be rendered */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>

    </>
  )
}

export default App
