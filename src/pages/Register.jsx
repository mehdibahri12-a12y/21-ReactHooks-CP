import { useRef, useState } from "react"
import { Link, useNavigate } from "react-router"
import { addUser } from "../api/userApi"



const Register = () => {

  const usernameRef = useRef()
  const passwordRef = useRef()
  const [err, setErr] = useState('')
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()
    setErr('')
    const newUser = {
      username: usernameRef.current.value,
      password: passwordRef.current.value
    }
    if (!usernameRef.current.value || !passwordRef.current.value) {
      setErr('Please fill in all fields')
      return
    }
    try {
      const user = await addUser(newUser)
      if (user) navigate('/login')
    } catch (err) {
      setErr(err.message)
    }
  }



  return (
    <div className="min-h-screen bg-linear-to-br from-black via-gray-900 to-black flex items-center justify-center px-6">
      <div className="w-full max-w-lg">

        {/* Glow backdrop */}
        <div className="relative rounded-3xl bg-white/95 p-10 shadow-2xl">

          {/* Accent line */}
          <div className="absolute -top-1 left-12 h-1 w-32 rounded-full bg-gray-900" />

          {/* Header */}
          <h1 className="mb-2 text-4xl font-extrabold tracking-tight text-gray-900">
            Create account
          </h1>
          <p className="mb-10 text-sm text-gray-500">
            Join the cinematic archive 🎥
          </p>

          {/* Form */}
          <form className="space-y-6">
            <input
              ref={usernameRef}
              type="text"
              placeholder="Username"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-5 py-4 text-sm text-gray-900 placeholder-gray-400 transition focus:border-gray-900 focus:bg-white focus:outline-none"
            />

            <input
              ref={passwordRef}
              type="password"
              placeholder="Password"
              className="w-full rounded-xl border border-gray-200 bg-gray-50 px-5 py-4 text-sm text-gray-900 placeholder-gray-400 transition focus:border-gray-900 focus:bg-white focus:outline-none"
            />

            {err && <p className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-700">{err}</p>}

            <input
              onClick={handleRegister}
              type="submit"
              value="Create account"
              className="mt-4 w-full cursor-pointer rounded-full bg-gray-900 py-4 text-sm font-semibold tracking-wide text-white transition hover:bg-gray-800"
            />
          </form>

          {/* Footer */}
          <p className="mt-8 text-center text-xs text-gray-400">
            Already a member?{" "}
            <Link
              to="/login"
              className="font-medium text-gray-700 underline underline-offset-4 hover:text-gray-900"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>

  )
}

export default Register