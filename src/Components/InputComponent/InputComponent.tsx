import { FlatList, Pressable, StyleSheet, TextInput, View, Text } from 'react-native'
import React, { useState } from 'react'
import { Plus } from 'lucide-react-native'
import Tasks from '../Tasks/Tasks';
import { useTaskStore } from '@/Stores/useTaskStore'


export default function InputComponent() {

    const { task, setTask } = useTaskStore();
    const { taskArray,setTaskArray } = useTaskStore();
    function handlePress(){
        setTaskArray([...taskArray,task]);
        setTask('');
    }
  return (
    <>
    <View
        style={styles.container}
    >
        <TextInput 
          placeholder="Add a task"
          style={styles.inputBox}
          onChangeText={setTask}
          value={task}
        />
        <Pressable
            onPress={()=>handlePress()}
        >
            <Plus 
                size={30}
                style={styles.plusIcon}
            />
        </Pressable>
        
      </View>
      <FlatList 
        data={taskArray}
        keyExtractor={(task,idx)=>`${task}-${idx}`}
        renderItem={({item,index})=>{
            return(
                <Tasks taskName={item} index={index}/>
            )
        }}
      />
      </>
  )
}

const styles = StyleSheet.create({
    container : {
        display : "flex",
        flexDirection : 'row',
        justifyContent : 'center',
        alignItems : 'center'
    },
    inputBox : {
        flex : 1,
        borderWidth : 1,
        borderColor : 'black',
        borderRadius : 10,
        padding : 10,
        marginLeft : 10,
    },
    plusIcon : {
        marginHorizontal : 10,
        borderRadius : 50,
        backgroundColor : '#3B82F6',
        padding : 18
    }
})