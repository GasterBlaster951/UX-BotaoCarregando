import { useState, useEffect } from "react";
import "./App.css";

// Componente do Pop-up (Toast)
type ToastProps = {
  message: string;
  onClose: () => void;
};

function Toast({ message, onClose }: ToastProps) {
  return (
    <div className="toast-popup">
      <p className="toast-message">{message}</p>
      <button className="toast-close-btn" onClick={onClose}>
        &times;
      </button>
    </div>
  );
}

// Componente Principal
function App() {
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 3000); // O pop-up some após 3 segundos

      return () => clearTimeout(timer);
    }
  }, [showToast]);

  function handleClick() {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setShowToast(true);
    }, 2000);
  }

  return (
    <div className="App">
      {/* O pop-up será renderizado aqui com a nova mensagem */}
      {showToast && (
        <Toast
          message="Mensagem enviada com sucesso!" // <<< MENSAGEM ATUALIZADA AQUI
          onClose={() => setShowToast(false)}
        />
      )}

      <h1>UX-BotãoCarregando</h1>
      <p>Clique em enviar para a mensagem de forma segura</p>
      <button
        className={`btn ${loading ? "loading" : ""}`}
        onClick={handleClick}
        disabled={loading}
      >
        {loading ? "Enviando..." : "Enviar"}
      </button>
    </div>
  );
}

export default App;