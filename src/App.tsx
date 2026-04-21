import "./App.css";
import CreateUserPage from "./pages/CreateUserPage";

function App() {
  return (
    <>
    <nav className="navbar">
      <div className="navbar-brand">AceTek College Portal</div>
      <ul className="navbar-menu">
        <li className="navbar-item">Dashboard</li>
        <li className="navbar-item">Users</li>
        <li className="navbar-item">Courses</li>
        <li className="navbar-item">Settings</li>
      </ul>
    </nav>
      <CreateUserPage />
    </>
  );
}

export default App;
