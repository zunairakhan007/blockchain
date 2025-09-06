"use client"

import { useState, useRef } from "react"
import "./RegisterImage.css"

const RegisterImage = () => {
  const [selectedFile, setSelectedFile] = useState(null)
  const [isDragOver, setIsDragOver] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragOver(false)

    const files = e.dataTransfer.files
    if (files.length > 0) {
      const file = files[0]
      if (file.type.startsWith("image/")) {
        setSelectedFile(file)
      } else {
        alert("Please select an image file")
      }
    }
  }

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (file && file.type.startsWith("image/")) {
      setSelectedFile(file)
    } else {
      alert("Please select an image file")
    }
  }

  const handleSelectFileClick = () => {
    fileInputRef.current?.click()
  }

  const handleSendToIPFS = async () => {
    if (!selectedFile) {
      alert("Please select an image first")
      return
    }

    setIsUploading(true)

    // Simulate IPFS upload process
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      alert(`Image "${selectedFile.name}" uploaded to IPFS successfully!`)
      setSelectedFile(null)
    } catch (error) {
      alert("Failed to upload to IPFS")
    } finally {
      setIsUploading(false)
    }
  }

  const handleNavigation = (section) => {
    console.log(`Navigating to ${section}`)
  }

  const handleLogout = () => {
    console.log("Logging out...")
  }

  return (
    <div className="register-image-container">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1 className="logo">User Dashboard</h1>

          <nav className="nav-menu">
            <button className="nav-item" onClick={() => handleNavigation("home")}>
              Home
            </button>
            <button className="nav-item active" onClick={() => handleNavigation("upload")}>
              Upload Image
            </button>
            <button className="nav-item" onClick={() => handleNavigation("assets")}>
              Assets
            </button>
            <button className="nav-item" onClick={() => handleNavigation("history")}>
              History
            </button>
          </nav>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <span className="breadcrumb-item">Home</span>
          <span className="breadcrumb-separator">{">"}</span>
          <span className="breadcrumb-item current">Upload And Register Image</span>
        </div>

        {/* Upload Section */}
        <div className="upload-section">
          <h2 className="upload-title">UPLOAD IMAGE</h2>

          <div
            className={`upload-area ${isDragOver ? "drag-over" : ""} ${selectedFile ? "has-file" : ""}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="upload-content">
              <div className="upload-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.89 22 5.99 22H18C19.1 22 20 21.1 20 20V8L14 2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points="14,2 14,8 20,8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="16"
                    y1="13"
                    x2="8"
                    y2="13"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <line
                    x1="16"
                    y1="17"
                    x2="8"
                    y2="17"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polyline
                    points="10,9 9,9 8,9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p className="upload-text">{selectedFile ? selectedFile.name : "Drag and Drop here"}</p>
            </div>
            <button className="select-file-btn" onClick={handleSelectFileClick}>
            Select file
          </button>
          </div>

          

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            style={{ display: "none" }}
          />

          <button className="ipfs-btn" onClick={handleSendToIPFS} disabled={!selectedFile || isUploading}>
            {isUploading ? "Uploading..." : "Send To IPFS"}
          </button>
        </div>
      </main>
    </div>
  )
}

export default RegisterImage
