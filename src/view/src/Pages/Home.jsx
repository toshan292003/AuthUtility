import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { demoUser, navItems, tags, cases, documents as initialDocuments, notes } from "./homeData"
import apiRequest from "../api/apiRequest"
import "./Home.scss"

function Home() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem("user"))

  const [activeNav, setActiveNav] = useState("Home")
  const [search, setSearch] = useState("")
  const [activeTag, setActiveTag] = useState("All")
  const [documents, setDocuments] = useState(initialDocuments)
  const [notesOpen, setNotesOpen] = useState(true)
  const [profileOpen, setProfileOpen] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [uploadOpen, setUploadOpen] = useState(false)
  const [upload, setUpload] = useState(null)
  const [toast, setToast] = useState("")

  useEffect(() => {
    if (!user) {
      navigate("/")
    }
  }, [user])

  // Mock upload progress
  useEffect(() => {
    if (!upload || upload.progress >= 100) return
    const timer = setTimeout(() => {
      setUpload((u) => ({ ...u, progress: Math.min(u.progress + 10, 100) }))
    }, 200)
    return () => clearTimeout(timer)
  }, [upload])

  // Auto-hide toast
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(""), 2500)
    return () => clearTimeout(timer)
  }, [toast])

  const query = search.trim().toLowerCase()
  const matches = (text) => text.toLowerCase().includes(query)

  const visibleCases = cases.filter((c) => matches(c.name))
  const visibleDocs = documents.filter(
    (d) => (activeTag === "All" || d.tag === activeTag) && (matches(d.title) || matches(d.caseName))
  )

  const hour = new Date().getHours()
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening"
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })
  const initials = user.userName.slice(0, 2).toUpperCase()
  const totalNotes = documents.reduce((sum, d) => sum + d.notes, 0)
  const processing = documents.filter((d) => d.status !== "Searchable").length

  const startUpload = (fileName) => {
    setUpload({ name: fileName, progress: 0 })
    setUploadOpen(true)
  }

  const closeUpload = () => {
    if (upload && upload.progress >= 100) {
      const isWord = upload.name.toLowerCase().endsWith(".docx")
      const newDoc = {
        id: Date.now().toString(),
        title: upload.name,
        type: isWord ? "DOCX" : "PDF",
        caseName: "Unassigned",
        tag: "Drafts",
        status: "Searchable",
        notes: 0,
        updatedAt: "Just now",
        pinned: false,
      }
      setDocuments((prev) => [newDoc, ...prev])
    }
    setUploadOpen(false)
    setUpload(null)
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) startUpload(file.name)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) startUpload(file.name)
  }

  const togglePin = (id) => {
    setDocuments((prev) => prev.map((d) => (d.id === id ? { ...d, pinned: !d.pinned } : d)))
  }

  const handleLogout = () => {
    try {
      const response = apiRequest("/auth/logout", "POST", { authorization: `Bearer ${localStorage.getItem("access_token")}` })
      if (!response.success || response.status !== 200) {
        localStorage.removeItem("access_token")
        localStorage.removeItem("user")
        navigate("/")
      }
    }
    catch (error) {
      console.error("Error logging out:", error)
    }
  }

  return (
    <div
      className={`home ${notesOpen ? "" : "home--notes-closed"}`}
      onDragEnter={(e) => {
        if (uploadOpen) return
        e.preventDefault()
        setDragging(true)
      }}
    >
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <span className="logo-mark">B</span>
          BriefNote
        </div>

        <nav className="nav">
          {navItems.map((item) => (
            <button
              key={item}
              className={`nav-item ${activeNav === item ? "active" : ""}`}
              onClick={() => setActiveNav(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="privacy-badge">
          <strong>
            <span className="badge-dot" />
            End-to-end encrypted
          </strong>
          <p>Only you and the people you invite can read your files.</p>
        </div>
      </aside>

      <div className="main">
        {/* Top header */}
        <header className="topbar">
          <div className="search">
            <input
              type="text"
              placeholder="Search cases, documents, or notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="topbar-actions">
            <button className="btn btn-ghost" onClick={() => setNotesOpen((o) => !o)}>
              {notesOpen ? "Hide notes" : "Show notes"}
            </button>
            <button className="btn btn-ghost" onClick={() => setToast("New case form opens here")}>
              + New Case
            </button>
            <button className="btn btn-primary" onClick={() => setUploadOpen(true)}>
              + Upload Document
            </button>

            <div className="profile">
              <button className="profile-btn" onClick={() => setProfileOpen((o) => !o)}>
                <span className="avatar">{initials}</span>
                <span className="profile-meta">
                  <strong>{user.userName}</strong>
                  <small>{user.email}</small>
                </span>
                <span className="role-pill">{user.role}</span>
              </button>

              {profileOpen && (
                <div className="profile-menu">
                  <strong>{user.userName}</strong>
                  <dl>
                    <dt>Email</dt>
                    <dd>{user.email}</dd>
                    <dt>Role</dt>
                    <dd>{user.role}</dd>
                    <dt>Age</dt>
                    <dd>{user.age}</dd>
                    <dt>User ID</dt>
                    <dd className="mono">{user.id}</dd>
                  </dl>
                  <button className="logout" onClick={handleLogout}>Log out</button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="content">
          {/* Greeting + stats */}
          <section className="greeting">
            <h1>{greeting}, {user.userName}</h1>
            <p>{today}</p>
          </section>

          <section className="stats">
            <div className="stat"><span>Active cases</span><strong>{cases.length}</strong></div>
            <div className="stat"><span>Documents</span><strong>{documents.length}</strong></div>
            <div className="stat"><span>Notes</span><strong>{totalNotes}</strong></div>
            <div className="stat"><span>Processing</span><strong>{processing}</strong></div>
          </section>

          {/* Pinned cases */}
          <section>
            <div className="section-head">
              <h2>Active Cases</h2>
              <span>{visibleCases.length} cases</span>
            </div>
            <div className="case-grid">
              {visibleCases.map((c) => (
                <article className="case-card" key={c.id}>
                  <strong>{c.name}</strong>
                  <div className="case-meta">
                    <span>{c.docCount} documents</span>
                    <span>Updated {c.updatedAt}</span>
                  </div>
                </article>
              ))}
              {visibleCases.length === 0 && <p className="empty">No cases match your search.</p>}
            </div>
          </section>

          {/* Tag filters */}
          <section className="chips">
            {tags.map((tag) => (
              <button
                key={tag}
                className={`chip ${activeTag === tag ? "active" : ""}`}
                onClick={() => setActiveTag(tag)}
              >
                {tag}
              </button>
            ))}
          </section>

          {/* Recent documents */}
          <section>
            <div className="section-head">
              <h2>Recent Documents</h2>
              <span>{visibleDocs.length} files</span>
            </div>

            <div className="doc-table">
              <div className="doc-row doc-row--head">
                <span>Document</span>
                <span>Case</span>
                <span>Status</span>
                <span>Notes</span>
                <span>Last edited</span>
                <span />
              </div>

              {visibleDocs.length === 0 && (
                <div className="empty">No documents match your filters.</div>
              )}

              {visibleDocs.slice(0, 8).map((doc) => (
                <div className="doc-row" key={doc.id}>
                  <div className="doc-title">
                    <span className={`file-type file-type--${doc.type.toLowerCase()}`}>{doc.type}</span>
                    <div>
                      <strong>{doc.title}</strong>
                      <small>{doc.tag}</small>
                    </div>
                  </div>
                  <span className="doc-case">{doc.caseName}</span>
                  <span className={`status ${doc.status === "Searchable" ? "status--ok" : "status--busy"}`}>
                    {doc.status}
                  </span>
                  <span className={`note-count ${doc.notes ? "" : "note-count--zero"}`}>
                    {doc.notes ? `${doc.notes} notes` : "No notes"}
                  </span>
                  <span className="doc-date">{doc.updatedAt}</span>
                  <button
                    className={`pin ${doc.pinned ? "pin--on" : ""}`}
                    onClick={() => togglePin(doc.id)}
                    title={doc.pinned ? "Unpin" : "Pin"}
                  >
                    {doc.pinned ? "★" : "☆"}
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Collapsible notes panel */}
      {notesOpen && (
        <aside className="notes-panel">
          <div className="panel-head">
            <h3>Recent Notes</h3>
            <button className="icon-btn" onClick={() => setNotesOpen(false)} aria-label="Collapse notes">
              ›
            </button>
          </div>

          {notes.map((note) => (
            <article className="note-card" key={note.id}>
              <p>“{note.text}”</p>
              <div className="note-meta">
                <span>{note.docTitle}</span>
                <button
                  className="page-link"
                  onClick={() => setToast(`Opening page ${note.page} of ${note.docTitle}`)}
                >
                  p. {note.page}
                </button>
              </div>
              <small>{note.createdAt}</small>
            </article>
          ))}
        </aside>
      )}

      {/* Drag and drop overlay */}
      {dragging && (
        <div
          className="drop-overlay"
          onDragOver={(e) => e.preventDefault()}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          <div className="drop-hint">Drop your PDF or DOCX to upload</div>
        </div>
      )}

      {/* Upload modal */}
      {uploadOpen && (
        <div className="modal-backdrop" onClick={closeUpload}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="panel-head">
              <h3>Upload Document</h3>
              <button className="icon-btn" onClick={closeUpload} aria-label="Close">×</button>
            </div>

            {!upload ? (
              <label className="dropzone" onDragOver={(e) => e.preventDefault()} onDrop={handleDrop}>
                <input type="file" accept=".pdf,.docx" onChange={handleFileChange} hidden />
                <strong>Drag a file here or click to browse</strong>
                <span>PDF or DOCX, up to 50 MB</span>
              </label>
            ) : (
              <div className="upload-progress">
                <strong>{upload.name}</strong>
                <div className="bar">
                  <div style={{ width: `${upload.progress}%` }} />
                </div>
                <span>
                  {upload.progress < 100
                    ? "Uploading and running OCR..."
                    : "Ready. Searchable and added to Recent Documents."}
                </span>
                {upload.progress >= 100 && (
                  <button className="btn btn-primary" onClick={closeUpload}>Done</button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

export default Home