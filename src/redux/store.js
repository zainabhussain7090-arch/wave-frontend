import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
    persistStore,
    persistReducer,
} from "redux-persist";
import createWebStorage from "redux-persist/es/storage/createWebStorage";

const storage = createWebStorage("local");
import adminReducer from "./slices/adminSlice";
import authReducer from "./slices/authSlice";

const persistConfig = {
    key: "root",
    storage,
    whitelist: ["auth"], // Only persist auth
};

const rootReducer = combineReducers({
    admin: adminReducer,
    auth: authReducer,
});

const persistedReducer = persistReducer(
    persistConfig,
    rootReducer
);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

export const persistor = persistStore(store);