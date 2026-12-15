import { useState } from 'react';
import type { FormEvent } from 'react';

interface AnalyzeFormProps {
  onSubmit: (message: string) => void;
  isLoading: boolean;
}

export const AnalyzeForm = ({ onSubmit, isLoading }: AnalyzeFormProps) => {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedMessage = message.trim();

    if (!trimmedMessage) {
      setError('Cole uma mensagem antes de iniciar a verificação.');
      return;
    }

    setError('');
    onSubmit(trimmedMessage);
  };

  return (
    <form className="analyze-form" onSubmit={handleSubmit}>
      <div className="input-heading">
        <label htmlFor="message">Mensagem recebida</label>
        <span className="character-count">{message.length} caracteres</span>
      </div>

      <textarea
        id="message"
        spellCheck={false}
        value={message}
        onChange={(event) => {
          setMessage(event.target.value);
          if (error) setError('');
        }}
        disabled={isLoading}
        placeholder="Cole aqui o texto da mensagem que você recebeu..."
        aria-describedby="message-guidance"
        aria-invalid={Boolean(error)}
        rows={7}
      />

      <div className="input-guidance" id="message-guidance">
        <span>Inclua o texto completo para uma análise mais útil.</span>
        {message && (
          <button
            type="button"
            className="clear-button"
            onClick={() => {
              setMessage('');
              setError('');
            }}
            disabled={isLoading}
          >
            Apagar texto
          </button>
        )}
      </div>

      {error && <p className="form-error" role="alert">{error}</p>}

      <button className="analyze-button" type="submit" disabled={isLoading}>
        {isLoading ? (
          <>
            <span className="button-spinner" aria-hidden="true" />
            Verificando mensagem...
          </>
        ) : (
          <>
            Verificar mensagem
            <span className="button-arrow" aria-hidden="true">→</span>
          </>
        )}
      </button>

      <p className="privacy-hint">
        Por segurança, não cole senhas, códigos de acesso ou dados bancários.
      </p>
    </form>
  );
};
