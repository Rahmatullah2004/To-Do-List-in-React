import React, { useState } from "react";

const ToDoList = ({ toDo, markAsCompleted, deleteToDo, editToDo }) => {
  let [isEdit, setIsEdit] = useState(false);
  const [newContent, setNewContent] = useState("");

  function makeEditable(todo) {
    setNewContent(todo.content);
    setIsEdit(true);
  }
  function completing(todo) {
    markAsCompleted(todo.id);
  }

  return (
    <div className="mb-3 text-xl w-full flex flex-col justify-center items-center gap-1">
      <div className="flex gap-2">
        <p className={toDo.isCompleted ? "line-through" : ""}>{toDo.content}</p>
        <input
          className="w-8"
          type="checkbox"
          checked={toDo.isCompleted}
          onChange={() => completing(toDo)}
        />
        <button
          onClick={() => deleteToDo(toDo.id)}
          className="border bg-gray-300 px-3 py-0 rounded-md"
        >
          ❌
        </button>
        <button
          onClick={() => makeEditable(toDo)}
          className="border bg-gray-300 px-3 py-0 rounded-md"
        >
          ✏️
        </button>
      </div>
      <h3>
        <span className="font-bold">Created At:</span> {toDo.createdAt}
      </h3>
      {isEdit == true ? (
        <div className="w-3/4 flex flex-col gap-2">
          <input
            className="border h-12 border w-full rounded-lg text-xl p-2"
            type="text"
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
          />{" "}
          <button
            onClick={() => {
              editToDo(toDo.id, newContent);
              setIsEdit(false);
            }}
            className="border text-lg mb-4 w-full bg-green-300 py-2 rounded-lg hover:bg-green-400 hover:cursor-pointer transition-all duration-300 ease-in-out"
          >
            save
          </button>
        </div>
      ) : (
        ""
      )}
      <hr className="w-full border-gray-300" />
    </div>
  );
};

export default ToDoList;
