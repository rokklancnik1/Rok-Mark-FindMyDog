import AuthForm from '@/components/auth-form';
import { useAuth } from '@/context/auth-context';
import { validateLogin } from '@/utils/validation';

export default function LoginScreen() {
  const { login } = useAuth();

  return (
    <AuthForm
      mode="login"
      validate={validateLogin}
      onSubmit={({ username, password }) => login(username, password)}
    />
  );
}
