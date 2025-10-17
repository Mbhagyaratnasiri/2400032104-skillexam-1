mport React, { useState, useMemo } from 'react';

// 1. Predefined array of employee objects
const initialEmployeeData = [
  { name: 'Charlie', department: 'Engineering', salary: 75000 },
  { name: 'Alice', department: 'Marketing', salary: 68000 },
  { name: 'David', department: 'Human Resources', salary: 62000 },
  { name: 'Bob', department: 'Sales', salary: 80000 },
  { name: 'Eve', department: 'Engineering', salary: 95000 },
  { name: 'Frank', department: 'Sales', salary: 71000 },
];

const SortableTable = () => {
  const [employees] = useState(initialEmployeeData);
  // 4. Use useState to store the sorting configuration
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'ascending' });

  // Memoize the sorted data to avoid re-calculating on every render
  const sortedEmployees = useMemo(() => {
    let sortableItems = [...employees]; // Create a copy of the array
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [employees, sortConfig]);

  // 2. Clicking a header sorts the table
  // 3. Toggles between ascending and descending on repeated clicks
  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };
  
  // Helper to display a sort direction indicator (▲ or ▼)
  const getSortIndicator = (columnKey) => {
    if (sortConfig.key === columnKey) {
      return sortConfig.direction === 'ascending' ? ' ▲' : ' ▼';
    }
    return null;
  };

  return (
    <>
      {/* 5. Style the table with CSS */}
      <style>
        {`
          .table-container {
            font-family: Arial, Helvetica, sans-serif;
            margin: 2em;
          }
          .sortable-table {
            width: 100%;
            border-collapse: collapse;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          }
          .sortable-table th, .sortable-table td {
            border: 1px solid #ddd;
            padding: 12px;
            text-align: left;
          }
          .sortable-table thead th {
            background-color: #007bff;
            color: white;
            cursor: pointer;
            user-select: none; /* Prevents text selection on click */
          }
          /* Alternating row colors */
          .sortable-table tbody tr:nth-of-type(even) {
            background-color: #f2f2f2;
          }
          /* Hover effect on rows */
          .sortable-table tbody tr:hover {
            background-color: #e2eefd;
          }
        `}
      </style>

      <div className="table-container">
        <h2>Employee Information</h2>
        <table className="sortable-table">
          <thead>
            <tr>
              <th onClick={() => requestSort('name')}>
                Name{getSortIndicator('name')}
              </th>
              <th onClick={() => requestSort('department')}>
                Department{getSortIndicator('department')}
              </th>
              <th onClick={() => requestSort('salary')}>
                Salary{getSortIndicator('salary')}
              </th>
            </tr>
          </thead>
          <tbody>
            {/* 4. Use map() to render rows dynamically */}
            {sortedEmployees.map((employee) => (
              <tr key={employee.name}>
                <td>{employee.name}</td>
                <td>{employee.department}</td>
                <td>${employee.salary.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default SortableTable;