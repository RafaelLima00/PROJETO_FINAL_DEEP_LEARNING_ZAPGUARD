import { AnalyzeForm } from '../components/AnalyzeForm';
import { Header } from '../components/Header';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { ResultCard } from '../components/ResultCard';
import { useAnalyze } from '../hooks/useAnalyze';

const getErrorMessage = (status: number) => {
  if (status === 0) {
    return 'Não foi possível conectar ao serviço de análise. Verifique se ele está em execução e tente novamente.';
  }

  if (status === 504) {
    return 'A análise está demorando mais que o esperado. Tente novamente em instantes.';
  }

  return 'Não foi possível concluir a análise. Confira o texto e tente novamente.';
};

export const AnalyzePage = () => {
  const { data, loading, error, analyze, reset } = useAnalyze();

  return (
    <div className="site-shell">
      <Header />

      <main className="main-content">
        <section className="hero-section" aria-labelledby="page-title">
          <div className="hero-copy">
            <p className="eyebrow">MAIS ATENÇÃO, MAIS PROTEÇÃO</p>
            <h1 id="page-title">
              Antes de responder,
              <span> confira a mensagem.</span>
            </h1>
            <p className="hero-description">
              O ZapGuard ajuda a identificar sinais de golpes em mensagens.
              Cole o texto recebido e veja uma orientação clara antes de agir.
            </p>
          </div>
          <div className="hero-note" aria-hidden="true">
            <span className="hero-note-symbol">✓</span>
            <span>Uma pausa pode evitar um golpe.</span>
          </div>
        </section>

        <section className="analysis-card" aria-labelledby="analysis-title">
          <div className="analysis-card-heading">
            <div className="analysis-icon" aria-hidden="true">↳</div>
            <div>
              <p className="card-eyebrow">VERIFICAÇÃO DE MENSAGEM</p>
              <h2 id="analysis-title">Cole a mensagem para verificar</h2>
              <p className="card-description">
                Copie o texto recebido e cole no espaço abaixo.
              </p>
            </div>
          </div>

          <AnalyzeForm
            onSubmit={analyze}
            isLoading={loading}
          />

          {loading && (
            <div className="feedback-panel" role="status" aria-live="polite">
              <LoadingSpinner />
            </div>
          )}

          {error && !loading && (
            <div className="error-panel" role="alert">
              <span className="feedback-symbol" aria-hidden="true">!</span>
              <div>
                <h3>Não foi possível analisar</h3>
                <p>{getErrorMessage(error.status)}</p>
              </div>
            </div>
          )}

          {data && !loading && (
            <div className="result-section" aria-live="polite">
              <div className="result-heading">
                <h3>Resultado da verificação</h3>
                <button
                  type="button"
                  className="text-button"
                  onClick={reset}
                >
                  Fazer outra verificação
                </button>
              </div>
              <ResultCard result={data} />
            </div>
          )}
        </section>

        <section className="project-note" aria-label="Sobre o ZapGuard">
          <span className="project-note-mark" aria-hidden="true">i</span>
          <p>
            O ZapGuard é um projeto acadêmico que usa inteligência artificial
            para ajudar a reconhecer mensagens suspeitas. A análise é uma
            orientação: confirme informações importantes diretamente com a
            instituição ou pessoa envolvida.
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <p>ZapGuard · Mais cuidado ao receber mensagens.</p>
      </footer>
    </div>
  );
};
