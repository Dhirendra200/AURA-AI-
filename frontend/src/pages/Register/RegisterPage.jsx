import Card from "../../components/ui/Card";

import AuthHeader from "../../features/auth/components/AuthHeader";
import RegisterForm from "../../features/auth/components/RegisterForm";

const RegisterPage = () => {
  return (
    <Card>
      <AuthHeader
        title="Create Your Account"
        subtitle="Join AURA and start designing beautiful interiors with AI."
      />

      <RegisterForm />
    </Card>
  );
};

export default RegisterPage;