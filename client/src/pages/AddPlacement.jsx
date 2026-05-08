import { useState } from "react";
import axios from "axios";

function AddPlacement({ refreshPlacements }) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    role: "",
    package: "",
    year: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/placements", formData);

      alert("Placement Added!");

      refreshPlacements(); // 🔥 refetch placements

      setFormData({
        name: "",
        company: "",
        role: "",
        package: "",
        year: "",
        message: "",
      });

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Add Placement</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange}/>
        <input name="company" placeholder="Company" value={formData.company} onChange={handleChange}/>
        <input name="role" placeholder="Role" value={formData.role} onChange={handleChange}/>
        <input name="package" placeholder="Package" value={formData.package} onChange={handleChange}/>
        <input name="year" placeholder="Year" value={formData.year} onChange={handleChange}/>
        <input name="message" placeholder="Message" value={formData.message} onChange={handleChange}/>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default AddPlacement;