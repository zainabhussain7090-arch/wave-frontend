import RegisterForm from "../../components/auth/RegisterForm";

function ListenerRegister() {
  return (
    <RegisterForm
      roleLabel="Listener"
      roleId={5}
      subtitle="Create your account and start discovering music on WAVE."
      submitLabel="Register as Listener"
      successMessage="Listener registered successfully."
    />
  );
}

export default ListenerRegister;
