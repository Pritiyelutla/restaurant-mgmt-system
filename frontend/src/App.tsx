import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import CreateRestaurant from './pages/CreateRestaurant'
import CreateOrder from './pages/CreateOrder'
import Payment from './pages/Payment'
import Restaurants from './pages/Restaurants'
import Login from './pages/Login'
import ProtectedRoute from './components/ProtectedRoute'

function App() {

  return (
    <>
      <div className='min-h-screen bg-gray-100'>
        <Routes>
          <Route path='/login' element={<Login/>} />

          <Route path='/restaurants' element={
            <ProtectedRoute>
            <>
              <Navbar />
              <Restaurants />
            </>
            </ProtectedRoute>
          }/>

          <Route path='/restaurants/create' element={
            <ProtectedRoute allowRoles={["ADMIN"]}>
            <>
            <Navbar />
            <CreateRestaurant />
            </>
            </ProtectedRoute>
        }/>

        <Route path='/order' element={
          <>
            <ProtectedRoute>
              <Navbar />
              <CreateOrder />
            </ProtectedRoute>
          </>
        }/>

        <Route path='/payment' element={
          <>
            <ProtectedRoute allowRoles={["ADMIN","MANAGER","MEMBER"]}>
              <Navbar />
              <Payment />
            </ProtectedRoute>
          </>
        }/>
        </Routes>
      </div>
    </>
  )
}


export default App
