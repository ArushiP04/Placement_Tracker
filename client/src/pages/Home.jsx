import { useEffect, useState } from "react";
import axios from "axios";
import "../App.css";
import AnalyticsDashboard from "../components/AnalyticsDashboard";

/* ================= AXIOS INSTANCE ================= */
const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

/* ================= STATUS BADGE ================= */
const StatusBadge = ({ status }) => {
  const getStyle = () => {
    switch (status) {
      case "Applied":
        return { backgroundColor: "#facc15" };
      case "OA":
        return { backgroundColor: "#3b82f6" };
      case "Technical":
        return { backgroundColor: "#a855f7" };
      case "HR":
        return { backgroundColor: "#22c55e" };
      case "Rejected":
        return { backgroundColor: "#ef4444" };
      default:
        return { backgroundColor: "#6b7280" };
    }
  };

  return (
    <span
      style={{
        ...getStyle(),
        color: "white",
        padding: "4px 10px",
        borderRadius: "20px",
        fontSize: "12px",
        fontWeight: "bold",
      }}
    >
      {status}
    </span>
  );
};

/* ================= PROGRESS BAR ================= */
const ProgressBar = ({ stagesCleared }) => {
  const totalStages = 5;
  const percentage = (Number(stagesCleared || 0) / totalStages) * 100;

  return (
    <div style={{ marginTop: "10px" }}>
      <div
        style={{
          height: "8px",
          width: "100%",
          backgroundColor: "#374151",
          borderRadius: "5px",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${percentage}%`,
            backgroundColor: "#22c55e",
            borderRadius: "5px",
            transition: "0.3s",
          }}
        />
      </div>

      <p style={{ fontSize: "12px", marginTop: "5px" }}>
        {stagesCleared}/{totalStages} stages cleared
      </p>
    </div>
  );
};

/* ================= HOME ================= */
function Home() {
  const [placements, setPlacements] = useState([]);
  const [editId, setEditId] = useState(null);

  const [searchCompany, setSearchCompany] = useState("");
  const [filterYear, setFilterYear] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    role: "",
    package: "",
    year: "",
    interviews: "",
    stagesCleared: "",
    currentStage: "Applied",
  });

  /* ================= FETCH DATA ================= */
  const fetchPlacements = async () => {
    try {
      const res = await API.get("/placements", {
        params: {
          company: searchCompany,
          year: filterYear,
        },
      });

      setPlacements(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  /* ================= AUTO SEARCH ================= */
  useEffect(() => {
    const delay = setTimeout(() => {
      fetchPlacements();
    }, 400);

    return () => clearTimeout(delay);
  }, [searchCompany, filterYear]);

  /* ================= INPUT ================= */
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]:
        name === "interviews" || name === "stagesCleared"
          ? value === ""
            ? ""
            : Number(value)
          : value,
    });
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      interviews: Number(formData.interviews) || 0,
      stagesCleared: Number(formData.stagesCleared) || 0,
    };

    try {
      if (editId) {
        await API.put(`/placements/${editId}`, payload);
      } else {
        await API.post("/placements", payload);
      }

      setFormData({
        name: "",
        company: "",
        role: "",
        package: "",
        year: "",
        interviews: "",
        stagesCleared: "",
        currentStage: "Applied",
      });

      setEditId(null);
      fetchPlacements();
    } catch (error) {
      console.log(error);
    }
  };

  /* ================= DELETE ================= */
  const deletePlacement = async (id) => {
    try {
      await API.delete(`/placements/${id}`);
      fetchPlacements();
    } catch (error) {
      console.log(error);
    }
  };

  /* ================= EDIT ================= */
  const handleEdit = (p) => {
    setFormData({
      name: p.name,
      company: p.company,
      role: p.role,
      package: p.package,
      year: p.year,
      interviews: p.interviews || "",
      stagesCleared: p.stagesCleared || "",
      currentStage: p.currentStage || "Applied",
    });

    setEditId(p._id);
  };

  /* ================= STATS ================= */
  const totalApplications = placements.length;

  const totalInterviews = placements.reduce(
    (sum, p) => sum + Number(p.interviews || 0),
    0
  );

  const totalOffers = placements.filter(
    (p) => p.currentStage === "HR"
  ).length;

  const totalRejected = placements.filter(
    (p) => p.currentStage === "Rejected"
  ).length;

  /* ================= UI ================= */
  return (
    <div className="dashboard">
      <h1 className="title">Placement Tracker</h1>

      {/* SEARCH */}
      <div className="searchRow">
        <input
          placeholder="Search Company"
          value={searchCompany}
          onChange={(e) => setSearchCompany(e.target.value)}
        />

        <input
          placeholder="Filter Year"
          value={filterYear}
          onChange={(e) => setFilterYear(e.target.value)}
        />
      </div>

      {/* STATS */}
      <div className="statsRow">
        <div className="card">
          <h3>Total</h3>
          <p>{totalApplications}</p>
        </div>

        <div className="card">
          <h3>Interviews</h3>
          <p>{totalInterviews}</p>
        </div>

        <div className="card">
          <h3>Offers</h3>
          <p>{totalOffers}</p>
        </div>

        <div className="card">
          <h3>Rejected</h3>
          <p>{totalRejected}</p>
        </div>
      </div>

      {/* ANALYTICS DASHBOARD */}
      <AnalyticsDashboard placements={placements} />

      {/* MAIN SECTION */}
      <div className="mainSection">
        {/* LEFT SIDE CARDS */}
        <div className="cardContainer">
          {placements.map((p) => (
            <div className="card" key={p._id}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <h2>{p.company}</h2>
                <StatusBadge status={p.currentStage} />
              </div>

              <p>Name: {p.name}</p>
              <p>Role: {p.role}</p>
              <p>Package: {p.package} LPA</p>
              <p>Year: {p.year}</p>
              <p>Interviews: {p.interviews}</p>
              <p>Stages: {p.stagesCleared}</p>

              <ProgressBar stagesCleared={p.stagesCleared} />

              <div className="buttons">
                <button onClick={() => handleEdit(p)}>Edit</button>
                <button onClick={() => deletePlacement(p._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE FORM */}
        <form onSubmit={handleSubmit} className="form">
          <input
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            name="company"
            placeholder="Company"
            value={formData.company}
            onChange={handleChange}
          />

          <input
            name="role"
            placeholder="Role"
            value={formData.role}
            onChange={handleChange}
          />

          <input
            name="package"
            placeholder="Package"
            value={formData.package}
            onChange={handleChange}
          />

          <input
            name="year"
            placeholder="Year"
            value={formData.year}
            onChange={handleChange}
          />

          <input
            type="number"
            name="interviews"
            placeholder="Interviews"
            value={formData.interviews}
            onChange={handleChange}
          />

          <input
            type="number"
            name="stagesCleared"
            placeholder="Stages Cleared"
            value={formData.stagesCleared}
            onChange={handleChange}
          />

          <select
            name="currentStage"
            value={formData.currentStage}
            onChange={handleChange}
          >
            <option value="Applied">Applied</option>
            <option value="OA">OA</option>
            <option value="Technical">Technical</option>
            <option value="HR">HR</option>
            <option value="Rejected">Rejected</option>
          </select>

          <button type="submit">
            {editId ? "Update" : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Home;