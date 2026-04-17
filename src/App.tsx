
import * as React from 'react';
import {ThemeProvider} from "styled-components"
import './App.css';
import {AddTodo} from "./AddTodo";
import { TodoItem, type ITodoItem } from './TodoItem';
import type { Theme } from './styled'; 
import { PrimaryButton } from "./atoms/Button";

//import { Button } from "./atoms";

const THEME: Theme = {
  is_dark_theme: true,
  colors: {
    primary: "#aa3bff",
    primary_light: "rgba(170, 59, 255, 0.5)",
    secondary: "#6b6375",
    border_color: "#e5e4e7"
  }
 }


 /**
  * Styled component
  * Questions
  * Persisted storage
  * __
  * Custom hook 
  * Providers
  * __
  * API Integration and database
  */

// useEffect



// useSyncExternalStore

const STORAGE_KEY = "todos"

const initializeTodos = (): ITodoItem[] => {
  const todo = localStorage.getItem(STORAGE_KEY);

  if (todo) {
    return JSON.parse(todo) as ITodoItem[];
  }

  return [
    {
      id: "1",
      value: "Default value 1",
    },
    {
      id: "2",
      value: "Default value2",
    }
  ];
};


export function App() { 
  const [todoList, setTodoList] = React.useState<ITodoItem[]>(initializeTodos);

  React.useEffect(()=> {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todoList));
  }, [todoList]);


  /*
  * retrieve todos from local storage
  * set todos to local storage
  * update todos in local storage
  * delete todos from local storage
  */

  const handleAddTodo = (newTodo: string) => {
    setTodoList((prevState) => {
      return [
        ...prevState,
        {
          id: Date.now().toString(),  
          value: newTodo,
        }
      ]

    })
}


const handleDeleteTodo = (id: string) => {
  setTodoList((prevState) => { 
      return prevState.filter((el) => el.id !== id)
  })
}

const handleUpdateTodoValue = ({id, value}: ITodoItem) => {

  setTodoList(prevState => {
  


    return prevState.map(el => {
      if(el.id === id) {
        return {
          ...el,
          value
        }
      }



      return el;
    });
  })

}

  return (
    <ThemeProvider theme={THEME}>
    <div className="app-container">
      <section id="center">
         <AddTodo handleAddTodo={handleAddTodo} />
      </section>

      <PrimaryButton> Click me </PrimaryButton>

      <ul className="ticks">
        {todoList.map((todo) => {
            return  (
              <TodoItem  key={todo.id} todo={todo} deleteTodoItemFn={handleDeleteTodo} handleUpdateTodoValue={handleUpdateTodoValue} />
           
            )
        })}
      </ul>
  

      <div className="ticks"></div>
      <section id="spacer"></section>
    </div>
    </ThemeProvider>
  )
}

export default App
