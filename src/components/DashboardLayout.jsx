import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";

function DashboardLayout({ children }) {

    return (

        <div
            style={{
                display: "flex",
                minHeight: "100vh",
                background: "#111"
            }}
        >

            <Sidebar />

            <div
                style={{
                    marginLeft: "240px",
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    minHeight: "100vh"
                }}
            >

                <Header />

                <main
                    style={{
                        flex: 1,
                        padding: "30px"
                    }}
                >

                    {children}

                </main>

                <Footer />

            </div>

        </div>

    );

}

export default DashboardLayout;