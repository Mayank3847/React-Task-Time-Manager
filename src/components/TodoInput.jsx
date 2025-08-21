import React, { useState } from 'react';
import './TodoInput.css';

function TodoInput({ addTask }) {  // Changed from onAddTask to addTask
  const [showInput, setShowInput] = useState(false);
  const [text, setText] = useState('');  // Changed from task to text
  const [startDate, setStartDate] = useState('');  // Changed from date to startDate
  const [time, setTime] = useState('');
  const [duration, setDuration] = useState('');

  const handleToggle = () => setShowInput(!showInput);

  const handleAddTask = () => {
    if (text.trim()) {
      const newTask = {
        text,  // Changed from task to text
        startDate,  // Changed from date to startDate
        time,
        duration,
        completed: false  // Added default completed status
      };
      console.log('Adding Task:', newTask);
      addTask(newTask);
      setText('');
      setStartDate('');
      setTime('');
      setDuration('');
      setShowInput(false);
    } else {
      alert('Task description is required');
    }
  };

  const handleCancel = () => {
    setText('');
    setStartDate('');
    setTime('');
    setDuration('');
    setShowInput(false);
  };

  return (
    <div className="todo-input-container">
      <div className="top-bar">
        <span className="today-text">Today</span>
        <button className="plus-button" onClick={handleToggle}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="plus-icon"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
        </button>
      </div>

      {showInput && (
        <div className="overlay-input">
          <textarea
            className="task-textarea"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What's on your mind?"
          ></textarea>

          <div className="input-group">
            <label>Date</label>
            <input
              type="date"
              className="date-input"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Start Time</label>
            <input
              type="time"
              className="time-input"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Duration (in mins)</label>
            <input
              type="number"
              className="duration-input"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            />
          </div>

          <div className="button-group">
            <button className="add-btn" onClick={handleAddTask}>
              Add
            </button>
            <button className="cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TodoInput;