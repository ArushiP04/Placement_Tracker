import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  try {
    const res = await loginUser(form);

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("name", res.data.name);

    navigate("/", { replace: true });

    window.location.reload(); // important

  } catch (err) {
    console.log(err);
    setError("Invalid email or password");
  }
};

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.heading}>Login</h2>

        {error && <p style={styles.error}>{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
          style={styles.input}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
          style={styles.input}
          required
        />

        <button type="submit" style={styles.button}>
          Login
        </button>
        <p style={{ textAlign: "center" }}>
  Don't have an account? <a href="/signup">Signup</a>
</p>
      </form>
    </div>
  );
};

export default Login;

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #0f2027, #203a43, #2c5364)",
    padding: "20px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    padding: "35px",
    borderRadius: "14px",
    background: "#ffffff",
    width: "100%",
    maxWidth: "380px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
  },

  heading: {
    textAlign: "center",
    marginBottom: "10px",
    fontSize: "28px",
    color: "#111",
    fontWeight: "bold",
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    outline: "none",
    fontSize: "15px",
    width: "100%",
  },

  button: {
    padding: "12px",
    border: "none",
    borderRadius: "8px",
    background: "#111",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
    transition: "0.3s",
  },

  error: {
    color: "red",
    fontSize: "14px",
    textAlign: "center",
    marginBottom: "5px",
  },
};