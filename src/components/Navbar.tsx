import {LayoutDashboard, LogOut, MessageCircle, User, AlarmClockIcon} from "lucide-react";
import { NavLink } from "react-router";
import { Button } from "./ui/button";
import { useAuthActions } from "@/hooks/useAuthActions";
import { cn } from "@/lib/utils";

const navigation = [
    {name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    {name: "Chat", href: "/admin/chat", icon: MessageCircle },
    {name: "Profile", href: "/admin/profile", icon: User },
    {name: "Task", href: "/admin/tasks", icon: AlarmClockIcon },
]

const Navbar = () => {
  const {logout} = useAuthActions();  
  return (
    <header className="shadow-md border-b">
        <nav className="p-4 gap-4 flex">
            {
                navigation.map((item)=>(
                    <NavLink key={item.name} to={item.href} 
                    className={({isActive})=>
                        cn(
                            "text-gray-500 hover:text-blue-700 flex items-center gap-2",
                            isActive ? "text-blue-800 font-semibold" : "text-gray-500 hover:text-blue-700 flex items-center gap-2"
                        )} end>
                        <item.icon className="w-5 h-5"/>
                        {item.name}
                    </NavLink>
                ))
            }

            <Button onClick={logout} className="ml-auto">
                <LogOut/>
                Logout
            </Button>
        </nav>

    </header>
  )
}
export default Navbar