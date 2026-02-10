import type { Room } from "@/schemas/room.schemas";
import { collection, query, where } from "firebase/firestore";
import { useFirestore, useFirestoreCollectionData, useUser } from "reactfire"

const useRoomActions = () => {
    const db = useFirestore();
    const {data: user} = useUser();
    console.log(user?.uid);
    

    const roomRef = collection(db,"rooms");
    
    const roomQuery = query(
        roomRef,
        where("participants", "array-contains", user?.uid)
    );
    const {data: rooms} = useFirestoreCollectionData(roomQuery,{
        suspense: true,
        idField: "id"
    })

    return {
        rooms: rooms as Room[]
    }
 
}
export default useRoomActions