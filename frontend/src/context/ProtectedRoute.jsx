import React from 'react'
import { useAuth } from './AuthContext';
import { Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export const ProtectedRoute = ({children, AllowRole}) => {
    const { user, loading } = useAuth();
  
    if(loading){
        return <div></div>
    }

    if(!user){
        return (
            <Navigate to="/login" />
        )
    }
    
    if(AllowRole && !AllowRole.includes(user.role)){
        return (
            <div>Admin Only</div>
        )
    }

    return children;
}
