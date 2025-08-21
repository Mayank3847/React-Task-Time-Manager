// src/components/TaskManager.jsx
import React, { useState } from 'react';
import TodoInput from './TodoInput';
import TodoList from './TodoList';
import ConfirmModal from './ConfirmModal';

function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState(null);

  const addTask = (task) => setTasks([...tasks, task]);

  const toggleComplete = (i) => {
    const updated = [...tasks];
    updated[i].completed = !updated[i].completed;
    setTasks(updated);
  };

  const requestDelete = (i) => {
    setDeleteIndex(i);
    setShowModal(true);
  };

  const confirmDelete = () => {
    setTasks(tasks.filter((_, i) => i !== deleteIndex));
    setShowModal(false);
    setDeleteIndex(null);
  };

  const cancelDelete = () => {
    setShowModal(false);
    setDeleteIndex(null);
  };

  return (
    <div className="task-manager">
      <TodoInput addTask={addTask} />
      <TodoList
        tasks={tasks}
        toggleComplete={toggleComplete}
        deleteTask={requestDelete}
      />
      <ConfirmModal
        show={showModal}
        message="Are you sure you want to delete this task?"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
}

export default TaskManager;
