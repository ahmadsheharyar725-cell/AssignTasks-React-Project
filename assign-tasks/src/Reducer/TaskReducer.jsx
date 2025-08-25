

export const initialTaskState={
    tasks:[]
}
export const TaskReducer=(state,action)=>{
    switch(action.type){
        case "ADD_TASK":
            return{
                ...state,
                tasks:[...state.tasks,{
                    id:Date.now(),
                    title:action.payload.title,
                    status:action.payload.status,
                    assignedUser:action.payload.assignedUser
                }]
            };
            case "DELETE":
                return{
                    ...state,
                    tasks:state.tasks.filter((task)=>task.id!==action.payload)
                };
                case "EDIT_TASK":
                    return{
                        ...state,
                        tasks:state.tasks.map((task)=> task.id===action.payload.id?{...task,...action.payload}:task)
                    };
            default :
            return state;
    }
}