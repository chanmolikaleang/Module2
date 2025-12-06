import React, { useState, useEffect } from 'react'

function Employess() {
    const apiUrl = 'http://localhost:5000/employee';

    const [employees, setEmployees] = useState([]);
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [position, setPosition] = useState('');
    const [editEmployeeId, setEditEmployeeId] = useState(null);

    const fetchEmployees = async () => {
        const response = await fetch(apiUrl);
        const data = await response.json();
        setEmployees(data);
    }

    useEffect(() => {
        fetchEmployees();
    }, []);

    // add and update 
    const handleSubmit = async (e) => {
        e.preventDefault();
        const employeeData = { name, age, position };
        if (editEmployeeId) {
            await fetch(`${apiUrl}/${editEmployeeId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(employeeData)
            });
            setEditEmployeeId(null);
        } else {
            await fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(employeeData)
            });
        }
        setName('');
        setAge('');
        setPosition('');
        fetchEmployees();
    }

    //edit employee
    const handleEdit = (employee) => {
        setEditEmployeeId(employee.id);
        setName(employee.name);
        setAge(employee.age);
        setPosition(employee.position);
    }

    //delete employee
    const handleDelete = async (id) => {
        await fetch(`${apiUrl}/${id}`, {
            method: 'DELETE'
        });
        fetchEmployees();
    }
    return (
        <div class="container mt-4">
            <h2>Employee Management</h2>
            <form onSubmit={handleSubmit} className="mb-4">
                <input
                    type="text"
                    placeholder="Employee Name"
                    className="form-control mb-2"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />
                <input
                    type="number"
                    placeholder="Age"
                    className="form-control mb-2"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    required
                />
                <input
                    type="text"
                    placeholder="Position"
                    className="form-control mb-2"
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                    required
                />

                <button className="btn btn-primary">
                    {editEmployeeId ? "Update Employee" : "Add Employee"}
                </button>
            </form>

            <table class="table table-bordered">
                <thead>
                    <tr>
                        <th scope="col">ID</th>
                        <th scope="col">Name</th>
                        <th scope="col">Age</th>
                        <th scope="col">Position</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map(emp => (
                        <tr key={emp.id}>
                            <th>{emp.name}</th>
                            <td>{emp.age}</td>
                            <td>{emp.position}</td>

                            <td>
                                <button className="btn btn-success btn-sm me-2" onClick={() => handleEdit(emp)}>Edit</button>
                                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(emp.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Employess
