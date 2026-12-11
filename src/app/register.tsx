import AuthForm from '@/components/auth-form';
import { useAuth } from '@/context/auth-context';
import { validateRegistration } from '@/utils/validation';

export default function RegisterScreen() {
  const { register } = useAuth();

  return (
    <AuthForm
      mode="register"
      validate={validateRegistration}
      onSubmit={({ username, password }) => register(username, password)}
    />
  );
}
