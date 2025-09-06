"use client"

import { useState } from "react"
import "./ViewAssets.css"

const ViewAssets = () => {
  const [searchTerm, setSearchTerm] = useState("")
  const [showTransferModal, setShowTransferModal] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState(null)
  const [selectedOwner, setSelectedOwner] = useState("")
  const [sortOrder, setSortOrder] = useState("asc")
  const [filterStatus, setFilterStatus] = useState("all")

  const [assets, setAssets] = useState([
    { id: "#CM9801", owner: "John Doe", timestamp: "12-12-2025 14:00", status: "Transferred" },
    { id: "#CM9802", owner: "John Doe", timestamp: "12-12-2025 14:00", status: "Active" },
    { id: "#CM9803", owner: "John Doe", timestamp: "12-12-2025 14:00", status: "Pending" },
    { id: "#CM9804", owner: "John Doe", timestamp: "12-12-2025 14:00", status: "Soft Deleted" },
    { id: "#CM9801", owner: "John Doe", timestamp: "12-12-2025 14:00", status: "Transferred" },
    { id: "#CM9802", owner: "John Doe", timestamp: "12-12-2025 14:00", status: "Active" },
    { id: "#CM9803", owner: "John Doe", timestamp: "12-12-2025 14:00", status: "Pending" },
    { id: "#CM9804", owner: "John Doe", timestamp: "12-12-2025 14:00", status: "Soft Deleted" },
    { id: "#CM9805", owner: "John Doe", timestamp: "12-12-2025 14:00", status: "Rejected" },
  ])

  const handleAddAsset = () => {
    const newAsset = {
      id: `#CM${Math.floor(Math.random() * 10000)}`,
      owner: "John Doe",
      timestamp: new Date()
        .toLocaleString("en-GB", {
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
        .replace(",", ""),
      status: "Active",
    }
    setAssets([...assets, newAsset])
  }

  const handleTransferAsset = (assetId) => {
    setSelectedAsset(assetId)
    setShowTransferModal(true)
  }

  const handleConfirmTransfer = () => {
    setAssets(
      assets.map((asset) =>
        asset.id === selectedAsset ? { ...asset, owner: selectedOwner, status: "Transferred" } : asset,
      ),
    )
    setShowTransferModal(false)
    setSelectedAsset(null)
    setSelectedOwner("")
  }

  const handleGetAsset = (assetId) => {
    setAssets(assets.map((asset) => (asset.id === assetId ? { ...asset, status: "Active" } : asset)))
  }

  const handleSoftDelete = (assetId) => {
    setAssets(assets.map((asset) => (asset.id === assetId ? { ...asset, status: "Soft Deleted" } : asset)))
  }

  const handleHardDelete = (assetId) => {
    setAssets(assets.filter((asset) => asset.id !== assetId))
  }

  const handleSort = () => {
    const newOrder = sortOrder === "asc" ? "desc" : "asc"
    setSortOrder(newOrder)
    const sorted = [...assets].sort((a, b) => {
      if (newOrder === "asc") {
        return a.id.localeCompare(b.id)
      } else {
        return b.id.localeCompare(a.id)
      }
    })
    setAssets(sorted)
  }

  const handleFilter = () => {
    const statuses = ["all", "Active", "Transferred", "Pending", "Soft Deleted", "Rejected"]
    const currentIndex = statuses.indexOf(filterStatus)
    const nextStatus = statuses[(currentIndex + 1) % statuses.length]
    setFilterStatus(nextStatus)
  }

  const filteredAssets = assets.filter((asset) => {
    const matchesSearch =
      asset.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.status.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === "all" || asset.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const getStatusClass = (status) => {
    switch (status) {
      case "Transferred":
        return "status-transferred"
      case "Active":
        return "status-active"
      case "Pending":
        return "status-pending"
      case "Soft Deleted":
        return "status-soft-deleted"
      case "Rejected":
        return "status-rejected"
      default:
        return ""
    }
  }

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <h1>User Dashboard</h1>
        </div>
        <nav className="header-nav">
          <a href="#" className="nav-link">
            Home
          </a>
          <a href="#" className="nav-link">
            Upload Image
          </a>
          <a href="#" className="nav-link active">
            Assets
          </a>
          <a href="#" className="nav-link">
            History
          </a>
        </nav>
        <div className="header-right">
          <button className="logout-btn">Logout</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <span>Home</span>
          <span className="breadcrumb-separator">{">"}</span>
          <span className="breadcrumb-current">View Assets</span>
        </div>

        {/* Assets Table Container */}
        <div className="table-container">
          {/* Table Controls */}
          <div className="table-controls">
            <div className="table-controls-left">
              <button className="control-btn add-btn" onClick={handleAddAsset} title="Add Asset">
                +
              </button>
              <button className="control-btn filter-btn" onClick={handleFilter} title={`Filter: ${filterStatus}`}>
                ≡
              </button>
              <button className="control-btn sort-btn" onClick={handleSort} title={`Sort: ${sortOrder}`}>
                ↕
              </button>
            </div>
            <div className="table-controls-right">
              <div className="search-container">
                <input
                  type="text"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <span className="search-icon">🔍</span>
              </div>
            </div>
          </div>

          {/* Table */}
          <table className="assets-table">
            <thead>
              <tr>
                <th>Asset ID</th>
                <th>Thumbnail</th>
                <th>Owner</th>
                <th>Timestamp</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAssets.map((asset, index) => (
                <tr key={`${asset.id}-${index}`}>
                  <td className="asset-id">{asset.id}</td>
                  <td className="thumbnail">
                    <div className="thumbnail-placeholder"></div>
                  </td>
                  <td className="owner">{asset.owner}</td>
                  <td className="timestamp">{asset.timestamp}</td>
                  <td className="status">
                    <span className={`status-indicator ${getStatusClass(asset.status)}`}>● {asset.status}</span>
                  </td>
                  <td className="actions">
                    <button className="action-btn get-asset-btn" onClick={() => handleGetAsset(asset.id)}>
                      Get Asset
                    </button>
                    <button className="action-btn transfer-asset-btn" onClick={() => handleTransferAsset(asset.id)}>
                      Transfer Asset
                    </button>
                    <button className="action-btn soft-delete-btn" onClick={() => handleSoftDelete(asset.id)}>
                      Soft Delete Asset
                    </button>
                    <button className="action-btn hard-delete-btn" onClick={() => handleHardDelete(asset.id)}>
                      Hard Delete Asset
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* Transfer Modal */}
      {showTransferModal && (
        <div className="modal-overlay" onClick={() => setShowTransferModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <select value={selectedOwner} onChange={(e) => setSelectedOwner(e.target.value)} className="owner-select">
              <option value="">Select New Owner</option>
              <option value="Jane Smith">Jane Smith</option>
              <option value="Mike Johnson">Mike Johnson</option>
              <option value="Sarah Wilson">Sarah Wilson</option>
              <option value="Alex Brown">Alex Brown</option>
              <option value="Emma Davis">Emma Davis</option>
            </select>
            <button className="confirm-btn" onClick={handleConfirmTransfer} disabled={!selectedOwner}>
              Confirm
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ViewAssets
