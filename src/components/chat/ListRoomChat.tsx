import useRoomActions from "@/hooks/useRoomAction"

import RoomChat from "./RoomChat";

interface Props {
    handleSetRoomId: (id:string)=>void
}

const ListRoomChat = ({handleSetRoomId}:Props) => {
  const {rooms} = useRoomActions();
  return (
    <div>
        {
            rooms.map((room)=>(
                <RoomChat key={room.id} room={room} handleSetRoomId={handleSetRoomId} />
            ))
        }
    </div>
  )
}
export default ListRoomChat