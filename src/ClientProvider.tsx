'use client'
import { SessionProvider } from "next-auth/react";
import UserProvider from "./context/UserContext";

const ClientProvider = ({ children }: { children: React.ReactNode }) => {
    return (
        <SessionProvider>
            <UserProvider>
                {children}
            </UserProvider>
        </SessionProvider>
    );
};

export default ClientProvider;