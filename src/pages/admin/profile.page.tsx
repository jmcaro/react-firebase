import FormProfile from "@/components/profile/FormProfile"
import { useProfileActions } from "@/hooks/useProfileActions"

const ProfilePage = () => {
  const{loading, updateUserProfile} = useProfileActions();
  return (
    <div>
      <h1 className="text-2xl font-medium">Profile</h1>
      <FormProfile/>
    </div>
  )
}
export default ProfilePage