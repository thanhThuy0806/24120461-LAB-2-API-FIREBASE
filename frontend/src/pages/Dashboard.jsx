import { useEffect, useState } from "react";
import api from "../api/axios";
import "../App.css";

function DashBoard({ user, onLogout }) {
  const [title, setTitle] = useState("");
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    const token = localStorage.getItem("token");
    console.log("Token in loadTasks:", token);

    if (!token) {
      console.error("No token found!");
      return;
    }

    try {
      const res = await api.get("/tasks/", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setTasks(res.data);
    } catch (err) {
      console.error("Lỗi load task:", err);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      await api.post(
        "/tasks/",
        { title, completed: false },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setTitle("");
      loadTasks();
    } catch (err) {
      console.error("Lỗi thêm task:", err);
    }
  };

  const completeTask = async (id) => {
    const token = localStorage.getItem("token");

    try {
      await api.put(
        `/tasks/${id}?completed=true`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      loadTasks();
    } catch (err) {
      console.error("Lỗi update task:", err);
    }
  };

  const deleteTask = async (id) => {
    const token = localStorage.getItem("token");

    try {
      await api.delete(`/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      loadTasks();
    } catch (err) {
      console.error("Lỗi xoá task:", err);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div className="dashboard">
      <div className="header">
        <h1>Xin chào {user.email}</h1>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>

      <form className="task-form" onSubmit={addTask}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Nhập task..."
        />
        <button type="submit" className="add-btn">
          Add
        </button>
      </form>

      <div className="task-list">
        {tasks.map((task) => (
          <div key={task.id} className="task-item">
            <div className="task-left">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => completeTask(task.id)}
              />
              <span className={task.completed ? "completed" : ""}>
                {task.title}
              </span>
            </div>

            <button className="delete-btn" onClick={() => deleteTask(task.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashBoard;
