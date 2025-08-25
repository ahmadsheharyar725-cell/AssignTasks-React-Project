import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import MyNavBar from './Components/MyNavBar'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './Components/Home'
import Team from './Components/Team'
import AssignTasks from './Components/AssignTasks'
import Tasks from './Components/Tasks'

import Signup from './Components/SignUp'
import ProtectedRoute from './Components/ProtectedRoute'
import AuthForm from './Components/AuthForm'


function App() {
  return (
     <>
      <MyNavBar />
      <Routes>
       <Route path='/' element={<Home/>}/>
       <Route path='/team' element={<Team/>}/>
       <Route path='/auth' element={<AuthForm/>}/>
     
     
       <Route path='/tasks' element={<ProtectedRoute><Tasks/></ProtectedRoute>}/>
       <Route path='/assign-task' element={<ProtectedRoute><AssignTasks/></ProtectedRoute>}/>
             </Routes>
    </>
  )
}

export default App
