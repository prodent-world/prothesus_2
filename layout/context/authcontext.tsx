import { ChildContainerProps } from "@/types";
import { AuthContextProps } from "@/types/layout";
import { createClient } from "@/utils/supabase/client";
import { AuthSession, User } from "@supabase/supabase-js";
import router from "next/router";
import { useContext, createContext, useState, useEffect } from "react";

const AuthContext = createContext({} as AuthContextProps);

const AuthProvider = ({ children }: ChildContainerProps) => {
    const supabase = createClient()    
    const [user, setUser] = useState<User | null>(null);
    const [session, setSession] = useState<AuthSession | null>(null);
    const loginAction = async (credentials: { username: string, password: string }) => {
        try {

            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(credentials)
            });
            if (!response.ok) {
                throw new Error('Failed to authenticate user');
            };
            const data = await response.json();
            console.log(data)
            if (data?.user) {
                router.push('/app');
            } else {
                throw new Error('Failed to authenticate user');
            }
        } catch (err) {
            throw new Error('Failed to authenticate user');
        }

    };

    const logOut = () => {
        setUser(null);
        setSession(null);
        router.push("/login");
    };
    useEffect(() => {
        const getSession = async () => {
            const { data, error } = await supabase.auth.getUser()
            if (data.user) {
                // setSession(data.session)
                setUser(data.user)
                console.log("AuthContext : ", data.user)
            }
        }
        getSession()
    }, [supabase.auth])
    return (
        <AuthContext.Provider value={{ session, user, loginAction, logOut }}>
            {children}
        </AuthContext.Provider>
    );

};

export default AuthProvider;

export const useAuth = () => {
    return useContext(AuthContext);
};