import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { Toaster } from "react-hot-toast";

import App from "./App";
import { store, persistor } from "./redux/store";

ReactDOM.createRoot(document.getElementById("root")).render(
    <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>

            <App />

            <Toaster
                position="top-right"
                reverseOrder={false}
                gutter={10}
                toastOptions={{
                    duration: 3000,

                    style: {
                        background: "#1f2937",
                        color: "#fff",
                        borderRadius: "12px",
                        fontSize: "15px",
                        padding: "14px 18px",
                    },

                    success: {
                        iconTheme: {
                            primary: "#22c55e",
                            secondary: "#fff",
                        },
                    },

                    error: {
                        iconTheme: {
                            primary: "#ef4444",
                            secondary: "#fff",
                        },
                    },
                }}
            />

        </PersistGate>
    </Provider>
);