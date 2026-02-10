import useMessagesActions from "@/hooks/useMessagesActions"
import Chat from "./Chat";

interface Props {
  roomId:string
};


const MessagesChat = ({roomId}:Props) => {
  const {messages} = useMessagesActions({roomId});  
  return(
    <div className="space-y-2">
      {
        messages.map((message)=>(
          <Chat key={message.id} message={message}/>
        ))
      }

       {/*  <pre>{JSON.stringify(messages,null,2)}</pre> */}
    </div>
  )
}
export default MessagesChat