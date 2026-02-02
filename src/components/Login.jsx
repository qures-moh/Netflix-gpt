import Header from "./Header";
import { useState,useRef } from "react";
import {isFromValidate} from "../utils/validate";
import {auth} from "../utils/firebase";
import {  createUserWithEmailAndPassword,signInWithEmailAndPassword,updateProfile  } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useDispatch} from "react-redux";
import { addUser } from "../utils/userSlice";
const Login = () => {
    const [isLoginForm, setIsLoginForm] = useState(true);
    const email=useRef(null);
    const navigate=useNavigate();
  const dispatch=useDispatch();
  
   
     const password=useRef(null);
     const name=useRef(null);
     
      const [errorMessage,setErrorMessage]=useState(null);
    const isLoginOrSignUp = () => {
        setIsLoginForm(!isLoginForm);
    }
    const handleButtonClick=()=>{
         const message=  isFromValidate(email.current.value,password.current.value);
     setErrorMessage(message);
      if (message) return;
      if(!isLoginForm){
          createUserWithEmailAndPassword(auth, email.current.value,password.current.value)
  .then((userCredential) => {
       updateProfile(auth.currentUser, {
  displayName: name.current.value, photoURL: "https://example.com/jane-q-user/profile.jpg"
}).then(() => {
      const {uid,displayName,email} = auth.currentUser;
         dispatch(addUser({uid:uid,email:email,displayName:displayName}));
     
     
}).catch((error) => {
        console.log("User is not updated")
});
    const user = userCredential.user;
    
  })
  .catch((error) => {
    // const errorCode = error.code;
    // const errorMessage = error.message;
    setErrorMessage(error.message)
    // ..
  });
     }
     else{



signInWithEmailAndPassword(auth, email.current.value,password.current.value)
  .then((userCredential) => {
  
    const user = userCredential.user;

  })
  .catch((error) => {
    // const errorCode = error.code;
    // const errorMessage = error.message;
      setErrorMessage(error.message); 

  });
     }

    }
     
    
    return (
        <div className="relative h-screen w-full">
            <Header />
            <div className="">
                <img className="w-full  h-full absolute -z-10" src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/f562aaf4-5dbb-4603-a32b-6ef6c2230136/dh0w8qv-9d8ee6b2-b41a-4681-ab9b-8a227560dc75.jpg/v1/fill/w_1192,h_670,q_70,strp/the_netflix_login_background__canada__2024___by_logofeveryt_dh0w8qv-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzIwIiwicGF0aCI6Ii9mL2Y1NjJhYWY0LTVkYmItNDYwMy1hMzJiLTZlZjZjMjIzMDEzNi9kaDB3OHF2LTlkOGVlNmIyLWI0MWEtNDY4MS1hYjliLThhMjI3NTYwZGM3NS5qcGciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.FScrpAAFnKqBVKwe2syeiOww6mfH6avq-DRHZ_uFVNw" />
            </div>
            <div className="flex justify-center items-center h-full " >

                <form  onSubmit={(e)=>e.preventDefault()} className=" bg-black/70  p-8 w-full max-w-md" >
                    <h1 className="text-white text-3xl font-bold mb-6 mx-2">{isLoginForm ? "SignIn" : "SignUp"}</h1>
                    {!isLoginForm && <input  type="text" ref={name} placeholder="Full Name" className="p-2 m-2 bg-gray-400 w-full my-2  rounded-lg" />}

                    <input type="text" ref={email} placeholder="Email Address" className="p-2 m-2 bg-gray-400 w-full my-2  rounded-lg" />
                    <input type="text" ref={password} placeholder="Password" className="p-2 m-2 bg-gray-400 w-full  my-3  rounded-lg" />
                    <p className="text-lg text-red-700">{errorMessage}</p>
                    <button className="p-2 m-2  bg-red-700 w-full  rounded-lg" onClick={handleButtonClick}>{isLoginForm ? "SignIn" : "SignUp"}</button>
                    {isLoginForm ? <p className="text-white mt-4 mx-4" >New to Netflix?<span className="font-bold cursor-pointer hover:underline" onClick={isLoginOrSignUp}>Sign up now</span></p> : <p className="text-white mt-4 mx-4" >Already Registered?<span className="font-bold cursor-pointer hover:underline" onClick={isLoginOrSignUp}>Sign In Now</span></p>}
                </form>
            </div>
        </div>

    )
}
export default Login; 