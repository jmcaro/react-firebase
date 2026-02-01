import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useAuth } from "reactfire";

const RegisterPage = () => {

  const auth = useAuth();
  const handleRegisterGoogle = async ()=>{
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      console.log("User signed is sucessfully");
      

    } catch (error) {
      console.log("Error signin in with Google", error);
      
    }
    
  }
  return (
    <div>
      <h1>Registro</h1>
      <button onClick={handleRegisterGoogle}>Sign In Google</button>
    </div>
  )
}
export default RegisterPage