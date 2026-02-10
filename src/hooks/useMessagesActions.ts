import type { LastMessage, Message } from "@/schemas/room.schemas";
import { addDoc, collection, doc, orderBy, query, serverTimestamp, updateDoc } from "firebase/firestore";
import { useFirestore, useFirestoreCollectionData, useUser } from "reactfire"

interface Props {
    roomId: string,
};

const useMessagesActions = ({ roomId }: Props) => {
  const db = useFirestore();
  const {data: user} = useUser();
  const messageRef = collection(db, "rooms", roomId, "messages");
  const messageQuery = query(messageRef, orderBy("timeStamp", "asc"));
  const {data: messages} = useFirestoreCollectionData(messageQuery,{
    suspense: true,
    idField: "id",
  });

  //ADD Message
  const sendMessage = async(text: string)=>{
    if (!user) throw new Error ("useMessagesActions: 401");
    if (!text.trim()) throw new Error ("useMessagesActions: 400");
    const timeStamp = serverTimestamp();
    
    const messageData: Omit<Message, "id"> = {
      senderId: user.uid,
      text,
      timeStamp,
    }

    
    //actualizar last message
    const roomRef = doc(db,"rooms",roomId);
    const lastMessage: LastMessage = {
        senderId: user.uid,
        text,
        timeStamp
        
    };
    
    await Promise.all([
        addDoc(messageRef, messageData),
        updateDoc(roomRef,{lastMessage})
     ])

  };



return{
    messages: messages as Message[],
    sendMessage,
}

}
export default useMessagesActions