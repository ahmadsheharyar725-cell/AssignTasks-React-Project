import React, { Children, useEffect, useState } from 'react'
import { useReducer } from 'react';
import { createContext } from 'react'
import { initialTaskState, TaskReducer } from '../Reducer/TaskReducer';

export const UsersContext=createContext();

export const UserProvider=({children})=>{
    const[users,setUsers]=useState([]);

    useEffect(()=>{
        const fetchUsers=async()=>{
            try{
                const response=await fetch("https://jsonplaceholder.typicode.com/users");
                if(!response.ok){
                    throw new Error("Failed to fetch  Users !");
                }
                const data=await response.json();
                setUsers(data);
            }catch(err){
                alert("Error Fetching "+err.message);
            }
        }
        fetchUsers();
    },[]);
     const[state,dispatch]=useReducer(TaskReducer,initialTaskState);



    return(<>
    
    <UsersContext.Provider value={{users,tasks:state.tasks,dispatch}}>
        {children}
    </UsersContext.Provider>
    </>)
}