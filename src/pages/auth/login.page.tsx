import { Button } from "@/components/ui/button";
import { useAuthActions } from "../../hooks/useAuthActions"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

const LoginPage = () => {
  const {loginWithGoogle} = useAuthActions();
  const handleLoginWithGoogle = async()=>{
    const result = await loginWithGoogle();
    if (result.success) {
      console.log("Login Correcto");
      
    } else {
      console.error("Login Fallido:", result.error)
      toast.error("Login Fallido")
    }
  }
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center">Login</CardTitle>
        <CardDescription>Login with Google Account</CardDescription>
      </CardHeader>
      <CardContent>
        ......
      </CardContent>
      <CardFooter>
        <Button onClick={handleLoginWithGoogle} className="w-full">
          Login with Google
        </Button>
      </CardFooter>
    </Card>
  )
}
export default LoginPage