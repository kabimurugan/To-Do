import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import Landing from './pages/Landing'

function App() {

  const [users, setUsers] = useState(
    [
      {
        uname: "kabilan",
        upass: "123"
      }
    ]
  )


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Login users={users} setUsers={setUsers} />}></Route>
          <Route path='/SignUp' element={<SignUp users={users} setUsers={setUsers} />}></Route>
          <Route path='/Landing' element={<Landing />} ></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
