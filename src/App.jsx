import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import NoteAdd from './Components/NoteAdd'
import NotesContainer from './Components/NotesContainer'

function App() {
    const [notes, setNotes] = useState([
        {
            id: 1,
            title: "Project Architecture",
            date: "May 30",
            description: "Built using MERN Stack with clean folder separation. The frontend uses React 19, Vite, and custom HSL glassmorphism design tokens in vanilla CSS."
        },
        {
            id: 2,
            title: "Weekly Grocery List",
            date: "May 29",
            description: "Organic avocados, fresh blueberries, unsweetened almond milk, dark chocolate (85% cocoa), baby spinach, Greek yogurt, and sourdough bread."
        },
        {
            id: 3,
            title: "Meeting Notes",
            date: "May 28",
            description: "Discussed styling strategies. Standardized on a gorgeous custom dark theme over standard Tailwind palettes. Next feature sprint starts on Monday."
        }
    ]);
    
    const [isAdding, setIsAdding] = useState(false);

    return (
        <>
            <Navbar onAddClick={() => setIsAdding(true)} />
            <div className='add-note-area'>
                {isAdding ? (
                    <NoteAdd notes={notes} setNotes={setNotes} onClose={() => setIsAdding(false)} />
                ) : (
                    <NotesContainer notes={notes} setNotes={setNotes} />
                )}
            </div>
        </>
    )
}

export default App