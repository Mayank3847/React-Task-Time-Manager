import React, { useState } from "react";
import "./TodoItem.css";

function TodoItem({ task, index, toggleComplete, deleteTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(task.text);
  const [editedStartDate, setEditedStartDate] = useState(task.startDate);
  const [editedTime, setEditedTime] = useState(task.time);
  const [editedDuration, setEditedDuration] = useState(task.duration);

  const formatDateTime = (date) => {
    try {
      const d = new Date(date);
      return d.toLocaleString();
    } catch {
      return "";
    }
  };

  const handleEdit = () => {
    const updatedTask = {
      ...task,
      text: editedText,
      startDate: editedStartDate,
      time: editedTime,
      duration: editedDuration
    };
    editTask(index, updatedTask);
    setIsEditing(false);
  };

  return (
    <li className="todo-item">
      {isEditing ? (
        <div className="edit-form">
          <textarea
            className="task-textarea"
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
          />
          <input
            type="date"
            className="date-input"
            value={editedStartDate}
            onChange={(e) => setEditedStartDate(e.target.value)}
          />
          <input
            type="time"
            className="time-input"
            value={editedTime}
            onChange={(e) => setEditedTime(e.target.value)}
          />
          <input
            type="number"
            className="duration-input"
            value={editedDuration}
            onChange={(e) => setEditedDuration(e.target.value)}
          />
          <button onClick={handleEdit}>Save</button>
          <button onClick={() => setIsEditing(false)}>Cancel</button>
        </div>
      ) : (
        <>
          <div className="task-content">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleComplete(index)}
            />
            <div className="task-text">
              <span className={task.completed ? "completed" : ""}>
                {task.text}
              </span>
              {(task.startDate || task.duration) && (
                <div className="task-meta">
                  {task.startDate && (
                    <small>Start: {formatDateTime(task.startDate)}</small>
                  )}
                  {task.duration && (
                    <small> | Duration: {task.duration} min</small>
                  )}
                </div>
              )}
            </div>
          </div>
          <div className="task-actions">
            <button 
              className="edit-btn" 
              onClick={() => setIsEditing(true)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z" />
                <path d="M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z" />
              </svg>
            </button>
            <button 
              className="delete-btn" 
              onClick={() => deleteTask(index)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="" className="size-6">
                <path fillRule="evenodd" 
                d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z"
                 clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </>
      )}
    </li>
  );
}

export default TodoItem;