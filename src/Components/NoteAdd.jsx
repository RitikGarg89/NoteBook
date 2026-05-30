import React, { useState } from 'react'
import './NoteAdd.css'

function NoteAdd({ notes, setNotes, onClose }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [date, setDate] = useState(
        new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    );

    const handleAddNote = () => {
        if (title.trim() !== "" && description.trim() !== "") {
            const id = notes.length > 0 ? Math.max(...notes.map(n => n.id)) + 1 : 1;
            const note = { id, title, description, date };
            setNotes([note, ...notes]);
            setTitle("");
            setDescription("");
            onClose(); // Go back to the dashboard list view
        }
    }

    const handleCancel = () => {
        setTitle("");
        setDescription("");
        onClose(); // Go back to the dashboard list view
    }

    return (
        <div className="add-note-container">
            <div className="input-box">
                <input className='title-input' value={title} onChange={(e) => setTitle(e.target.value)} type="text" placeholder="Title" />
                <hr />
                <textarea className='description-input' value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description"></textarea>
                <div className='buttons'>
                    <button className='add' onClick={handleAddNote}>Add Note</button>
                    <button className='cancel' onClick={handleCancel}>Cancel</button>
                </div>
            </div>
        </div>
    )
}

export default NoteAdd