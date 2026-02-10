import type { Message } from "@/schemas/room.schemas"
import { useUser } from "reactfire"
import FriendEmail from "./FriendEmail";
import { cn } from "@/lib/utils";

interface Props {
  message: Message,
}


const Chat = ({message}: Props) => {
  const {data: user} = useUser();
  const isFriend = user?.uid !== message.senderId;

  return (
    <div className={
      cn(
        "max-w-40 p-2 rounded-xl",
        isFriend ?  "bg-green-300" : "bg-red-200 ml-auto"
      )
    }>
     
      <p>{message.text}</p>
      <p className="truncate text-xs">{isFriend ? <FriendEmail friendUID={message.senderId}/> : user.email}</p>

    </div>
  )
}
export default Chat