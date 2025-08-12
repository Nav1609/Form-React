import React from "react";
import "../App.css"; // ✅ go up to src/

function LoginForm() {
  return (
  <div className="form-container">
  <h2>Login</h2>
  <form>
    <label>Username:</label>
    <input type="text" />
    <label>Password:</label>
    <input type="password" />
    <button type="submit">Submit</button>
  </form>
</div>

  );
}

export default LoginForm;
