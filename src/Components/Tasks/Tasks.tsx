import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { CheckIcon, PenIcon, Trash2Icon } from 'lucide-react-native'

type Props = {
    taskName : string,
}

export default function Tasks({taskName} : Props) {
    const [updateTaskName,setUpdateTaskName] = useState<string>(taskName)
    const [toggleTaskContainer,setToggleTaskContainer] = useState<boolean>(false)

    function handleEditPress(){
        setToggleTaskContainer(!toggleTaskContainer)
    }

  return (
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
                <Text style={styles.task}>
                    {taskName}
                </Text>
            }
            
        </View>
        <View style={styles.btnContainer}>
            <Pressable 
                
                onPress={handleEditPress}
            >
                {
                    toggleTaskContainer ? 
                        <CheckIcon 
                            style={styles.checkIcon}
                            size={22}
                        />
                    : 
                        <PenIcon 
                            size={22}
                        />
                }
                
            </Pressable>

            <Pressable

            >
                <Trash2Icon 
                    style={styles.deleteIcon}
                    size={22}
                />
            </Pressable>
        </View>
        
    </View>
  )
}

const styles = StyleSheet.create({
    container : {
        marginHorizontal : 8,
        marginTop : 6,
        flex : 1,
        paddingVertical : 6,
        backgroundColor : '#DBEAFE',
        flexDirection : 'row',
        alignItems : 'center',
        borderRadius : 10,
        justifyContent : 'space-between'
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
        borderRadius : 10,
        padding : 10,
    },
    task : {
        fontSize : 18,
        fontWeight : 'normal'
    },
    checkIcon : {
        backgroundColor : "#6EE7B7",
        padding : 10,
        borderRadius : 10
    }
})