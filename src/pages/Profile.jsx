import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    getProfile,
    updateProfile,
    deactivateAccount
} from "../services/userService";
import { useDispatch, useSelector } from "react-redux";
import { updateUser } from "../redux/slices/authSlice";
function Profile() {

    const navigate = useNavigate();
const dispatch = useDispatch();

const loggedInUser = useSelector((state) => state.auth.user);
const [profile, setProfile] = useState(loggedInUser || {
    full_name: "",
    email: "",
    role: "",
    address: "",
    profile_picture: ""
});
    useEffect(() => {

        const fetchProfile = async () => {

            try {
const response = await getProfile();

dispatch(updateUser(response.data));

setProfile(response.data);
            } catch (error) {

                console.log(error);

            }

        };

        fetchProfile();

    }, []);
useEffect(() => {
    if (loggedInUser) {
        setProfile(loggedInUser);
    }
}, [loggedInUser]);
    const handleChange = (e) => {

        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });

    };

    const handleSave = async () => {
        try {
const response = await updateProfile({
    full_name: profile.full_name,
    email: profile.email,
    address: profile.address,
    profile_picture: profile.profile_picture
});

dispatch(updateUser(response.data.data));

alert("Profile updated successfully!");
        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to update profile."
            );

        }

    };
const handleDeactivate = async () => {

    const confirmed = window.confirm(
        "Are you sure you want to deactivate your account?"
    );

    if (!confirmed) {
        return;
    }

    try {

        const response = await deactivateAccount();

        alert(response.data.message);

        localStorage.clear();

        navigate("/login");

    } catch (error) {

        alert(
            error.response?.data?.message ||
            "Unable to deactivate account."
        );

    }

};
const goBack = () => {

    navigate("/dashboard");

};
    return (

        <div
            style={{
                minHeight: "100vh",
                background: "#121212",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                padding: "40px"
            }}
        >

            <div
                style={{
                    width: "500px",
                    background: "#181818",
                    borderRadius: "18px",
                    padding: "35px",
                    color: "white",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.4)"
                }}
            >

                <h1
                    style={{
                        textAlign: "center",
                        marginBottom: "30px"
                    }}
                >
                    My Profile
                </h1>

                <div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        marginBottom: "25px"
                    }}
                >

                    <img
                        src={
                            profile.profile_picture ||
                            "https://via.placeholder.com/150"
                        }
                        alt="Profile"
                        style={{
                            width: "150px",
                            height: "150px",
                            borderRadius: "50%",
                            objectFit: "cover",
                            border: "4px solid #1DB954"
                        }}
                    />

                </div>

                <label>Full Name</label>

                <input
                    type="text"
                    name="full_name"
                    value={profile.full_name}
                    onChange={handleChange}
                    style={inputStyle}
                />

                <label>Email</label>

                <input
                    type="email"
                    value={profile.email}
                    readOnly
                    style={readOnlyStyle}
                />

                <label>Role</label>

                <input
                    type="text"
                    value={profile.role}
                    readOnly
                    style={readOnlyStyle}
                />

                <label>Address</label>

                <input
                    type="text"
                    name="address"
                    value={profile.address || ""}
                    onChange={handleChange}
                    placeholder="Enter Address"
                    style={inputStyle}
                />

                <label>Profile Picture URL</label>

                <input
                    type="text"
                    name="profile_picture"
                    value={profile.profile_picture || ""}
                    onChange={handleChange}
                    placeholder="Paste Image URL"
                    style={inputStyle}
                />

                <button
                    onClick={handleSave}
                    style={saveButton}
                >
                    Save Profile
                </button>

                <button
                    onClick={goBack}
                    style={backButton}
                >
                    Back to Dashboard
                </button>

            </div>

        </div>

    );

}

const inputStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "8px",
    marginBottom: "18px",
    borderRadius: "8px",
    border: "none",
    background: "#282828",
    color: "white",
    fontSize: "15px"
};

const readOnlyStyle = {
    ...inputStyle,
    background: "#3a3a3a",
    cursor: "not-allowed"
};

const saveButton = {
    width: "100%",
    padding: "13px",
    background: "#1DB954",
    color: "white",
    border: "none",
    borderRadius: "30px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "10px"
};

const backButton = {
    width: "100%",
    padding: "13px",
    marginTop: "15px",
    background: "#404040",
    color: "white",
    border: "none",
    borderRadius: "30px",
    fontSize: "16px",
    cursor: "pointer"
};

export default Profile;