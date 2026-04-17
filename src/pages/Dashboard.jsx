export default function Dashboard({ setIsLoggedIn }) {
  return (
    <div className="dashboard">
      
      <nav className="navbar">
        <h2>NoDue System</h2>
        <button onClick={() => setIsLoggedIn(false)}>Logout</button>
      </nav>

      <div className="content">
        <h3>Student Clearance Status</h3>

        <div className="card">
          <p>Library: <span className="green">Cleared</span></p>
          <p>Hostel: <span className="red">Pending</span></p>
          <p>Accounts: <span className="green">Cleared</span></p>
          <p>Department: <span className="red">Pending</span></p>
        </div>

      </div>
    </div>
  );
}