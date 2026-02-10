import { messageZodSchema, type messageZodSchemaType } from "@/lib/zod.schemas"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
} from "@/components/ui/card"
import {
  Field,
  FieldError,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import useMessagesActions from "@/hooks/useMessagesActions"
import { toast } from "sonner"
import { useTransition } from "react"

interface Props {
    roomId: string;
}


const FormMessageChat = ({roomId}:Props) => {
    const [isLoading, starTransition] = useTransition()
    const form = useForm<messageZodSchemaType>({
        resolver: zodResolver(messageZodSchema),
        defaultValues: {
        text: ""
        },
    })
    const {sendMessage} = useMessagesActions({roomId});
    const onSubmit = async (data: messageZodSchemaType) => {
        starTransition(async()=>{
            try {
                await sendMessage(data.text);
                form.reset();
                
            } catch (error) {
                console.error(error)
                toast.error("No se pudo enviar el mensaje")
            }
        })
    };
  return (
    <Card className="my-3">
      <CardContent>
        <form className="space-y-2" onSubmit={form.handleSubmit(onSubmit)}>
         
            <Controller
              name="text"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Input
                    type="string"
                    placeholder="Chatea"
                    {...field}
                    
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
         

          <Button variant={"default"} type="submit" className="w-full" disabled={isLoading}>
             {isLoading? "Enviando Chat" : "Enviar"}
          </Button>
          
        </form>
      </CardContent>
      
    </Card>
  )
}
export default FormMessageChat