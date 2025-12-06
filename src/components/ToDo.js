import React, { useState, useEffect } from 'react'

function ToDo() {

  const [task, setTask] = useState([]); // array to store tasks
  const [input, setInput] = useState(''); //input value
  const [isEditing, setIsEditing] = useState(false); // editing state
  const [currentIndex, setCurrentIndex] = useState(null); // current index for editing

  //load tasks from local storage
  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem('tasks')); 
    if (storedTasks){
      setTask(storedTasks);
    }
  }, []);

  //run when task changes
  useEffect (() => {
    localStorage.setItem('tasks', JSON.stringify(task));
  }, [task]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (input.trim() !== '') {
      //setTask([...task, input]);
      if (isEditing) {
        const updatedTasks = [...task];
        updatedTasks[currentIndex] = input;
        setTask(updatedTasks);
        setIsEditing(false);
        setCurrentIndex(null);
      } else {
        setTask([...task, input]);
      }
      //clear input 
      setInput('');
    }
  }
  const handleDelete = (index) => {
    const updatedTasks = [...task];
    updatedTasks.splice(index, 1);
    setTask(updatedTasks);
  };

  const handleEdit = (index) => {
    setInput(task[index]);
    setIsEditing(true);
    setCurrentIndex(index);
  };
  return (
    <>
      <div className="row d-flex justify-content-center mt-5">
        <div className="col-3 col-sm-8 col-md-6 col-lg-4">
          <div class="card">
            <h5 class="card-header">To-Do List</h5>
            <div class="card-body">
              <div class="input-group mb-3">
                <input
                  type='text'
                  class="form-control"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Add a new task" />
                <button
                  className={`btn ${isEditing ? 'btn-outline-success' : 'btn-outline-primary'}`}
                  type="button"
                  onClick={handleAddTask}
                >
                  {isEditing ? 'Update' : 'Add'}
                </button>
              </div>

              {/* Render tasks */}
              <ul className="list-group mb-3">
                {task.map((task, index) => (
                  <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                    <span>{task}</span>
                    <div className="mt-2 mt-sm-0">
                      <button
                        className="btn btn-sm btn-outline-success me-2"
                        onClick={() => handleEdit(index)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(index)}
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <a href="#" class="btn btn-info w-100">Export to Excel</a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ToDo
