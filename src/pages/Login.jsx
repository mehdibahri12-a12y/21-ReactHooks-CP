import { useRef, useState } from "react"
import { useAuthContext } from "../utilities/AuthContext"
import { useNavigate } from "react-router"
import { Link } from "react-router"


const Login = () => {

    const usernameRef = useRef()
    const passwordRef = useRef()
    const [err, setErr] = useState('')
    const navigate = useNavigate()

    const { login } = useAuthContext()

    const handleLogin = async (e) => {
        e.preventDefault()
        setErr('')
        if (!usernameRef.current.value || !passwordRef.current.value) {
            setErr('Please fill in all fields')
            return
        }
        const user = await login(usernameRef.current.value, passwordRef.current.value)
        if (user) {
            navigate('/')
        } else {
            setErr('Invalid username or password')
        }
    }



    return (
        <div className="min-h-screen bg-linear-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center px-6">
            <div className="w-full max-w-lg">

                {/* Card */}
                <div className="relative rounded-3xl bg-white/95 p-10 shadow-2xl">

                    {/* Accent */}
                    <div className="absolute -top-1 left-12 h-1 w-32 rounded-full bg-gray-900" />

                    {/* Header */}
                    <h1 className="mb-2 text-4xl font-extrabold tracking-tight text-gray-900">
                        Welcome back
                    </h1>
                    <p className="mb-8 text-sm text-gray-500">
                        Sign in to continue your cinematic journey 📽️🎞️
                    </p>

                    {/* Form */}
                    <form className="space-y-6">
                        <input
                            ref={usernameRef}
                            type="text"
                            placeholder="Username"
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-5 py-4 text-sm text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:bg-white focus:outline-none transition"
                        />

                        <input
                            ref={passwordRef}
                            type="password"
                            placeholder="Password"
                            className="w-full rounded-xl border border-gray-200 bg-gray-50 px-5 py-4 text-sm text-gray-900 placeholder-gray-400 focus:border-gray-900 focus:bg-white focus:outline-none transition"
                        />

                        {err && <p className="rounded-lg bg-red-50 px-4 py-2 text-sm font-medium text-red-700">{err}</p>}

                        <input
                            onClick={handleLogin}
                            type="submit"
                            value="Login"
                            className="w-full cursor-pointer rounded-full bg-gray-900 py-4 text-sm font-semibold tracking-wide text-white transition hover:bg-gray-800"
                        />
                    </form>

                    {/* Footer */}
                    <p className="mt-8 text-center text-xs text-gray-400">
                        No account?{" "}
                        <Link
                            to="/register"
                            className="font-medium text-gray-700 underline underline-offset-4 hover:text-gray-900"
                        >
                            Sign up
                        </Link>
                    </p>
                    <p className="mt-6 text-center text-xs text-gray-400">
                        Restricted access • Curator mode
                    </p>
                </div>
            </div>
        </div>

    )
}

export default Login