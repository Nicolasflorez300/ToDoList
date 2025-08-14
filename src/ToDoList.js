import React, { useState } from 'react';
import { style } from './ToDoCss'; // Importa tu objeto de estilos

function ToDoList() {
  const [tasks, setTasks] = useState(["Workout", "Take a walk", "Walk in the morning"]);
  const [newTask, setNewTask] = useState("");

  const handleInputChange = (e) => setNewTask(e.target.value);

  const addTask = () => {
    if (newTask.trim()) {
      setTasks(prev => [...prev, newTask.trim()]);
      setNewTask("");
    }
  };

  const deleteTask = (index) => {
    setTasks(prev => prev.filter((_, i) => i !== index));
  };

  const moveTaskUp = (index) => {
    if (index > 0) {
      setTasks(prev => {
        const updated = [...prev];
        [updated[index], updated[index - 1]] = [updated[index - 1], updated[index]];
        return updated;
      });
    }
  };

  const moveTaskDown = (index) => {
    if (index < tasks.length - 1) {
      setTasks(prev => {
        const updated = [...prev];
        [updated[index], updated[index + 1]] = [updated[index + 1], updated[index]];
        return updated;
      });
    }
  };

  return (
    <div style={style.Box} className="container">
      <div className="row">
        <div style={style.main} className="col-12">
          <div style={style.cont}>
            <h1 style={style.shadow}>To-Do-List</h1>
            <div>
              <input
                style={{ width: '300px', borderRadius: '10px' }}
                type="text"
                placeholder="Enter a task..."
                value={newTask}
                onChange={handleInputChange}
              />
              <button
                style={style.buttM}
                className="btn btn-primary"
                onClick={addTask}>
                Add
              </button>
            </div>
          </div>

          <ol style={{ padding: 0, margin: 0, listStyle: 'none' }}>
            {tasks.map((task, index) => (
              <li key={index} className="row" style={style.li}>
                <div className="col-6">
                  <span className="text">{task}</span>
                </div>
                <div className="col-6 text-end">
                  <button
                    style={{ ...style.butt, backgroundColor: '#FB2C36' }}
                    onClick={() => deleteTask(index)}>
                    Delete
                  </button>
                  <button
                    style={{ ...style.butt, backgroundColor: '#A2F4FD' }}
                    onClick={() => moveTaskUp(index)}>
                    Up
                  </button>
                  <button
                    style={{ ...style.butt, backgroundColor: 'white' }}
                    onClick={() => moveTaskDown(index)}>
                    Down
                  </button>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export default ToDoList;
