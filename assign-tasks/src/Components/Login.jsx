import React, { useContext, useState } from 'react'
import { AuthContext } from '../Context/AuthContext'
import { useNavigate } from 'react-router-dom';

const Login=()=>{
    const{login,currentUser}=useContext(AuthContext);
    const[email,setEmail]=useState('');
    const[password,setPassword]=useState('');
    const navigate=useNavigate();

    if(currentUser){
        navigate("/");
    }
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            await login(email,password);
            navigate("/");
        }catch(err){
            alert(err.message);
        }
    }
    return(<>
     <form onSubmit={handleSubmit}>
      <input 
        type="email" 
        placeholder="Email" 
        value={email} 
        onChange={e => setEmail(e.target.value)} 
        required 
      />
      <input 
        type="password" 
        placeholder="Password" 
        value={password} 
        onChange={e => setPassword(e.target.value)} 
        required 
      />
      <button type="submit">Login</button>
    </form>
    
    
    </>)
}
export default Login;