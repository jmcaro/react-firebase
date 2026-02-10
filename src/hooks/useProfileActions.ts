import { updateProfile } from "firebase/auth";
import { useState } from "react"
import { useUser } from "reactfire";
import { useUserActions } from "./useUserActions";



export const useProfileActions = () => {
    const [loading, setLoading] = useState(false);
    const {data: user} = useUser()
    const {creatOrUpdateUser} = useUserActions();

    const updateUserProfile = async (data:{displayName?:string, photoURL?:string})=>{
        if (!user) {
            throw new Error("El usuario no esta autenticado")
        };
        setLoading(true);
        try {
            await updateProfile(user, {
                displayName: data.displayName || user.displayName,
                photoURL: data.photoURL || user.photoURL
            })
            await creatOrUpdateUser({
                ...user,
                ...data,
            });
            return{success: true};
        } catch (error) {
            console.error("Error al actualizar el perfil", error);
            return{success: false};
        } finally {
            setLoading(false);
        }
    }
  return {
    loading,
    updateUserProfile
  }
}
