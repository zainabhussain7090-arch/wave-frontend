import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function ChangePassword() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        oldPassword: "",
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

        try {

            const response = await axios.post(
                "http://localhost:5000/api/auth/change-password",
                formData
            );

            

            navigate("/dashboard");

        } catch (error) {

            alert(error.response?.data?.message || "Password Change Failed");

        }

    };

    return (

        <div className="container">

            <div className="card">

                <h1>WAVE</h1>

                <h2>Change Password</h2>

                <form onSubmit={handleSubmit}>

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                    />

                    <input
                        type="password"
                        name="oldPassword"
                        placeholder="Old Password"
                        value={formData.oldPassword}
                        onChange={handleChange}
                    />

                    <input
                        type="password"
                        name="newPassword"
                        placeholder="New Password"
                        value={formData.newPassword}
                        onChange={handleChange}
                    />

                    <button type="submit">
                        Change Password
                    </button>

                </form>

                <br />

                <button
                    onClick={() => navigate("/dashboard")}
                >
                    Back
                </button>

            </div>

        </div>

    );

}

export default ChangePassword;
