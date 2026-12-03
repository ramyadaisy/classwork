import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../components/api";
import "../App.css";
import { jwtDecode } from "jwt-decode";
function Login() {
  // const[email, setEmail] = useState("");
  // const[password, setPassword] = useState("");
  const location = useLocation();
  const [logindata, setLogindata] = useState({
    email:"",
    password:""
  })
  const navigate = useNavigate();
  function handlechange(e){
    e.preventDefault();
    setLogindata({
      ...logindata,
      [e.target.name]:e.target.value
  })
  }
  const formsubmit = async(e) => {
    e.preventDefault();
    try{
        const response = await API.post("api/users/login", logindata)

        if(response.data.success === true){
            localStorage.setItem("token", response.data.token)

            const decode = jwtDecode(response.data.token)
            console.log(decode)

            if(decode.role == "admin"){
                alert("Login successful");
                navigate("/adminlayout/dashboard", {
                    state: response.data.user
                })
            }else{
                alert("Login successful");
                navigate("/dashboard", {
                    state: response.data.user
                })
            }
        }
    }catch(error){
    if(error.response){
        console.log(error.response.data)
    }else{
        console.log(error.message)
    }
}
}
    
  
  return (
    <>
    {/* <input type="email" placeholder="Enter your email" required value={email} onChange={(e) => setEmail(e.target.value)} />
    <input type="password" placeholder="Enter your password" required value={password} onChange={(e) => setPassword(e.target.value)} />
    <button type="submit" onClick={ console.log({ email, password })}>Submit</button>
    <button type="submit" onClick={() => print()}>Submit</button>
    */}
    <form onSubmit={formsubmit}>
      <h2>Login</h2>
      <input type="email" placeholder="Enter your email" required name="email" onChange={handlechange} />
      <input type="password" placeholder="Enter your password" required name="password" onChange={handlechange} />
      <button type="submit">Submit</button> 
    </form>
    </>
    );
}
export default Login;