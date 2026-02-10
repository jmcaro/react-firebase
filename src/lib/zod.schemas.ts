
import * as z from "zod";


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
    photoURL: z.union([z.url("Ingrese una URL valida"),z.literal("")]).optional(),
});

export type updateProfileZodSchemaType = z.infer<typeof updateProfileZodScheme>;

export const taskZodSchema = z.object({
    tittle: z.string().min(1, "Título Requerido").max(100, "Los títulos no deben tener más de 50 caracteres"),
    description: z.string().max(500, "La descripción no debe tener más de 50 caracteres").optional(),
});
export type taskZodSchemaType = z.infer<typeof taskZodSchema>;

export const messageZodSchema = z.object({
    text: z.string().trim().min(1,"Escriba algo por favor")
})
export type messageZodSchemaType = z.infer<typeof messageZodSchema>