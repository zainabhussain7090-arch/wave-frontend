import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        password: "",
        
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

            const response = await axios.post(
                "http://localhost:5000/api/auth/register",
                formData
            );

        

            navigate("/login");

        } catch (error) {

            alert(error.response?.data?.message || "Registration Failed");

        }

    };

    return (

        <div className="container">

            <div className="card">

                <h1>🎵 WAVE</h1>

<h2>Create your account</h2>

<p style={{ marginBottom: "25px", color: "#b3b3b3" }}>
    Join WAVE and start your journey.
</p>

                <h2>Register</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="full_name"
                        placeholder="Full Name"
                        value={formData.full_name}
                        onChange={handleChange}
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                    />

                

                    <button type="submit">
    Create Account
</button>

                </form>

<p>
    Already have an account?
    <Link to="/login"> Login</Link>
</p>

<p
    style={{
        fontSize: "12px",
        marginTop: "30px",
        color: "#777"
    }}
>
    © 2026 WAVE. All rights reserved.
</p>

            </div>

        </div>

    );
}

export default Register;
