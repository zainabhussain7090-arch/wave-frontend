import AppRoutes from "./routes/AppRoutes";
import Reports from "./pages/Admin/Reports";
function App() {
    return <AppRoutes />;
    <Route
    path="/reports"
    element={
        <DashboardLayout>
            {/* Test comments */}
            <Reports />
        </DashboardLayout>
    }
/>
}

export default App;