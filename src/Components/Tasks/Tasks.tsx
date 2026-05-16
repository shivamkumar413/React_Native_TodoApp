import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { CheckIcon, PenIcon, Trash2Icon } from 'lucide-react-native'
import { useUpdateTask } from './useUpdateTask'
import { useTaskStore } from '@/Stores/useTaskStore'
import { Checkbox } from 'expo-checkbox';

type Props = {
    taskName : string,
    index? : number
}

export default function Tasks({taskName,index} : Props) {
    
    const [updateTaskName,setUpdateTaskName] = useState<string>(taskName)
    const [toggleTaskContainer,setToggleTaskContainer] = useState<boolean>(false)
    const {taskArray,setTaskArray } = useTaskStore()
    const [isChecked, setChecked] = useState(false);

    function handleEditPress(){
        setToggleTaskContainer(!toggleTaskContainer)
    }

    function handleSavePress(){
        setTaskArray(
            taskArray.map((item,idx)=>{
                if(idx === index) return updateTaskName;
                else return item
            })
        )
        setToggleTaskContainer(!toggleTaskContainer)
    }

    function handleDeletePress(){
        setTaskArray(
            taskArray.filter((_,idx) => idx  !== index)
        )
    }

    

  return (
    <ScrollView
        style={{marginLeft : 5, marginRight : 15}}
        contentContainerStyle={{display : 'flex',flexDirection : 'row',alignItems : 'center'}}
    >
    <View
        style={styles.container}
    >
        <View style={styles.taskContainer}>
            {
                toggleTaskContainer ? 
                    <TextInput 
                        style={styles.taskContainer}
                        value={updateTaskName}
                        onChangeText={setUpdateTaskName}
                    />
                :
                <Text 
                    style={[
                        styles.task,
                        isChecked && styles.taskDoneContaine
                    ]}
                >
                    {taskName}
                </Text>
            }
            
        </View>
        <View style={styles.btnContainer}>
            <View 
                
            >
                {
                    toggleTaskContainer ? 
                        <Pressable 
                          disabled={isChecked}
                          onPress={handleSavePress} 
                          style={styles.checkIcon} 
                        >
                            <CheckIcon 
                                size={15}
                            />
                        </Pressable>
                    : 
                        <Pressable
                            disabled={isChecked}
                            style={{ borderColor : 'black', borderRadius : 1, }}
                            onPress={handleEditPress}
                        >
                            <PenIcon 
                                size={22}
                            />
                        </Pressable>
                }
                
            </View>

            <Pressable
                disabled={isChecked}
                onPress={handleDeletePress}
            >
                <Trash2Icon 
                    style={styles.deleteIcon}
                    size={22}
                />
            </Pressable>
        </View>
        
        
    </View>
    <Checkbox value={isChecked} onValueChange={setChecked}/>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
    container : {
        marginHorizontal : 8,
        marginTop : 6,
        flex : 1,
        paddingVertical : 8,
        borderWidth : 1,
        borderColor : '#888888',
        flexDirection : 'row',
        alignItems : 'center',
        borderRadius : 15,
        justifyContent : 'space-between'
    },
    taskDoneContaine : {
        textDecorationLine: 'line-through'
    },
    taskContainer : {
        flex : 1,
        marginHorizontal : 10,
    },
    btnContainer : {
        display : 'flex',
        flexDirection : 'row',
        alignItems : 'center',
        gap : 10,
        marginHorizontal : 10,
    },
    deleteIcon : {
        backgroundColor : "#FCA5A5",
        borderRadius : 3,
        padding : 15,
    },
    task : {
        fontSize : 15,
        fontWeight : 'normal'
    },
    checkIcon : {
        backgroundColor : "#6EE7B7",
        padding : 10,
        borderRadius : 10
    },

})