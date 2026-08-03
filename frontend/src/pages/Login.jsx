import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";

function Login() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(

                "http://localhost:5000/api/auth/login",

                {
                    email,
                    password,
                }

            );

            console.log(response.data);

            login(
                response.data.token,
                response.data.user
            );

            alert("Login Successful");

            navigate("/");

        }

        catch (err) {

            alert(

                err.response?.data?.message ||

                "Login Failed"

            );

        }

    };

    return (

       <AuthLayout
        title="Welcome Back"
        subtitle="Sign in to continue monitoring industrial safety."
    >

        <form
            className="auth-form"
            onSubmit={handleLogin}
        >

            <label>

                Email

                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

            </label>

            <label>

                Password

                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

            </label>

            <button
                type="submit"
                className="btn-primary auth-submit"
            >

                Login

            </button>

        </form>

        <div className="auth-footer">

            <p>

                Don't have an account?{" "}

                <Link to="/signup">

                    Create Account

                </Link>

            </p>

        </div>

    </AuthLayout>

    );

}

export default Login;