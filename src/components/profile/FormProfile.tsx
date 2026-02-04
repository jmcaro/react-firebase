import { useProfileActions } from "@/hooks/useProfileActions";
import { updateProfileZodScheme, type updateProfileZodSchemaType } from "@/lib/zod.schemas";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, Controller } from "react-hook-form"
import type { User } from "firebase/auth";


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
import { toast } from "sonner";

interface Props {
  user: User
}



const FormProfile = ({user}:Props) => {
  const{loading, updateUserProfile} = useProfileActions();
  
  const form = useForm<updateProfileZodSchemaType>({
    resolver: zodResolver(updateProfileZodScheme),
    defaultValues: {
      displayName: user?.displayName || "",
      photoURL: user?.photoURL || "",
    },
  })
  const onSubmit = async (data: updateProfileZodSchemaType)=> {
    const result = await updateUserProfile(data);
    if (result.success) {
      toast.success("Perfil actualizado con éxito")
    } else {
      toast.error("Error actualizando el perfil");

    }
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center">Login</CardTitle>
        <CardDescription className="text-center">Login with Google Account</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="displayName"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>
                    Nombres y Apellidos
                  </FieldLabel>
                  <Input
                    type="string"
                    placeholder="Ingresa tus nombres y apellidos"
                    {...field}
                    
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
         
            <Controller
              name="photoURL"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <div className="flex items-center justify-between gap-4">
                    <FieldLabel>Url Imagen</FieldLabel>
                    <div className="w-12 h-12 rounded overflow-hidden border bg-slate-100 flex-shrink-0">
                      {field.value ? (
                        <img
                          src={field.value}
                          alt="Preview"
                          className="w-full h-full object-cover"
                          loading="lazy"
                          onError={(e) =>
                            // fallback simple SVG (color encoded)
                            (e.currentTarget.src =
                              'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><rect width="100%" height="100%" fill="%23e2e8f0"/></svg>')
                          }
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">
                          Sin imagen
                        </div>
                      )}
                    </div>
                  </div>

                  <Input
                    type="url"
                    placeholder="Ingresa tu foto"
                    {...field}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

          <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Actualizando..." : "Actualizar"}
          </Button>
          </FieldGroup>
        </form>
      </CardContent>
      
    </Card>
  )
}
export default FormProfile
