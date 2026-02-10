import type { Room } from "@/schemas/room.schemas"
import { useUser } from "reactfire"
import { Button } from "../ui/button";
import FriendEmail from "./FriendEmail";

interface Props {
  room: Room,
  handleSetRoomId: (id: string) => void,
}
const RoomChat = ({room, handleSetRoomId}: Props) => {
  const {data: user} = useUser();
  const friendUID = room.participants.find((id)=> id !== user?.uid) || "";

  return (
    <Button onClick={()=>handleSetRoomId(room.id)}>
      <FriendEmail friendUID={friendUID}/>
    </Button>
  )
}
export default RoomChat