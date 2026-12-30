import { useEffect, useState } from "react";
import * as authService from "../services/auth.service";
import type { LoginUser, RegisterUser, User } from "../models/User";

const TOKEN_KEY = "token";

export const useAuth = ()=>{
    const [token, setToken] = useState<string | null>(()=> localStorage.getItem(TOKEN_KEY));
    const [user, setUser] = useState<User | null>(null);

    useEffect(()=>{
        if(!token) return;
        authService.getMe(token).then((me)=> setUser(me))
        .catch((err)=> {
            console.error(err);
            localStorage.removeItem(TOKEN_KEY);
            setToken(null);
        })


    }, [token])

    const login = async(credentials: LoginUser)=>{
        const newToken = await authService.login(credentials);
        localStorage.setItem(TOKEN_KEY, newToken);
        setToken(newToken);
    }

    const register = async(infos: RegisterUser)=>{
        const newToken = await authService.register(infos);
        localStorage.setItem(TOKEN_KEY, newToken);
        setToken(newToken);
    }

    const logout = ()=>{
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
        setUser(null);
    }

    return {login, logout, register, token, user}

}