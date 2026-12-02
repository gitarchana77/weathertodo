import { useStore } from "../Store";
import { useNavigate, Outlet, Link, Navigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { MyContext } from "../MyContext";

export default function DashboardPage() {
  const user = useStore((state) => state.user);
  const logout = useStore((state) => state.logout);
  const navigate = useNavigate();
  const location = useLocation();
  const { todos } = useContext(MyContext);

  const handlelogout = () => {
    logout();
    navigate("/login");
  };

  const totalTodos = todos.length;
  const completedTodos = todos.filter(todo => todo.done).length;
  const isTodo = location.pathname.startsWith("/dashboard/todo");

  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;

  return (
    <>
      {!isTodo && <div className="dashboard-btns">
        <div className="logout">
          <h1>Dashboard Page</h1>
          {user && <button onClick={handlelogout}>Log out</button>}
        </div>

        <div className="dash-desc">
          {user && <p className="welcome-line">Welcome back, <strong>{user}</strong></p>} 

        {user && (
          <nav >
            <Link className={location.pathname.endsWith("weather") ? "dash-tab active" : "dash-tab"} to="weather">Weather</Link>
            <Link className={location.pathname.endsWith("todo") ? "dash-tab active" : "dash-tab"} to="todo">To-do list</Link>
          </nav>
        )}

        </div>
        
        {user && location.pathname === "/dashboard" && (
          <div className="dashboard-empty"><span className="eyebrow">YOUR SPACE</span><h2>What would you like to focus on?</h2><p>Check the forecast or make a little progress on your list.</p><div className="hero-actions"><Link className="button button-primary" to="weather">Check the weather →</Link><Link className="button button-quiet" to="todo">Open your to-dos</Link></div></div>
        )}

        {user && (
          <div
            className="dashboard-summary"
          >
            <div>
              <p>Things on your list</p>
              <h3>{totalTodos}</h3>
            </div>
            <div>
              <p>Already done</p>
              <h3>{completedTodos}</h3>
            </div>
          </div>
        )}
      </div>}

      <Outlet />
    </>
  );
}
