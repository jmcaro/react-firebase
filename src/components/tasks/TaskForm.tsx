import { useTaskActions } from "@/hooks/useTaskActions"
import { taskZodSchema, type taskZodSchemaType } from "@/lib/zod.schemas"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useTransition } from "react"



const TaskForm = () => {
    const {createTask} = useTaskActions()
    const [isPending, startTransition] = useTransition();
    const form = useForm<taskZodSchemaType>({
        resolver: zodResolver(taskZodSchema),
        defaultValues: {
          tittle: "",
          description: "",
        },
      })
    const onSubmit = async (data: taskZodSchemaType)=> {
    startTransition(async()=>{
        try {
            await createTask(data);
            toast.success("Tarea Creada")
            form.reset();
        } catch (error) {
            console.log(error);
            toast.error("Error al crear la tarea")
            
        }
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center">Task</CardTitle>
        <CardDescription className="text-center">Crear Tarea</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="tittle"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>
                    Título
                  </FieldLabel>
                  <Input
                    type="string"
                    placeholder="Ingresa tu Título"
                    {...field}
                    
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
         
            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                    <FieldLabel>Descripción</FieldLabel>
                  <Input
                    type="string"
                    placeholder="Describe la tarea"
                    {...field}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

          <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? "Creando Tarea" : "Crear Tarea"}
          </Button>
          </FieldGroup>
        </form>
      </CardContent>
      
    </Card>
  )
}
export default TaskForm