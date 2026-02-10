import { useFriendInfo } from "@/hooks/useFriendInfo"

interface Props {
    friendUID: string
}

const FriendEmail = ({friendUID}:Props) => {
    const {friend} = useFriendInfo(friendUID);
  return (
    <div>{friend.email}</div>
  )
}
export default FriendEmail