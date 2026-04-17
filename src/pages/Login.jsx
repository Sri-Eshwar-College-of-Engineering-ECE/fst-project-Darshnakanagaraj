export default function Login({ setIsLoggedIn }) {

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>No Due Clearance System</h2>
        <p className="subtitle">Login to continue</p>

        <form onSubmit={handleLogin}>
          <input type="text" placeholder="Username" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}