import React, { useState, useEffect } from 'react'

function App() {
  const [tasks, setTasks] = useState([]); // सुरुवातीला लिस्ट रिकामी असेल
  const [newTaskTitle, setNewTaskTitle] = useState("");

  // तुझ्या स्प्रिंग बूटचा अचूक URL (पोर्ट नंबर ८०८५ आहे की ८०८० ते चेक कर)
  // तुझ्या स्क्रीनशॉटनुसार स्प्रिंग बूट ८०८५ वर सुरू झालाय, म्हणून आपण ८०८५ लिहिलंय
  const API_URL = "https://task-tracker-mysql.onrender.com/api/tasks";

  // १. डेटाबेसमधून सर्व टास्क आणणे (GET)
  const fetchTasks = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // २. नवीन टास्क ऍड करणे (POST)
  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const taskToSend = {
      title: newTaskTitle,
      status: "Pending"
    };

    try {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(taskToSend)
      });
      setNewTaskTitle("");
      fetchTasks(); // डेटाबेसमधून ताजी लिस्ट आणणे
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  // ३. स्टेटस बदलणे (PUT)
  const handleToggleStatus = async (task) => {
    const updatedTask = {
      ...task,
      status: task.status === "Pending" ? "Completed" : "Pending"
    };

    try {
      await fetch(`${API_URL}/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedTask)
      });
      fetchTasks();
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  // ४. डिलीट करणे (DELETE)
  const handleDeleteTask = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });
      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '30px', borderBottom: '3px solid #007bff', paddingBottom: '15px' }}>
        <h1 style={{ color: '#333', margin: '0' }}>📋 Live Task Tracker Dashboard</h1>
        <p style={{ color: '#28a745', margin: '5px 0 0 0', fontWeight: 'bold' }}>📡 Connected to Spring Boot</p>
      </div>

      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '10px', marginBottom: '25px' }}>
        <input
          type="text"
          placeholder="Enter new task description..."
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          style={{ flex: 1, padding: '12px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '12px 24px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
          ➕ Add Task
        </button>
      </form>

      <div style={{ overflowX: 'auto', boxShadow: '0 4px 8px rgba(0,0,0,0.1)', borderRadius: '8px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: 'white' }}>
          <thead>
            <tr style={{ backgroundColor: '#007bff', color: 'white', textAlign: 'left' }}>
              <th style={{ padding: '15px' }}>ID</th>
              <th style={{ padding: '15px' }}>Task Description</th>
              <th style={{ padding: '15px' }}>Status</th>
              <th style={{ padding: '15px', textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ padding: '20px', textAlign: 'center', color: '#999' }}>No tasks found in database! Add a task to start.</td>
              </tr>
            ) : (
              tasks.map((task, index) => (
                <tr key={task.id} style={{ backgroundColor: index % 2 === 0 ? '#f9f9f9' : 'white', borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '15px', fontWeight: 'bold' }}>{task.id}</td>
                  <td style={{ padding: '15px' }}>{task.title}</td>
                  <td style={{ padding: '15px' }}>
                    <span style={{ padding: '5px 10px', borderRadius: '15px', fontSize: '14px', fontWeight: 'bold', backgroundColor: task.status === 'Completed' ? '#d4edda' : '#fff3cd', color: task.status === 'Completed' ? '#155724' : '#856404' }}>
                      {task.status}
                    </span>
                  </td>
                  <td style={{ padding: '15px', textAlign: 'center', display: 'flex', gap: '10px', justifyContent: 'center' }}>
                    <button onClick={() => handleToggleStatus(task)} style={{ padding: '6px 12px', backgroundColor: task.status === 'Completed' ? '#6c757d' : '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                      {task.status === 'Completed' ? '🔄 Undo' : '✅ Done'}
                    </button>
                    <button onClick={() => handleDeleteTask(task.id)} style={{ padding: '6px 12px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App