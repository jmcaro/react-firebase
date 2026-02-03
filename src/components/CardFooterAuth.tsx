import { useAuthActions } from "@/hooks/useAuthActions";
import { Button } from "./ui/button"
import { CardFooter } from "./ui/card"
import { toast } from "sonner";
import { Mail } from "lucide-react";
import { Link } from "react-router";

interface Props {
    type: "login" | "register",
    loading: boolean
}

const CardFooterAuth = ({type, loading}:Props) => {
    const isLogin = type === "login";
    const { loginWithGoogle } = useAuthActions();
    const handleLoginWithGoogle = async () => {
        const result = await loginWithGoogle();
        if (result.success) {
            console.log("Login Correcto");

        } else {
            console.error("Login Fallido:", result.error)
            toast.error("Login Fallido")
        }
    }
    return (
        <CardFooter className="flex flex-col items-center gap-4">
            <Button variant={isLogin? "default":"outline"} onClick={handleLoginWithGoogle} className="w-full" disabled={loading}>
                <Mail/>
                {isLogin ? "Login with Google" : "Register with Google"}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
                {isLogin ? "No tienes una cuenta" : "Ya tienes una cuenta"}
                <Link to={isLogin ? "/auth/register" : "/auth/login"}>
                    <Button variant={"link"} className="p0 h-auto font-normal">
                        {isLogin ? "Register" : "Login"}
                    </Button>
                </Link>
            </p>         
        </CardFooter>
    )
}
export default CardFooterAuth