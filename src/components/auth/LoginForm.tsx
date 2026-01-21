import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { FirebaseError } from 'firebase/app';
import { useAuth } from '../../contexts/AuthContext';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

const firebaseErrorMessages: Record<string, string> = {
  'auth/user-not-found': 'Käyttäjää ei löydy',
  'auth/wrong-password': 'Väärä salasana',
  'auth/invalid-email': 'Virheellinen sähköpostiosoite',
  'auth/too-many-requests': 'Liian monta yritystä, yritä myöhemmin',
  'auth/invalid-credential': 'Virheelliset kirjautumistiedot',
};

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      if (err instanceof FirebaseError) {
        setError(firebaseErrorMessages[err.code] || 'Kirjautuminen epäonnistui');
      } else {
        setError('Kirjautuminen epäonnistui');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        type="email"
        label="Sähköposti"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Input
        type="password"
        label="Salasana"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <Button type="submit" isLoading={loading} className="w-full">
        Kirjaudu
      </Button>
    </form>
  );
}
