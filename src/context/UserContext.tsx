'use client'
import { useSession } from 'next-auth/react';
import React, { createContext, useEffect, useState } from 'react'

interface User {
    name?: string | null
    email?: string | null
    image?: string | null
    [key: string]: any
}

interface UserContextType {
    user: User | null
    setUser: React.Dispatch<React.SetStateAction<User | null>>
}

export const userDataContext = createContext<UserContextType | null>(null)

export default function UserProvider({ children }: { children: React.ReactNode }) {
    const { data: session } = useSession()
    const [user, setUser] = useState<User | null>(null)

    useEffect(() => {
        if (session?.user) {
            setUser(session.user)
        }
    }, [session])

    return (
        <userDataContext.Provider value={{ user, setUser }}>
            {children}
        </userDataContext.Provider>
    )
}
