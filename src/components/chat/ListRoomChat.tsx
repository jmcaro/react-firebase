import useRoomActions from "@/hooks/useRoomAction"
import { Button } from "../ui/button";

interface Props {
    handleSetRoomId: (id:string)=>void
}

const ListRoomChat = ({handleSetRoomId}:Props) => {
  const {rooms} = useRoomActions();
  return (
    <div>
        {
            rooms.map((room)=>(
                <Button key={room.id} onClick={()=>handleSetRoomId(room.id)}>
                    {room.id}
                </Button>
            ))
        }
    </div>
  )
}
export default ListRoomChat