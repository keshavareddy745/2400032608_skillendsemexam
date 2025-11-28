import { useEffect, useState } from "react"
import "./App.css"

const STORAGE_KEY = "student_notes"

function App() {
  const [notes, setNotes] = useState([])
  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) setNotes(parsed)
      } catch {}
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  }, [notes])

  const resetForm = () => {
    setTitle("")
    setBody("")
    setEditingId(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const t = title.trim()
    const b = body.trim()
    if (!t && !b) return
    if (editingId) {
      setNotes((prev) =>
        prev.map((n) => (n.id === editingId ? { ...n, title: t, body: b } : n))
      )
    } else {
      const id = Date.now().toString()
      setNotes((prev) => [{ id, title: t, body: b }, ...prev])
    }
    resetForm()
  }

  const handleEdit = (note) => {
    setEditingId(note.id)
    setTitle(note.title)
    setBody(note.body)
  }

  const handleDelete = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id))
    if (editingId === id) resetForm()
  }

  const handleCancel = () => {
    resetForm()
  }

  return (
    <div className="notes-app">
      <h1>Student Notes</h1>
      <form className="note-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Write your note..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={6}
        />
        <div className="actions">
          <button type="submit">{editingId ? "Update Note" : "Add Note"}</button>
          {editingId && (
            <button type="button" className="secondary" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <h2>Saved Notes</h2>
      {notes.length === 0 ? (
        <p className="empty">No notes saved yet.</p>
      ) : (
        <ul className="notes-list">
          {notes.map((n) => (
            <li key={n.id} className="note-item">
              <div className="note-content">
                <strong className="note-title">{n.title || "Untitled"}</strong>
                {n.body && <p className="note-body">{n.body}</p>}
              </div>
              <div className="note-actions">
                <button onClick={() => handleEdit(n)}>Edit</button>
                <button className="danger" onClick={() => handleDelete(n.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default App
