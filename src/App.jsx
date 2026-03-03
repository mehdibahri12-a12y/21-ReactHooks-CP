import { useState } from 'react'
import './App.css'
import Movies from './pages/Movies'
import { Link, Route, Routes } from 'react-router'
import AddMovie from './pages/AddMovie'
import EditMovie from './pages/EditMovie'
import MovieDetails from './pages/MovieDetails'
import { useAuthContext } from './utilities/AuthContext.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'

function App() {

  const { authState, logout } = useAuthContext()

  return (
    <div className='relative'>
      <header className="sticky top-0 z-50 flex justify-end bg-white px-6 py-4 shadow-sm">
        {authState
          ? (
            <div className='flex flex-col'>
              <p>Welcome, {authState.username}!</p>
              <button
                onClick={logout}
                className="rounded-full border border-gray-200 bg-black px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-gray-100 hover:text-black"
              >
                Logout
              </button>
            </div>

          )
          : (
            <div className='flex flex-row gap-2'>
              <Link
                to="/login"
                className="rounded-full bg-gray-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-gray-900 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-gray-800"
              >
                Register
              </Link>
            </div>

          )}
      </header>

      <div>
        <Routes>
          <Route index element={<Movies />} />
          <Route path='/add' element={<AddMovie />} />
          <Route path='/edit/:id' element={<EditMovie />} />
          <Route path='/movie/:id' element={<MovieDetails />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
        </Routes>
      </div>
    </div>



  )
}

export default App
