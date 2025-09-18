import { useState, useEffect } from "react";
import "./App.css";
import UserList from "./components/UserList";
import AddRoutineForm from "./components/AddRoutineForm";
import salmaAvatar from "./assets/avatar1.png";
import salahAvatar from "./assets/avatar2.png";
import raniaAvatar from "./assets/avatar3.png";

function App() {
  const [users, setUsers] = useState([]);
  const [newRoutineName, setNewRoutineName] = useState("");
  const [selectedUserId, setSelectedUserId] = useState("");

  // Load users from localStorage or initialize default users
  useEffect(() => {
    const savedUsers = localStorage.getItem("dailyHabitsUsers");

    if (savedUsers) {
      const parsedUsers = JSON.parse(savedUsers);
      setUsers(parsedUsers);
      setSelectedUserId(parsedUsers[0]?.id || "");
    } else {
      const initialUsers = [
        { id: "1", name: "Salma", avatar: salmaAvatar, routines: [{ id: "1", name: "Boire de l'eau au réveil", completed: false }] },
        { id: "2", name: "Salah", avatar: salahAvatar, routines: [{ id: "2", name: "Faire du sport", completed: false }] },
        { id: "3", name: "Rania", avatar: raniaAvatar, routines: [{ id: "3", name: "Lire 10 pages", completed: false }] }
      ];
      setUsers(initialUsers);
      setSelectedUserId(initialUsers[0].id);
      localStorage.setItem("dailyHabitsUsers", JSON.stringify(initialUsers));
    }
  }, []);

  // Save users to localStorage whenever they change
  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem("dailyHabitsUsers", JSON.stringify(users));
    }
  }, [users]);

  const addRoutine = () => {
    if (!newRoutineName.trim() || !selectedUserId) return;
    const newRoutine = { id: Date.now().toString(), name: newRoutineName, completed: false };
    setUsers(prev => prev.map(u => u.id === selectedUserId ? { ...u, routines: [...u.routines, newRoutine] } : u));
    setNewRoutineName("");
  };

  const deleteRoutine = (userId, routineId) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, routines: u.routines.filter(r => r.id !== routineId) } : u));
  };

  const toggleRoutineCompletion = (userId, routineId) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, routines: u.routines.map(r => r.id === routineId ? { ...r, completed: !r.completed } : r) } : u));
  };

  const calculateProgress = (user) => {
    const total = user.routines.length;
    const done = user.routines.filter(r => r.completed).length;
    return total > 0 ? Math.round((done / total) * 100) : 0;
  };

  return (
    <div className="app-container" style={{ paddingTop: "50px" }}>
      <div className="container">
        <h1 className="main-title text-center mb-8">Daily Habits Tracker</h1>

        <AddRoutineForm
          newRoutineName={newRoutineName}
          setNewRoutineName={setNewRoutineName}
          selectedUserId={selectedUserId}
          setSelectedUserId={setSelectedUserId}
          users={users}
          addRoutine={addRoutine}
        />

        <UserList
          users={users}
          onDeleteRoutine={deleteRoutine}
          onToggleRoutine={toggleRoutineCompletion}
          calculateProgress={calculateProgress}
        />
      </div>
    </div>
  );
}

export default App;
