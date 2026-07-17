import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

function VerifyEmail() {

    const { token } = useParams();

    const navigate = useNavigate();

    const [message, setMessage] = useState("Verifying your email...");

    useEffect(() => {

        const verifyEmail = async () => {

            try {

                const response = await api.get(
                    `/auth/verify-email/${token}`
                );

                setMessage(response.data.message);

                setTimeout(() => {

                    navigate("/login");

                }, 3000);

            } catch (error) {

                setMessage(

                    error.response?.data?.message ||

                    "Verification failed."

                );

            }

        };

        verifyEmail();

    }, [token, navigate]);

    return (

        <div
            style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                fontSize: "20px",
                fontWeight: "bold"
            }}
        >
            {message}
        </div>

    );

}

export default VerifyEmail;