import { createContext, useState } from 'react'

const UserContext = createContext(null);

export function UserProvider({ children }) {
    const [user, setUser] = useState(null)

    async function login(email, password) {

    }
    async function register(email, password) {

    }
    async function logout() {

    }

    return (
        <UserContext.Provider value={{ user, login, register, logout }}>
            {children}
        </UserContext.Provider>
    )
}

export {UserContext}