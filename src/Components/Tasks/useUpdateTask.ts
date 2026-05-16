import { create } from "zustand";
type Store = {
    updateTaskName : string,
    toggleTaskContainer : boolean,
    setUpdateTaskName : (incomingTask : string) => void,
    setToggleTaskContainer : (incomingToggleTaskContainer : boolean) => void

}

export const useUpdateTask = create<Store>((set)=>{
    return{
        updateTaskName : '',
        toggleTaskContainer : false,
        setUpdateTaskName : (incomingTask : string)=>{
            set({
                updateTaskName : incomingTask
            })
        },
        setToggleTaskContainer : (incomingToggleTaskContainer : boolean)=>{
            set({
                toggleTaskContainer : incomingToggleTaskContainer
            })
        }
    }
})