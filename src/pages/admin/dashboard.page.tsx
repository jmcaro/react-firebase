import { Button } from "@/components/ui/button";
import { useAuthActions } from "@/hooks/useAuthActions";
import { useUser } from "reactfire"

const DashboardPage = () => {
  
  const {data : user} = useUser()
  const {logout} = useAuthActions()
  return (
    <div>
      <h1 className="text-center">Dashboard</h1>
      <p>Welcome, {user?.displayName || "Guest"}</p>
      <p>Email : {user?.email || "Not Provided"}</p>
      <Button variant={"destructive"} onClick={logout}>Sign Out</Button>
    </div>
  )
}
export default DashboardPage