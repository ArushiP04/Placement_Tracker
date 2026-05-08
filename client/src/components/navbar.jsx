import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        padding: "15px 30px",
        background: "rgba(255,255,255,0.05)",
      }}
    >
      <button
        onClick={logout}
        style={{
          padding: "10px 18px",
          fontSize: "14px",
          fontWeight: "bold",
          border: "none",
          borderRadius: "8px",
          background: "#111",
          color: "white",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;