
import React, { useEffect, useState } from "react";
import { Button } from "./button";
import { toast } from "sonner";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useSelector } from "react-redux";

const Signup = () => {
    const [input, setInput] = useState({
        username: "",
        email: "",
        password: "",
    });
    const{user}= useSelector(store=>store.auth);
    const [loading, setloading] = useState(false);

        const navigate= useNavigate();
    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    }

    const SignupHandler = async (e) => {
        e.preventDefault();
        console.log(input);
        try {
            setloading(true);
            const res = await axios.post('http://localhost:8000/api/v1/user/register', input, {
                headers: {
                    'Content-Type': 'application/json'
                },
                withCredentials: true
            });
            /* Need to fix this path and login */
            if (res.data.success) {
                toast.success(res.data.message);
                  navigate("/login");
                setInput({
                    username: "",
                    email: "",
                    password: "",
                })
            }
        }
        catch (error) {
            console.log(error);
            toast.error(error.response.date.message);
        }
        finally {
            setloading(false);
        }
    }
     useEffect(()=>{
            if(user){
                navigate("/");
            }
        },[])
    return (
        <div className='flex items-center w-screen h-screen justify-center'>
            <form onSubmit={SignupHandler} action="" className='shadow-lg flex flex-col gap-5 p-8'>
                <div className="my-4">
                    <h1 className="text-center font-bold text-xl">LOGO</h1>
                    <p className="text-small text-center">Signup to see photos and videos from your friends</p>
                </div>

                <div>
                    <span className="py-2 font-medium">Username</span><br></br>
                    <input
                        type="text"
                        name="username"
                        value={input.username}
                        onChange={changeEventHandler}
                        className="focus-visible:ring-transparent"></input>
                </div>
                <div>
                    <span className="py-2 font-medium">Email</span><br></br>
                    <input type="email"
                        name="email"
                        value={input.email}
                        onChange={changeEventHandler}
                        className="focus-visible:ring-transparent"></input>
                </div>
                <div>
                    <span className="py-2 font-medium">Password</span><br></br>
                    <input type="password"
                        name="password"
                        value={input.password}
                        onChange={changeEventHandler}
                        className="focus-visible:ring-transparent"></input>
                </div>
                {
                    loading?(
                        <Button>
                            <Loader2 className='mr-2 h-4 w-4 animate-spin'/>
                            Please wait
                        </Button>
                    ) : (
                         <Button type="submit">Signup</Button>
                    )
                }
                <span className='text-center'>Already have an account? <Link to="/login" className='text-blue-600'>Login</Link></span>
            </form>
        </div>
    )
}

export default Signup;