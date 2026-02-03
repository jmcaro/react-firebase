import CardFooterAuth from "@/components/CardFooterAuth";

import { useAuthActions } from "@/hooks/useAuthActions";
import { registerZodSchema, type registerZodSchemaType } from "@/lib/zod.schemas";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod"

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



const RegisterPage = () => {
  const {loading, register} = useAuthActions()
  const form = useForm<registerZodSchemaType>({
    resolver: zodResolver(registerZodSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      displayName: "",
    },
  });
  const onSubmit = async (data: registerZodSchemaType) => {
    const response = await register(data);
    if (response.error) {
      toast.error("Problemas al registrar la cuenta")
      if (response.error.code === "auth/email-already-in-use") {
        form.setError("email",{
          type: "manual",
          message: "Email ya se encuentra en uso"
        });
      } else {
        console.error(response.error)
      }
    } else {
      console.log("Registro exitoso", data);
      
    }
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center">Registrate</CardTitle>
        <CardDescription className="text-center">Formulario de Registro</CardDescription>
      </CardHeader>
      <CardContent>
        <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>
                    Email
                  </FieldLabel>
                  <Input
                    type="email"
                    placeholder="Ingresa tu Correo electrónico"
                    {...field}
                    
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="displayName"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>
                    Nombres y Apellidos
                  </FieldLabel>
                  <Input
                    type="text"
                    placeholder="Ingrese sus nombres y apellidos"
                    {...field}
                    
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>
                    Contraseña
                  </FieldLabel>
                  <Input
                    type="password"
                    placeholder="Ingresa tu contraseña"
                    {...field}
                    
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="confirmPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>
                    Repetir Contraseña
                  </FieldLabel>
                  <Input
                    type="password"
                    placeholder="Repite tu Contraseña"
                    {...field}
                    
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          <Button variant={"outline"} type="submit" className="w-full" disabled={loading}>
              {loading ? "Registrando..." : "Registrar"}
          </Button>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooterAuth type="register" loading={loading}/>
      
    </Card>
  )
}
export default RegisterPage