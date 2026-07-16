import "./index.css";
import React from "react";
import ReactDOM from "react-dom/client";

import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import { ThemeProvider, CssBaseline } from "@mui/material";

import { Toaster } from "react-hot-toast";

import App from "./App";
import { store, persistor } from "./redux/store";
import { theme } from "./theme";

ReactDOM.createRoot(document.getElementById("root")).render(
    <Provider store={store}>
        <PersistGate
            loading={null}
            persistor={persistor}
        >
            <ThemeProvider theme={theme}>

                <CssBaseline />

                <App />

                <Toaster
                    position="top-right"
                    reverseOrder={false}
                    gutter={10}
                    toastOptions={{
                        duration: 3000,

                        style: {
                            background: "#273449",
                            color: "#fff",
                            borderRadius: "14px",
                            fontSize: "15px",
                            padding: "14px 18px",
                        },

                        success: {
                            iconTheme: {
                                primary: "#22C55E",
                                secondary: "#fff",
                            },
                        },

                        error: {
                            iconTheme: {
                                primary: "#EF4444",
                                secondary: "#fff",
                            },
                        },
                    }}
                />

            </ThemeProvider>
        </PersistGate>
    </Provider>
);