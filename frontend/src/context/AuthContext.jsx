import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for existing session
        const storedUser = localStorage.getItem('swaad_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (userData, token) => {
        setUser(userData);
        localStorage.setItem('swaad_user', JSON.stringify(userData));
        if (token) {
            localStorage.setItem('swaad_token', token);
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('swaad_user');
        localStorage.removeItem('swaad_token');
    };

    // Dummy login for testing
    const dummyLogin = (role) => {
        const mockUser = {
            _id: '123',
            name: 'Test User',
            email: 'test@example.com',
            role: role,
        };
        login(mockUser);
    };

    const value = {
        user,
        loading,
        login,
        logout,
        dummyLogin,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
