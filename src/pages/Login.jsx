import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/slices/authSlice";
import { login } from "../services/authService";
import { DASHBOARD, FORGOT_PASSWORD, REGISTER } from "../constants/route_constants";
function Login() {

    const navigate = useNavigate();
const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
const handleSubmit = async (e) => {

    e.preventDefault();

    try {

        const response = await login(formData);

        dispatch(loginSuccess(response));
        console.log("Login Response:", response);

        if (response.must_change_password) {

            navigate("/change-password");

        } else {
            navigate("/dashboard");
        }

    } catch (error) {

        console.error("Login error:", error);

        alert(
            error.response?.data?.message ||
            "An error occurred during login. Please try again."
        );
    }
};
    return (

        <div className="container">
            <div className="card">
                <h1>🎵 WAVE</h1>
                <h2>Welcome Back</h2>
                <p
                    style={{
                        marginBottom: "25px",
                        color: "#b3b3b3"
                    }}
                >
                    Sign in to continue.
                </p>

                <form onSubmit={handleSubmit}>

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        Sign In
                    </button>

                </form>

                <p>
                    <Link to={FORGOT_PASSWORD}>
                        Forgot Password?
                    </Link>
                </p>

                <p>
                    Don't have an account?
                    <Link to={REGISTER}> Register</Link>
                </p>

                <p
                    style={{
                        fontSize: "12px",
                        marginTop: "25px",
                        color: "#777"
                    }}
                >
                    © 2026 WAVE. All rights reserved.
                </p>

            </div>

        </div>

    );
}

export default Login;