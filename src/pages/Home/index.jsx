import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [segundos, setSegundos] = useState(3);
  const navigate = useNavigate();

  useEffect(() => {
    // Se a contagem zerar, redireciona para o login
    if (segundos <= 0) {
      navigate('/login');
      return;
    }

    // Cria um temporizador que diminui 1 segundo a cada 1000ms
    const timer = setTimeout(() => {
      setSegundos((prev) => prev - 1);
    }, 1000);

    // Limpa o temporizador se o usuário sair da página antes de acabar
    return () => clearTimeout(timer);
  }, [segundos, navigate]);

  return (
      <p className="text-secondary">
        {segundos !== 1 ? 's' : ''}...
      </p>
  );
}
