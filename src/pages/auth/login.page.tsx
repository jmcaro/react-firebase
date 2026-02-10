import CardFooterAuth from "@/components/CardFooterAuth";

import { useAuthActions } from "@/hooks/useAuthActions";
import { loginZodSchema, type LoginZodSchemaType } from "@/lib/zod.schemas";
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



const LoginPage = () => {
  const {loading, login} = useAuthActions()
  const form = useForm<LoginZodSchemaType>({
    resolver: zodResolver(loginZodSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const onSubmit = async (data: LoginZodSchemaType) => {
    const response = await login(data);
    if (!response.success) {
      if (response.error?.code === "auth/invalid-login-credentials") {
        /* form.setError("email",{
          type: "manual",
          message: "Email o contraseña incorrectos"
        });
        form.setError("password",{
          type: "manual",
          message: "Email o contraseña incorrectos"
        }); */
        toast.error("Email o Contraseña invalido")
      }
    }
    //console.log(response)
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
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel>
                    Contraseña
                  </FieldLabel>
                  <Input
                    type="password"
                    placeholder="Ingresa tu Contraseña"
                    {...field}
                    
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Iniciando Sesión" : "Login"}
          </Button>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooterAuth type="login" loading={loading}/>
      
    </Card>
  )
}
export default LoginPage