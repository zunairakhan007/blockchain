"use client"

import { useState } from "react"
import "./admin-dashboard.css"

const initialUserData = [
  {
    id: "#CM9801",
    user: { name: "Natali Craig", avatar: "/professional-woman.png" },
    project: "Landing Page",
    address: "Meadow Lane Oakland",
    date: "Just now",
    status: "In Progress",
  },
  {
    id: "#CM9802",
    user: { name: "Kate Morrison", avatar: "/business-woman.png" },
    project: "CRM Admin pages",
    address: "Larry San Francisco",
    date: "A minute ago",
    status: "Complete",
  },
  {
    id: "#CM9803",
    user: { name: "Drew Cano", avatar: "/professional-man.png" },
    project: "Client Project",
    address: "Bagwell Avenue Ocala",
    date: "1 hour ago",
    status: "Pending",
  },
  {
    id: "#CM9804",
    user: { name: "Orlando Diggs", avatar: "/business-man.png" },
    project: "Admin Dashboard",
    address: "Washburn Baton Rouge",
    date: "Yesterday",
    status: "Approved",
  },
  {
    id: "#CM9801",
    user: { name: "Natali Craig", avatar: "/professional-woman.png" },
    project: "Landing Page",
    address: "Meadow Lane Oakland",
    date: "Just now",
    status: "In Progress",
  },
  {
    id: "#CM9802",
    user: { name: "Kate Morrison", avatar: "/business-woman.png" },
    project: "CRM Admin pages",
    address: "Larry San Francisco",
    date: "A minute ago",
    status: "Complete",
  },
  {
    id: "#CM9803",
    user: { name: "Drew Cano", avatar: "/professional-man.png" },
    project: "Client Project",
    address: "Bagwell Avenue Ocala",
    date: "1 hour ago",
    status: "Pending",
  },
  {
    id: "#CM9804",
    user: { name: "Orlando Diggs", avatar: "/business-man.png" },
    project: "Admin Dashboard",
    address: "Washburn Baton Rouge",
    date: "Yesterday",
    status: "Approved",
  },
  {
    id: "#CM9805",
    user: { name: "Andi Lane", avatar: "/casual-woman.png" },
    project: "App Landing Page",
    address: "Nest Lane Olivette",
    date: "Feb 2, 2025",
    status: "Rejected",
  },
]

const getStatusColor = (status) => {
  switch (status) {
    case "Complete":
      return "status-complete"
    case "In Progress":
      return "status-progress"
    case "Pending":
      return "status-pending"
    case "Approved":
      return "status-approved"
    case "Rejected":
      return "status-rejected"
    default:
      return "status-default"
  }
}

export default function AdminDashboard() {
  const [searchTerm, setSearchTerm] = useState("")
  const [userData, setUserData] = useState(initialUserData)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    project: "",
    address: "",
    status: "Pending",
  })

  const handleCreateUser = (e) => {
    e.preventDefault()

    const newId = `#CM${9800 + userData.length + 1}`

    const newUser = {
      id: newId,
      user: {
        name: formData.name,
        avatar: "/diverse-user-avatars.png",
      },
      project: formData.project,
      address: formData.address,
      date: "Just now",
      status: formData.status,
    }

    setUserData([newUser, ...userData])

    setFormData({ name: "", project: "", address: "", status: "Pending" })
    setShowCreateModal(false)
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const filteredData = userData.filter(
    (user) =>
      user.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.id.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <h1 className="dashboard-title">Admin Dashboard</h1>

        <nav className="dashboard-nav">
          <a href="#" className="nav-link">
            Home
          </a>
          <a href="#" className="nav-link">
            Upload Image
          </a>
          <a href="#" className="nav-link">
            Assets
          </a>
          <a href="#" className="nav-link">
            History
          </a>
        </nav>

        <button className="logout-btn">Logout</button>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Create User Button */}
        <div className="create-user-section">
          <button className="create-user-btn" onClick={() => setShowCreateModal(true)}>
            <span className="plus-icon">+</span>
            Create User
          </button>
        </div>

        {/* User List Section */}
        <div className="user-list-container">
          <div className="user-list-header">
            <h2 className="user-list-title">User List</h2>

            <div className="user-list-controls">
              <button className="control-btn">
                <span>+</span>
              </button>
              <button className="control-btn">
                <span>≡</span>
              </button>
              <button className="control-btn">
                <span>↕</span>
              </button>

              <div className="search-container">
                <input
                  type="text"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="table-container">
            <table className="user-table">
              <thead>
                <tr className="table-header-row">
                  <th className="table-header">Order ID</th>
                  <th className="table-header">User</th>
                  <th className="table-header">Project</th>
                  <th className="table-header">Address</th>
                  <th className="table-header">Date</th>
                  <th className="table-header">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((row, index) => (
                  <tr key={index} className="table-row">
                    <td className="table-cell">{row.id}</td>
                    <td className="table-cell">
                      <div className="user-info">
                        <img src={row.user.avatar || "/placeholder.svg"} alt={row.user.name} className="user-avatar" />
                        <span className="user-name">{row.user.name}</span>
                      </div>
                    </td>
                    <td className="table-cell">{row.project}</td>
                    <td className="table-cell">{row.address}</td>
                    <td className="table-cell">{row.date}</td>
                    <td className="table-cell">
                      <div className="status-container">
                        <div className={`status-dot ${getStatusColor(row.status)}`}></div>
                        <span className="status-text">{row.status}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Create User Modal */}
      {showCreateModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Create New User</h3>
              <button className="modal-close" onClick={() => setShowCreateModal(false)}>
                ×
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="create-user-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="project">Project</label>
                <input
                  type="text"
                  id="project"
                  name="project"
                  value={formData.project}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  required
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="status">Status</label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="form-select"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Complete">Complete</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div className="form-actions">
                <button type="button" onClick={() => setShowCreateModal(false)} className="cancel-btn">
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  Create User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
