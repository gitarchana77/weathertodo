import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar"; // Navbar component
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/DashboardPage";
import Home from "./pages/Home";
import Weather from "./components/Weather";
import TodoList from "./components/TodoList";
import "./App.css";
import { MyContext } from "./MyContext";

function App() {
  const [darkmode, setdarkmode] = useState(() => {
    try { return JSON.parse(localStorage.getItem("darkmode") || "false"); } catch { return false; }
  });

  const [todos, setTodos] = useState(() => {
    try { return JSON.parse(localStorage.getItem("todos") || "[]"); } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("darkmode", JSON.stringify(darkmode));
    document.body.classList.toggle("dark-mode", darkmode);
  }, [darkmode]);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <MyContext.Provider value={{ darkmode, setdarkmode, todos, setTodos }}>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/dashboard" element={<DashboardPage />}>
            <Route path="weather" element={<Weather />} />
            <Route path="todo" element={<TodoList />} />
          </Route>
        </Routes>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          closeOnClick
          rtl={false}
          theme={darkmode ? "dark" : "light"}
        />
      </Router>
    </MyContext.Provider>
  );
}

export default App;
