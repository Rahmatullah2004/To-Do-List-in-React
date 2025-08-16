import React, { useState } from "react";
import ToDoList from "./ToDoList";
import { useContextTo } from "../context/ToDoContext";

const ToDo = () => {
  const [addTodo, setAddTodo] = useState("");

  const {
    toDo,
    addNewTask,
    setSearchTerm,
    editToDo,
    deleteToDo,
    markAsCompleted,
  } = useContextTo();
  const AddList = () => {
    const newTask = {
      id: toDo.length > 0 ? toDo[toDo.length - 1].id + 1 : 1,
      content: addTodo,
      isCompleted: false,
      createdAt: new Date().toDateString(),
    };
    addNewTask(newTask);
    setAddTodo("");
  };

  const searchTask = (e) => {
    setSearchTerm(e.target.value);
  };
  return (
    <div>
      <div className="max-w-full border mx-10 my-10 p-6 flex flex-col justify-center items-center rounded-lg shadow shadow-lg ">
        <h1 className="text-3xl mb-6 font-bold">List of Tasks</h1>
        {/* add task */}
        <div className="flex flex-col w-3/4 gap-2">
          <input
            type="text"
            className="h-12 border rounded-lg text-xl p-2"
            value={addTodo}
            onChange={(e) => setAddTodo(e.target.value)}
          />
          <button
            className={
              addTodo.length <= 0
                ? "cursor-not-allowed mb-4 border bg-indigo-300 py-2 rounded-lg text-lg"
                : "border text-lg mb-4 bg-indigo-400 py-2 rounded-lg hover:bg-indigo-500 hover:cursor-pointer transition-all duration-300 ease-in-out"
            }
            onClick={addTodo.length > 0 ? AddList : undefined}
          >
            Add New Task
          </button>
        </div>

        {/* search */}
        <div className=" w-3/4">
          <input
            type="text"
            className="border h-12 border w-full mb-5 rounded-lg text-xl p-2"
            onChange={(e) => searchTask(e)}
            placeholder="Search here"
          />
        </div>

        {/* show the List */}
        {toDo.length > 0 ? (
          toDo.map((to, index) => (
            <ToDoList
              key={index}
              toDo={to}
              editToDo={editToDo}
              deleteToDo={deleteToDo}
              markAsCompleted={markAsCompleted}
            />
          ))
        ) : (
          <span>No item in List</span>
        )}
      </div>
    </div>
  );
};

export default ToDo;
