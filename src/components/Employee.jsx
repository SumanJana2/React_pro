import { useState, useEffect } from 'react';

const Employee = () => {
  const [employee, setEmployee] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedSearchTerm, setAppliedSearchTerm] = useState('');

  useEffect(() => {
    fetch('http://localhost:3001/employee')
      .then(res => res.json())
      .then(data => setEmployee(data))
      .catch(error => console.log(error));
  }, []);

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleButtonClick = () => {
    setAppliedSearchTerm(searchQuery);
  };

  // Filter the employee list based on the applied search term
  const filteredEmployees = employee.filter(employee =>
    employee.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const employeeList = filteredEmployees.map(emp => {
    return (
      <li key={emp.id}>
        <b>Name: {emp.name}</b> <br /> Email: {emp.salary}
      </li>
    );
  });

  return (
    <>
      <input
        type="text"
        placeholder="Search by name..."
        value={searchQuery}
        onChange={handleSearch}
      />
      <button onClick={handleButtonClick}>Search</button>
      <ol>{employeeList}</ol>
    </>
  );
};

export default Employee;