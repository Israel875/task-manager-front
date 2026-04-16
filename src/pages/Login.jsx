import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/api/auth/login', { username, password });
      localStorage.setItem('token', response.data.token);
      navigate('/tarefas');
    } catch {
      setErro('Usuário ou senha inválidos');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{
        background: '#1a1a2e',
        border: '1px solid #3a3a5c',
        borderRadius: '16px',
        padding: '40px',
        width: '100%',
        maxWidth: '400px',
      }}>
        <h1 style={{ color: '#7c3aed', marginBottom: '8px', fontSize: '28px' }}>Bem-vindo 👋</h1>
        <p style={{ color: '#888', marginBottom: '28px', fontSize: '14px' }}>Entre na sua conta para continuar</p>

        {erro && (
          <p style={{ color: '#f87171', marginBottom: '16px', fontSize: '14px' }}>{erro}</p>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <input
            placeholder="Usuário"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: '100%' }}
          />
          <input
            placeholder="Senha"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%' }}
          />
          <button
            onClick={handleLogin}
            style={{
              background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
              color: '#fff',
              width: '100%',
              padding: '12px',
              marginTop: '4px',
            }}
          >
            Entrar
          </button>
        </div>

        <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#888' }}>
          Não tem conta?{' '}
          <Link to="/register" style={{ color: '#a855f7', textDecoration: 'none', fontWeight: '600' }}>
            Cadastrar
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;