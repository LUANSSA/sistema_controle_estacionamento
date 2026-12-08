
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function useLogin() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const navigate = useNavigate();

  function redirecionar() {
    console.log({
      email: email,
      senha: senha
    });

    navigate('/reservas');
  }

  return {
    email,
    senha,
    setEmail,
    setSenha,
    redirecionar
  };
}
