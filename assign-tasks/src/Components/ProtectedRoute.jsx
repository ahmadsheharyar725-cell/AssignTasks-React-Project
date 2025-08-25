import React, { useContext } from 'react'
import { AuthContext } from '../Context/AuthContext'
import { Navigate } from 'react-router-dom';

const ProtectedRoute=({children})=>{
    const{currentUser}=useContext(AuthContext);
    if(!currentUser){
        return<Navigate to="/auth"/>;
    }
    return children;
}
export default ProtectedRoute;