import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import axios from "axios";

function ResetPassword() {

    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const token = searchParams.get("token");

    const [formData, setFormData] = useState({
        newPassword: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!token) {
            alert("Invalid or expired reset link.");
            return;
        }

        try {

            const response = await axios.post(
                "http://localhost:5000/api/auth/reset-password",
                {
                    token,
                    newPassword: formData.newPassword
                }
            );

            alert(response.data.message);

            navigate("/login");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Password reset failed."
            );

        }

    };

    return (

        <div className="container">

            <div className="card">

                <h1>🎵 WAVE</h1>

                <h2>Reset Password</h2>

                <p
                    style={{
                        marginBottom: "25px",
                        color: "#b3b3b3"
                    }}
                >
                    Enter your new password.
                </p>

                <form onSubmit={handleSubmit}>

                    <input
                        type="password"
                        name="newPassword"
                        placeholder="New Password"
                        value={formData.newPassword}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        Reset Password
                    </button>

                </form>

                <p>
                    <Link to="/login">
                        Back to Login
                    </Link>
                </p>

            </div>

        </div>

    );

}

export default ResetPassword;