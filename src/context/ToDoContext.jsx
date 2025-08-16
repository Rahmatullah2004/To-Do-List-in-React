import { createContext, useContext, useEffect, useState } from "react";

const ToDoListContext = createContext();
const ToDoContext = ({ children }) => {
  const [toDo, setToDo] = useState([]);
  useEffect(() => {
    const test = JSON.parse(localStorage.getItem("todo"));
    if (!test) {
      localStorage.setItem("todo", JSON.stringify([]));
    } else {
      setToDo(test);
    }
    console.log(toDo);
  }, []);

  const [searchTerm, setSearchTerm] = useState("");

  const filteredToDo = searchTerm
    ? toDo.filter((to) =>
        to.content.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : toDo;

  const addNewTask = (todo) => {
    const newTodo = JSON.parse(localStorage.getItem("todo"));
    newTodo.push(todo);
    localStorage.setItem("todo", JSON.stringify(newTodo));
    setToDo([...toDo, todo]);
  };

  function editToDo(id, newContent) {
    const editedToDo = toDo.map((to) => {
      if (id == to.id) {
        let targetTodo = { ...to, content: newContent };
        return targetTodo;
      } else {
        return to;
      }
    });
    localStorage.setItem("todo", JSON.stringify(editedToDo));
    setToDo(editedToDo);
  }

  const deleteToDo = (id) => {
    const deletedToDo = toDo.filter((to) => to.id !== id);
    localStorage.setItem("todo", JSON.stringify(deletedToDo));
    setToDo(deletedToDo);
  };

  const markAsCompleted = (id) => {
    console.log(id);
    const isCompletToDo = toDo.map((to) => {
      if (id == to.id) {
        return { ...to, isCompleted: !to.isCompleted };
      } else {
        return to;
      }
    });
    localStorage.setItem("todo", JSON.stringify(isCompletToDo));
    setToDo(isCompletToDo);
  };

  return (
    <ToDoListContext.Provider
      value={{
        toDo: filteredToDo,
        addNewTask,
        setSearchTerm,
        editToDo,
        deleteToDo,
        markAsCompleted,
      }}
    >
      {children}
    </ToDoListContext.Provider>
  );
};
export default ToDoContext;

export const useContextTo = () => {
  return useContext(ToDoListContext);
};
