import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function ForgotPassword() {

    const [email, setEmail] = useState("");

    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                "http://localhost:5000/api/auth/forgot-password",
                {
                    email
                }
            );

            setMessage(response.data.message);

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                "Something went wrong."
            );

        }

    };

    return (

        <div className="container">

            <div className="card">

                <h1>🎵 WAVE</h1>

                <h2>Forgot Password</h2>

                <p
                    style={{
                        marginBottom: "20px",
                        color: "#b3b3b3"
                    }}
                >
                    Enter your registered email.
                </p>

                <form onSubmit={handleSubmit}>

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <button type="submit">
                        Send Reset Link
                    </button>

                </form>

                {message && (

                    <p
                        style={{
                            marginTop: "20px",
                            color: "#1DB954"
                        }}
                    >
                        {message}
                    </p>

                )}

                <p style={{ marginTop: "20px" }}>

                    <Link to="/login">
                        Back to Login
                    </Link>

                </p>

            </div>

        </div>

    );
}

export default ForgotPassword;