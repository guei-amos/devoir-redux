import { useSelector } from "react-redux"
import Task from "./Task"
import { useState } from "react"

function ListTask() {
  const tasks = useSelector(state => state.tasks)
  const [filter, setFilter] = useState("all")

  const filteredTasks = tasks.filter(task => {
    if (filter === "done") return task.isDone
    if (filter === "notdone") return !task.isDone
    return true
  })

  return (
    <div>
      <h2>Liste des tâches</h2>

      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="all">Tous</option>
        <option value="done">Faits</option>
        <option value="notdone">Non faits</option>
      </select>

      {filteredTasks.map(task => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  )
}

export default ListTask
