function Logout() {

    const handleLogout = () => {

        localStorage.removeItem("token");

        alert("Logout Successful");

    };

    return (
        <button onClick={handleLogout}>
            Logout
        </button>
    );
}

export default Logout;
