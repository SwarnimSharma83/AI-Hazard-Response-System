import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Link } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";

function Signup() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSignup = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(

                "http://localhost:5000/api/auth/signup",

                {
                    name,
                    email,
                    password,
                }

            );

            alert(response.data.message);

            navigate("/");

        }

        catch (err) {

            alert(

                err.response?.data?.message ||

                "Signup Failed"

            );

        }

    };

    return (

        <AuthLayout
        title="Create Account"
        subtitle="Create your Sentra account to start monitoring industrial safety."
    >

        <form
            className="auth-form"
            onSubmit={handleSignup}
        >

            <label>

                Name

                <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e)=>setName(e.target.value)}
                    required
                />

            </label>

            <label>

                Email

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    required
                />

            </label>

            <label>

                Password

                <input
                    type="password"
                    placeholder="Create a password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    required
                />

            </label>

            <button
                type="submit"
                className="btn-primary auth-submit"
            >

                Create Account

            </button>

        </form>

        <div className="auth-footer">

            <p>

                Already have an account?{" "}

                <Link to="/login">

                    Login

                </Link>

            </p>

        </div>

    </AuthLayout>
    );

}

export default Signup;