import { useState } from "react"
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import  axios  from 'axios';

const SignUp = () => {

    const [username,setUsername] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [confirmpassword,setConfirmpassword] = useState("")

    const navigate = useNavigate();

    const handleSubmit = async (e)=>{
        e.preventDefault();
        if(password !== confirmpassword){
            toast.error("Password and Confirm Password does not match")
        }
        const res = await axios.post("http://localhost:3000/api/users",{
            username: username,
            email: email,
            password: password
        });
        toast.success("User Registered Successfully")
        navigate("/login")
    }

  return (
    <>
        <div className="container my-5">
            <h2 className="text-center">Create Account</h2>
            <hr className="w-50 mx-auto" />
            <div className="w-50 mx-auto bg-info p-5 rounded">
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label>Username</label>
                        <input type="text" className="form-control" placeholder="Enter Your UserName" value={username} onChange={(e) => setUsername(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label>Email Address</label>
                        <input type="email" className="form-control" placeholder="Enter Your Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label>Password</label>
                        <input type="password" className="form-control" placeholder="Enter Your Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <div className="mb-3">
                        <label>Confirm Password</label>
                        <input type="password" className="form-control" placeholder="Enter Your Confirm Password" value={confirmpassword} onChange={(e) => setConfirmpassword(e.target.value)} />
                    </div>
                    <div className="text-center">
                        <button className="btn btn-success w-50">SignUp</button>
                    </div>
                </form>
            </div>
        </div>
    </>
  )
}
export default SignUp