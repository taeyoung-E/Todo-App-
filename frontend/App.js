/**
 * "StAuth10244: I Taeyoung Hwang, 000855719 certify that this material is my original work. 
 *  No other person's work has been used without due acknowledgement. I have not made my work available to anyone else."
 */

import React, {useState, useEffect} from 'react';
import { 
  StyleSheet, 
  Text, 
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';

const SERVER = 'http://localhost:3001';

export default function App() {
  const[todoList,setTodoList] = useState([]);
  const[inputText, setInputText] = useState('');
  const[editingIndex, setEditingIndex] = useState(null); //Remembers which index it's editing

  const initialLoad = async () =>{ //Function to call when initially loading the application
    try{
      const response = await fetch(`${SERVER}/load`);
      const data = await response.json();
      setTodoList(data);
    }catch(error){
      console.error('Failed to load data', error);
    }
  };


  useEffect(()=>{ // Displays empty data when the application load initially
    initialLoad();
  },[]);


  /**
   * These are for backend requests
   */
  const saveLogic = async() =>{ //For save
    try{
      await fetch(`${SERVER}/save`,{
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(todoList),
      });
    }catch(err){
      console.error('Data save failed', err);
    }
  }

  const restoreLogic = () =>{ //For restore
    setEditingIndex(null);
    setInputText('');
    initialLoad();
  };

  const clearLogic = async () => {
    try{
      await fetch(`${SERVER}/clear`);
      setTodoList([]);
      setEditingIndex(null);
      setInputText('');
    }catch(err){
      console.error('Failed to clear data', err);
    }
  };

  /**
   * Done locally without sending request
   */
  const addLogic = () => {
    setTodoList([...todoList,inputText]);
    setInputText('');
  }

  const selectIndex = (index) =>{
    setEditingIndex(index);
    setInputText(todoList[index]); //Shows the original task 
  };

  const editLogic = () =>{
    const copy = [...todoList];
    copy[editingIndex] = inputText;
    setTodoList(copy);
    setEditingIndex(null); 
    setInputText('');
  };

  
  const deleteLogic = (index) => {
    const copy = [...todoList];
    copy.splice(index,1);
    setTodoList(copy);
  };




  return ( //Style for mobile 
    <View style={styles.container}>
      <Text style={styles.title}>TODO List</Text>

      <View style={styles.topButtonRow}>
        <TouchableOpacity style={styles.topButton} onPress={saveLogic}>
          <Text style={styles.topButtonText}>Save</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.topButton} onPress={restoreLogic}>
          <Text style={styles.topButtonText}>Restore</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.topButton, styles.clearButton]}
          onPress={clearLogic}
        >
          <Text style={styles.topButtonText}>Clear</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter a task..."
          value={inputText}
          onChangeText={setInputText}
        />
        <TouchableOpacity
          style={styles.addButton}
          onPress={editingIndex === null ? addLogic : editLogic}
        >
          <Text style={styles.addButtonText}>
            {editingIndex === null ? 'Add' : 'Edit'} 
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todoList}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.todoItem}>
            <Text style={styles.todoText}>{item}</Text>
            <View style={styles.iconRow}>
              <TouchableOpacity
                style={styles.iconButton}
                onPress={() => selectIndex(index)}
              >
                <Text style={styles.iconText}>✏️</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.iconButton}
                onPress={() => deleteLogic(index)}
              >
                <Text style={styles.iconText}>✕</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  topButtonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  topButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 8,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  clearButton: {
    backgroundColor: '#FF3B30',
  },
  topButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#34C759',
    justifyContent: 'center',
    paddingHorizontal: 20,
    borderRadius: 8,
    marginLeft: 8,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  todoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#eee',
  },
  todoText: {
    fontSize: 16,
    flex: 1,
  },
  iconRow: {
    flexDirection: 'row',
  },
  iconButton: {
    marginLeft: 12,
    padding: 4,
  },
  iconText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

