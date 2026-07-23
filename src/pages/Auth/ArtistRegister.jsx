import RegisterForm from "../../components/auth/RegisterForm";

function ArtistRegister() {
  return (
    <RegisterForm
      roleLabel="Artist"
      roleId={3}
      subtitle="Create your account and start sharing your music with the world."
      submitLabel="Register as Artist"
      successMessage="Artist registered successfully."
    />
  );
}

export default ArtistRegister;
