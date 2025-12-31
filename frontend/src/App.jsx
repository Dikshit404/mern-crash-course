import { Box } from '@chakra-ui/react'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/homePage.jsx'
import createPage from './pages/Createpages.jsx'
import Navbar from './components/Navbar.jsx'

function App() {
  
return(
 <Box minH={"100vh"}>
  <Navbar></Navbar>

  <Routes >
    <Route path='/' element={<HomePage />} />
    <Route path='/create' element={<createPage />} />
  </Routes>

 </Box>
 )
  
}

export default App
