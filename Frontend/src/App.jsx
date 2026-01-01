import './style/App.css'
import './style/nav.css'
import Navbar from './components/Navbar'
import { Routes, Route } from "react-router-dom"
import AddTask from './components/AddTask'
import DisplayTask from './components/DisplayTask'
import UpdateTask from './components/UpdateTask'
import Login from './components/Login'
import Signup from './components/SignUp'
import Protected from './components/Protected'

function App() {

  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Protected><DisplayTask /></Protected>} />
        <Route path='/add' element={<Protected><AddTask /></Protected>} />
        <Route path='/update/:id' element={<Protected><UpdateTask /></Protected>} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />

      </Routes>

    </>
  )
}

export default App
