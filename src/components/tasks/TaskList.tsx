import { useTaskActions } from "@/hooks/useTaskActions"
import TaskItem from "./TaskItem"

const TaskList = () => {
    const {tasks} = useTaskActions()
  return (
    
    <div>
      {
        tasks.map((task)=>(
          <TaskItem task={task} key={task.id} />
        ))
      }
    </div>
  )
}
export default TaskList