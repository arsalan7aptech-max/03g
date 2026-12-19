import axios from "axios";
import { useState } from "react";
import { toast } from 'react-toastify';
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export const Login = () => {

    const [email,setEmail] = useState("");
    const [password, setPassword] = useState("");
    const {setUser} = useAuth();
    const Navigate = useNavigate();

    const showPassword = () => {
        const passwordInput = document.getElementById("password");
        const showPasswordCheckbox = document.getElementById("showPassword");

        if (showPasswordCheckbox.checked) {
            passwordInput.type = "text";
        } else {
            passwordInput.type = "password";
        }
    };

    const handleLogin = async (e)=>{
        e.preventDefault();
        try{
            const response = await axios.post("http://localhost:3000/api/login",{
                email,
                password
            }, {
                withCredentials: true
            });
            if(response.data){
                setUser(response.data.user);
                console.log("Login Successfully",response.data.user)
                toast.success("Login Successfully")
                Navigate("/dashboard")
            }
        }catch(error){
            toast.error("Login Failed")
            console.log("Login Failed",error)
        } 
    }
  return (
    <>
        <div className="container my-5">
            <h2 className="text-center">Login Account</h2>
            <hr className="w-50 mx-auto" />
            <div className="w-50 mx-auto bg-dark text-light p-5 rounded">
                <h4 className="text-center">Account Details</h4>
                <hr className="w-50 mx-auto mb-3" />
                <form onSubmit={handleLogin}>
                    <div className="mb-3">
                        <label>Email Address</label>
                        <input type="email" className="form-control" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label>Password</label>
                        <input type="password" className="form-control" placeholder="Enter your password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <div className="mb-3 text-end">
                        <input type="checkbox" className="form-check-input" id="showPassword" onClick={showPassword} /> 
                        <label className="form-check-label" htmlFor="showPassword"> Show Password</label>
                    </div>
                    <div className="text-center">
                        <button className="btn btn-outline-light w-50" type="submit">Login</button>
                    </div>
                </form>
            </div>
        </div>
    </>
  )
}

export default Login
