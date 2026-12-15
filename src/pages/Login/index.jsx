import styles from './Login.module.scss';
import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Login() {
  // 1. Estados movidos para fora do handleSubmit (nível principal do componente)
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [carregando, setCarregando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCarregando(true);
    setError("");

    try {
      const resposta = await fetch("http://localhost:8000/api/login", { // <-- Use a porta real do seu backend
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({ user, password }),
      });

      const data = await resposta.json();
      console.log(data);

    } catch (err) {
      // 2. Corrigido de 'setErro' para 'setError'
      setError("Não foi possível conectar ao servidor.");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="container min-vh-100 d-flex align-items-center justify-content-center p-3">
      <div className={`row g-0 w-100 ${styles['login-container'] || ''}`}>
        
        <div className="col-md-6 d-none d-md-block bg-light">
          <img
            src="/media/images/jaime_logo.png"
            alt="Logo Jaime"
            className={styles['img-sidebar'] || ''}
          />
        </div>

        <div className="col-md-6 d-flex align-items-center p-4 p-lg-5">
          <form className="w-100" onSubmit={handleSubmit}>
            <h1 className="h3 mb-1 fw-bold text-dark text-center">
              Acesso ao Sistema
            </h1>
            <p className="text-secondary small text-center mb-4">
              Coordenação Pedagógica
            </p>

            {/* Exibe mensagem de erro na tela */}
            {error && (
              <div className="alert alert-danger py-2 small text-center" role="alert">
                {error}
              </div>
            )}

            <div className="form-floating mb-2">
              <input
                type="text"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                className="form-control"
                id="floatingInput"
                placeholder="Usuário"
                required
                autoComplete="off"
              />
              <label htmlFor="floatingInput" className="text-secondary">
                Usuário
              </label>
            </div>

            <div className="form-floating mb-4">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control"
                id="floatingPassword"
                placeholder="Senha"
                required
              />
              <label htmlFor="floatingPassword" className="text-secondary">
                Senha
              </label>
            </div>

            <div className="d-grid">
              <button
                className="btn btn-success btn-lg fw-semibold fs-6 py-2 rounded-1"
                type="submit"
                disabled={carregando}
              >
                {carregando ? "Entrando..." : "Entrar"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
