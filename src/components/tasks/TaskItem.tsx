import { useTaskActions } from "@/hooks/useTaskActions"
import type { Task } from "@/schemas/task.schemas"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { useTransition } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface Props {
    task : Task
}


const TaskItem = ({task}:Props) => {
  const {deleteTask, toggleTaskCompletion} = useTaskActions();
  const [isPending, startTransition] = useTransition();
  const handleDeleteTask = async ()=>{
    startTransition(async ()=>{
        try {
            await deleteTask(task.id)
            toast.success("Borrado con éxito")
        } catch (error) {
            console.log(error);
            toast.error("Error al borrar tarea");           
        }
    })
  }
  const handleToggleTask = async ()=>{
    startTransition(async()=>{
        try {
            await toggleTaskCompletion(task.id)
            toast.success("Completado!!!")
        } catch (error) {
            console.log(error);
            toast.error("Error");           
        }
    })
  }

  return (
    <Card className="my-2">
        <CardHeader>
            <CardTitle className={
                cn(
                    "text-lg font-semibold",
                    task.completed ? "line-through text-gray-500": "" 
                )
            }>
                {task.tittle}
            </CardTitle>
            <CardAction className="space-x-2">
                <Button onClick={handleToggleTask} variant={"outline"} disabled={isPending}>
                    {!task.completed ? "Completar" : "Reabrir"}
                </Button>
                <Button onClick={handleDeleteTask} variant={"destructive"} disabled={isPending}>Delete</Button>
            </CardAction>
            {
                task.description && (
                    <CardContent>
                        {task.description}
                    </CardContent>
                )
            }
        </CardHeader>
    </Card>
  )
}
export default TaskItem