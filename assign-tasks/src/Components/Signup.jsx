import React, { useContext, useState } from 'react'
import { AuthContext } from '../Context/AuthContext'
import { useNavigate } from 'react-router-dom';

const Signup=()=>{
    const {signup}=useContext(AuthContext);
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
    const navigate=useNavigate();
    
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            await signup(email,password);
            navigate("/");

        }catch(err){
            alert(err.message);
        }
    }
    return(<>
    
    
    <form onSubmit={handleSubmit}>
        <input type='email' placeholder='Email' value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <input type='password' placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)}/>
            <button type='submit'>SignUp</button>
    </form>
    
    </>)
}
export default Signup;