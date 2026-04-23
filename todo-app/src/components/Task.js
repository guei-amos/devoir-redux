import { useDispatch } from "react-redux"
import { toggleTask, editTask } from "../redux/tasksSlice"
import { useState } from "react"

function Task({ task }) {
  const dispatch = useDispatch()
  const [edit, setEdit] = useState(false)
  const [newDesc, setNewDesc] = useState(task.description)

  return (
    <div>
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />

      {edit ? (
        <>
          <input
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
          />
          <button
            onClick={() => {
              dispatch(editTask({ id: task.id, description: newDesc }))
              setEdit(false)
            }}
          >
            Save
          </button>
        </>
      ) : (
        <>
          <span
            style={{
              textDecoration: task.isDone ? "line-through" : "none"
            }}
          >
            {task.description}
          </span>

          <button onClick={() => setEdit(true)}>Edit</button>
        </>
      )}
    </div>
  )
}

export default Task
