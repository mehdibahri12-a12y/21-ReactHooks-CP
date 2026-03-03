import { createContext, useEffect, useContext, useState } from 'react'
import { getUser, addUser } from '../api/userApi.js'


const authContext = createContext()

const AuthContextProvider = ({ children }) => {

    const [authState, setAuthState] = useState(() => {
            const saved = localStorage.getItem('authUser')
            return saved ? JSON.parse(saved) : null
    })

    useEffect(() => {
        localStorage.setItem('authUser', JSON.stringify(authState))
    }, [authState])

    const login = async (username, password) => {
        try {
            const user = await getUser(username, password)
            if (user) {
                setAuthState(user)
                return user
            }
        } catch (err) {
            console.error("Login failed:", err)
            throw 'Login failed'
        }
    }

    const register = async (user) => {
        try {
            await addUser(user)
        } catch (err) {
            console.error("Registration failed:", err)
            throw 'Registration failed'
        }
    }

    const logout = () => {
        setAuthState(null)
    }


    return (
        <authContext.Provider value={{ authState, login, register, logout }}>
            {children}
        </authContext.Provider>
    )
}

export default AuthContextProvider

// custom hook
function useAuthContext() {
    return useContext(authContext)
}
export { useAuthContext }