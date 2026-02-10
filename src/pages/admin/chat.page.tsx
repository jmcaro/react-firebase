import FormMessageChat from "@/components/chat/FormMessageChat";
import ListRoomChat from "@/components/chat/ListRoomChat"
import MessagesChat from "@/components/chat/MessagesChat"
import { Suspense, useState } from "react"

const ChatPage = () => {
  const [roomId, setRoomId] = useState("");
  const handleSetRoomId = (id:string)=>{
    setRoomId(id);
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 md:gap-y-0 md:gap-x-6" >
      <section>
        Mostrar Rooms
        <Suspense fallback={<div>Cargando Rooms...</div>}>
          <ListRoomChat handleSetRoomId={handleSetRoomId}/>
        </Suspense>
      </section>
      <section>
        Mostrar Mensajes
        {
          roomId ? (
            <Suspense fallback={<div>Cargando Mensajes...</div>}>
              <FormMessageChat roomId={roomId}/>
              <MessagesChat roomId={roomId}/>
            </Suspense>
          ): (
            <div>Selecciona una sala para chatear</div>
          )
        }

      </section>
    </div>
  )
}
export default ChatPage