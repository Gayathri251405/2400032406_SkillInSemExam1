// Import React and useState hook
import React, { useState } from "react";

// Define SortableTable component
const SortableTable = () => {
  // Step 1: Predefined employee data (array of objects)
  const employees = [
    { name: "Rama", department: "HR", salary: 55000 },
    { name: "Manju", department: "Engineering", salary: 75000 },
    { name: "Ram", department: "Marketing", salary: 62000 },
    { name: "Mini", department: "Finance", salary: 70000 },
    { name: "Nayani", department: "Engineering", salary: 80000 },
  ];

  // Step 2: useState to store data and sort configuration
  const [data, setData] = useState(employees);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  // Step 3: Function to handle sorting logic
  const handleSort = (key) => {
    let direction = "asc";

    // If the same column is clicked again, toggle direction
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }

    // Sort the data based on the selected column and direction
    const sortedData = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });

    // Update the state with new sorted data and direction
    setData(sortedData);
    setSortConfig({ key, direction });
  };

  // Step 4: Render the table UI
  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center" }}>Employee Data</h2>

      {/* Table container */}
      <table style={tableStyle}>
        <thead>
          <tr>
            {/* Each header is clickable for sorting */}
            <th onClick={() => handleSort("name")} style={headerStyle}>
              Name{" "}
              {sortConfig.key === "name"
                ? sortConfig.direction === "asc"
                  ? "↑"
                  : "↓"
                : ""}
            </th>
            <th onClick={() => handleSort("department")} style={headerStyle}>
              Department{" "}
              {sortConfig.key === "department"
                ? sortConfig.direction === "asc"
                  ? "↑"
                  : "↓"
                : ""}
            </th>
            <th onClick={() => handleSort("salary")} style={headerStyle}>
              Salary{" "}
              {sortConfig.key === "salary"
                ? sortConfig.direction === "asc"
                  ? "↑"
                  : "↓"
                : ""}
            </th>
          </tr>
        </thead>

        {/* Map through employee data and render each row dynamically */}
        <tbody>
          {data.map((emp, index) => (
            <tr
              key={index}
              // Alternating row color and hover effect
              style={{
                backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                transition: "background-color 0.2s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#e8f4fd")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor =
                  index % 2 === 0 ? "#f9f9f9" : "#ffffff")
              }
            >
              <td style={cellStyle}>{emp.name}</td>
              <td style={cellStyle}>{emp.department}</td>
              <td style={cellStyle}>${emp.salary.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Table CSS styles (inline for simplicity)
const tableStyle = {
  width: "80%",
  margin: "20px auto",
  borderCollapse: "collapse",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)",
};

const headerStyle = {
  cursor: "pointer",
  backgroundColor: "#007BFF",
  color: "white",
  padding: "10px",
  border: "1px solid #ddd",
  textAlign: "left",
};

const cellStyle = {
  border: "1px solid #ddd",
  padding: "8px",
};

// Export component so it can be used in App.js
export default SortableTable;
