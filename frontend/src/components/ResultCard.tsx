import type { AnalyzeResponse } from '../types/analyze';

interface ResultCardProps {
  result: AnalyzeResponse;
}

export const ResultCard = ({ result }: ResultCardProps) => {
  const confidencePercentage = Math.round(result.confidence * 100);
  const isHighRisk = result.is_phishing;

  return (
    <div className={`result-card ${isHighRisk ? 'result-card-danger' : 'result-card-safe'}`}>
      <div className="result-status">
        <span className="result-symbol" aria-hidden="true">
          {isHighRisk ? '!' : '✓'}
        </span>
        <div>
          <p className="result-label">{isHighRisk ? 'ATENÇÃO' : 'ANÁLISE CONCLUÍDA'}</p>
          <h4>
            {isHighRisk
              ? 'Possíveis sinais de golpe'
              : 'Nenhum sinal claro de golpe encontrado'}
          </h4>
        </div>
      </div>

      <p className="result-explanation">
        {isHighRisk
          ? 'Tenha cuidado. Evite clicar em links, baixar arquivos ou compartilhar informações pessoais. Confirme a solicitação por um canal oficial.'
          : 'A mensagem não apresentou sinais fortes de golpe nesta análise. Ainda assim, confira quem enviou e desconfie de pedidos inesperados.'}
      </p>

      <div className="confidence-block">
        <div className="confidence-heading">
          <span>Confiança estimada da análise</span>
          <strong>{confidencePercentage}%</strong>
        </div>
        <div
          className="confidence-track"
          role="progressbar"
          aria-label="Confiança estimada da análise"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={confidencePercentage}
        >
          <div
            className="confidence-fill"
            style={{ width: `${confidencePercentage}%` }}
          />
        </div>
      </div>

      <p className="result-disclaimer">
        Esta ferramenta oferece uma indicação automática, não uma garantia de segurança.
      </p>
    </div>
  );
};
