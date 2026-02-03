import * as z from "zod";
import { updateProfile } from 'firebase/auth';

export const loginZodSchema = z.object({
    email: z.string().trim().pipe(z.email("Correo Invalido")),
    password: z.string().min(6,"Contraseña debe tener al menos 6 caracteres"),

});

export type LoginZodSchemaType = z.infer<typeof loginZodSchema>;

export const registerZodSchema = z
.object({
    email: z.string().trim().pipe(z.email("Correo Invalido")),
    password: z.string().min(6,"Contraseña debe tener al menos 6 caracteres"),
    displayName: z.string().min(3, "Nombres Requeridos").max(50, "Los nombres no deben tener más de 50 caracteres"),
    confirmPassword: z.string().min(6,"Contraseña debe tener al menos 6 caracteres")
})
.refine((data) => data.password === data.confirmPassword,{
    message: "Las contraseña no son iguales",
    path:["confirmPassword"]
})

export type registerZodSchemaType = z.infer<typeof registerZodSchema>;

export const updateProfileZodScheme = z.object({
    displayName: z.string().min(3, "Nombres Requeridos").max(50, "Los nombres no deben tener más de 50 caracteres"),
    photoURL: z.url().optional()
});

export type updateProfileZodSchemaType = z.infer<typeof updateProfileZodScheme>;