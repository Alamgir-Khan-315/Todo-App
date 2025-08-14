import React, { useState } from "react";

export default function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const addTask = () => {
    if (input.trim() === "") return;
    setTasks([...tasks, { text: input, completed: false }]);
    setInput("");
  };

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 p-4">
      <div className="bg-gray-800 bg-opacity-50 rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-700 backdrop-blur-md w-full max-w-md">
        <h1 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500 mb-2 text-center">
          To-Do List
        </h1>

        <p className="text-gray-400 text-center mb-6">
          Total: <span className="text-blue-400">{totalTasks}</span> | Completed:{" "}
          <span className="text-green-400">{completedTasks}</span>
        </p>

        {/* Input Section */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a new task..."
            className="flex-grow px-4 py-2 rounded-lg border border-gray-700 bg-gray-900 bg-opacity-50 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={addTask}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold shadow-lg hover:shadow-blue-500/30 transition-all"
          >
            +
          </button>
        </div>

        {/* Task List */}
        <ul className="space-y-3">
          {tasks.map((task, index) => (
            <li
              key={index}
              className={`flex items-center justify-between rounded-lg px-4 py-2 border shadow-md transition-all duration-300
                ${
                  task.completed
                    ? "border-green-500 bg-green-900/30 shadow-green-500/20"
                    : "border-gray-700 bg-gray-900/50 hover:border-purple-500"
                }`}
            >
              <div
                onClick={() => toggleTask(index)}
                className="flex items-center gap-2 flex-grow cursor-pointer"
              >
                {task.completed ? (
                  <span className="text-green-400">✔</span>
                ) : (
                  <span className="text-gray-500">○</span>
                )}
                <span
                  className={`transition-all duration-300 ${
                    task.completed
                      ? "line-through text-green-300 opacity-70"
                      : "text-white"
                  }`}
                >
                  {task.text}
                </span>
              </div>
              <button
                onClick={() => deleteTask(index)}
                className="ml-4 text-red-400 hover:text-red-500"
              >
                ✖
              </button>
            </li>
          ))}
          {tasks.length === 0 && (
            <p className="text-gray-400 text-center">
              No tasks yet. Add one above!
            </p>
          )}
        </ul>
      </div>
    </div>
  );
}

