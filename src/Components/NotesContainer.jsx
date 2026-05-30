import React from 'react'
import './NotesContainer.css'

function NotesContainer({ notes, setNotes }) {
    const handleDelete = (id) => {
        setNotes(notes.filter(note => note.id !== id));
    };

    return (
        <div className="notes-container">
            {notes.map((note) => (
                <div className="note-card" key={note.id}>
                    <div className="note-header">
                        <h3 className="note-title">{note.title}</h3>
                        <span className="note-date">{note.date}</span>
                    </div>
                    <hr className="note-divider" />
                    <p className="note-description">{note.description}</p>
                    <div className="note-footer">
                        <button className="btn-edit">Edit</button>
                        <button className="btn-delete" onClick={() => handleDelete(note.id)}>Delete</button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default NotesContainer