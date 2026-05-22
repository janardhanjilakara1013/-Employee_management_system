import { useState, useEffect } from 'react';

export default function EmployeeDashboard({ onLogout, onNavigate }) {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/employees');
      const data = await response.json();
      if (data.success) {
        setEmployees(data.data);
      } else {
        setError('Failed to fetch employees');
      }
    } catch (err) {
      setError('Connection error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>Employee Dashboard</h1>
        <div style={styles.nav}>
          <button onClick={() => onNavigate('dashboard')} style={styles.activeBtn}>Dashboard</button>
          <button onClick={() => onNavigate('add')} style={styles.btn}>Add Employee</button>
          <button onClick={() => onNavigate('mock')} style={styles.btn}>Mock API</button>
          <button onClick={onLogout} style={styles.logoutBtn}>Logout</button>
        </div>
      </div>

      <div style={styles.content}>
        {loading ? (
          <p>Loading employees...</p>
        ) : error ? (
          <p style={styles.error}>{error}</p>
        ) : (
          <div>
            <h2>All Employees ({employees.length})</h2>
            {employees.length === 0 ? (
              <p>No employees found. <a href="#" onClick={() => onNavigate('add')} style={styles.link}>Add one now</a></p>
            ) : (
              <div style={styles.tableWrapper}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Department</th>
                      <th>Added Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.map((emp) => (
                      <tr key={emp.id}>
                        <td>{emp.id}</td>
                        <td>{emp.name}</td>
                        <td>{emp.email}</td>
                        <td>{emp.department}</td>
                        <td>{new Date(emp.created_at).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5'
  },
  header: {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '20px',
    marginBottom: '20px'
  },
  nav: {
    marginTop: '15px',
    display: 'flex',
    gap: '10px'
  },
  btn: {
    padding: '8px 16px',
    backgroundColor: '#0056b3',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  activeBtn: {
    padding: '8px 16px',
    backgroundColor: '#fff',
    color: '#007bff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  logoutBtn: {
    padding: '8px 16px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginLeft: 'auto'
  },
  content: {
    padding: '20px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  error: {
    color: '#dc3545',
    padding: '10px',
    backgroundColor: '#f8d7da',
    borderRadius: '4px'
  },
  tableWrapper: {
    overflowX: 'auto',
    backgroundColor: 'white',
    borderRadius: '4px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse'
  },
  link: {
    color: '#007bff',
    textDecoration: 'none',
    cursor: 'pointer'
  }
};
