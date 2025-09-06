"use client"

import { useState } from "react"
import "./UserDashboard.css"

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState("Home")
  const [currentView, setCurrentView] = useState("dashboard")
  const [showModal, setShowModal] = useState(false)
  const [modalContent, setModalContent] = useState("")

  const navItems = ["Home", "Upload Image", "Assets", "History"]

  const handleCardClick = () => {
    switch (cardTitle) {
      case "Upload and Register Image":
        setCurrentView("upload")
        break
      case "View All My Assets":
        setCurrentView("assets")
        break
      case "Transfer Ownership":
        setModalContent("transfer")
        setShowModal(true)
        break
      case "Deleted Assets History":
        setCurrentView("history")
        break
    }
  }

  const actionCards = [
    {
      title: "Upload and Register Image",
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="icon-orange">
          <path
            d="M14.2 3a3 3 0 0 1 2.2.9l1.7 1.7a3 3 0 0 1 .9 2.2V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.2Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 3v4a2 2 0 0 0 2 2h4M9 15l2 2 4-4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      title: "View All My Assets",
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="icon-purple">
          <path
            d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="12"
            cy="12"
            r="3"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      title: "Transfer Ownership",
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="icon-green">
          <path
            d="M7 17l9.2-9.2M17 17H7v-10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      title: "Deleted Assets History",
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="icon-yellow">
          <circle
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="12,6 12,12 16,14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ]

  const handleNavClick = () => {
    setActiveTab(item)
    if (item === "Home") {
      setCurrentView("dashboard")
    } else if (item === "Upload Image") {
      setCurrentView("upload")
    } else if (item === "Assets") {
      setCurrentView("assets")
    } else if (item === "History") {
      setCurrentView("history")
    }
  }

  const renderUploadView = () => (
    <div className="upload-container">
      <h2 className="view-title">Upload and Register Image</h2>
      <div className="upload-area">
        <input type="file" accept="image/*" className="file-input" />
        <p>Drag and drop an image here or click to select</p>
        <button className="upload-btn">Upload Image</button>
      </div>
      <button onClick={() => setCurrentView("dashboard")} className="back-btn">
        Back to Dashboard
      </button>
    </div>
  )

  const renderAssetsView = () => (
    <div className="assets-container">
      <h2 className="view-title">My Assets</h2>
      <div className="assets-grid">
        <div className="asset-item">Asset 1</div>
        <div className="asset-item">Asset 2</div>
        <div className="asset-item">Asset 3</div>
      </div>
      <button onClick={() => setCurrentView("dashboard")} className="back-btn">
        Back to Dashboard
      </button>
    </div>
  )

  const renderHistoryView = () => (
    <div className="history-container">
      <h2 className="view-title">Deleted Assets History</h2>
      <div className="history-list">
        <div className="history-item">Deleted Asset 1 - 2 days ago</div>
        <div className="history-item">Deleted Asset 2 - 1 week ago</div>
        <div className="history-item">Deleted Asset 3 - 2 weeks ago</div>
      </div>
      <button onClick={() => setCurrentView("dashboard")} className="back-btn">
        Back to Dashboard
      </button>
    </div>
  )

  const renderDashboard = () => (
    <main className="dashboard-main">
      <h2 className="main-titles">Choose what to do</h2>
      <div className="action-cards-grid">
        {actionCards.map((card, index) => (
          <button key={index} className="action-card" onClick={() => handleCardClick(card.title)}>
            <div className="action-card-icon">{card.icon}</div>
            <span className="action-card-title">{card.title}</span>
          </button>
        ))}
      </div>
    </main>
  )

  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        <h1 className="dashboard-title">User Dashboard</h1>

        {/* Navigation */}
        <nav className="dashboard-nav">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => handleNavClick(item)}
              className={`nav-item ${activeTab === item ? "nav-item-active" : ""}`}
            >
              {item}
            </button>
          ))}
        </nav>

        {/* Logout Button */}
        <button className="logout-button" onClick={() => alert("Logged out!")}>
          Logout
        </button>
      </header>

      {currentView === "dashboard" && renderDashboard()}
      {currentView === "upload" && renderUploadView()}
      {currentView === "assets" && renderAssetsView()}
      {currentView === "history" && renderHistoryView()}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Transfer Ownership</h3>
            <p>Enter the email of the user you want to transfer ownership to:</p>
            <input type="email" placeholder="user@example.com" className="transfer-input" />
            <div className="modal-buttons">
              <button onClick={() => setShowModal(false)} className="cancel-btn">
                Cancel
              </button>
              <button
                onClick={() => {
                  alert("Ownership transfer initiated!")
                  setShowModal(false)
                }}
                className="confirm-btn"
              >
                Transfer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
