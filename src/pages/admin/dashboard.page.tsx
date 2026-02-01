import { Button } from "@/components/ui/button";
import { useAuth, useUser } from "reactfire"

const DashboardPage = () => {
  const auth = useAuth();
  const {data : user} = useUser()
  return (
    <div>
      <h1 className="text-center">Dashboard</h1>
      <p>Welcome, {user?.displayName || "Guest"}</p>
      <p>Email : {user?.email || "Not Provided"}</p>
      <Button onClick={()=>auth.signOut()}>Sign Out</Button>
    </div>
  )
}
export default DashboardPage