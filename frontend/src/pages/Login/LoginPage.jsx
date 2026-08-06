import Card from "../../components/ui/Card";

import AuthHeader from "../../features/auth/components/AuthHeader";
import LoginForm from "../../features/auth/components/LoginForm";

const LoginPage = () => {
  return (
    <Card>
      <AuthHeader
        title="Welcome Back"
        subtitle="Sign in to continue your AI interior design journey."
      />

      <LoginForm />
    </Card>
  );
};

export default LoginPage;