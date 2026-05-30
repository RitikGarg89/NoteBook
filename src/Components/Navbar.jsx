import React from 'react'
import './Navbar.css'

function Navbar({ onAddClick }) {
    return (
        <nav className='navbar'>
            <div className='navbar-brand'>
                <h3>NotesBook</h3>
            </div>
            <div className='navbar-title'>
                <h3>Your Notes</h3>
            </div>
            <div className='navbar-actions'>
                <button className='btn-add-note' onClick={onAddClick}>+ Add Note</button>
            </div>
        </nav>
    )
}

export default Navbar