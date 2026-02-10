import type { UserFirestore } from "@/schemas/user.schemas";
import type { User } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useFirestore } from "reactfire"

export const useUserActions = () => {
    const db = useFirestore();

    const creatOrUpdateUser = async (user: User)=>{
        if(!user) throw new Error ("No existe usuario");
        
        //Referenciar docuemnto de usario en firestore
        const userDocRef = doc(db, "users", user.uid);

        const userData: UserFirestore = {
            email: user.email || "null",
            uid: user.uid,
            displayName: user.displayName || "",
            photoUrl: user.photoURL || "",
        }
        return await setDoc(userDocRef, userData, {
            merge: true,
        })
        
    };

    return {
        creatOrUpdateUser,
    }

 
}
