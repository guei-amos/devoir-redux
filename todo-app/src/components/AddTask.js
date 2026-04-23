import React from 'react'
import { useState } from "react"
import { useDispatch } from "react-redux"
import { addTask } from "../redux/tasksSlice"

function AddTask() {
     const [text, setText] = useState("")
  const dispatch = useDispatch()

  const handleAdd = () => {
    if (text.trim() === "") return

    dispatch(addTask({
      id: Date.now(),
      description: text,
      isDone: false
    }))

    setText("")
  }

  return (
    <div>
        <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Nouvelle tâche"
        />
        <button onClick={handleAdd}>Ajouter</button>
    </div>
  )
}

export default AddTask
