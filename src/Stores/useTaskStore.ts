import { create } from "zustand";

type Store = {
    task : string,
    taskArray : string[],
    setTask : (incomingTask : string) => void,
    setTaskArray : (incomingArray : string[]) => void
}



export const useTaskStore = create<Store>((set,get)=>{
    return{
        task : '',
        taskArray : [],
        setTask : (incomingTask : string)=>{
            set({
                task : incomingTask
            })
        },
        setTaskArray : (incomingArray : string[])=>{
            set({
                taskArray : incomingArray
            })
        }
    }
})