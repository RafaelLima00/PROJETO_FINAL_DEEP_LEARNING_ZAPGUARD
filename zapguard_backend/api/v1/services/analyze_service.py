import os
import torch
from pathlib import Path
from transformers import AutoTokenizer, AutoModelForSequenceClassification

# --- BLOCO DE CAMINHO CORRIGIDO ---
# Pega o caminho absoluto de onde este arquivo (analyze_service.py) está
BASE_DIR = Path(__file__).resolve()

# Navega para cima para chegar na raiz do projeto e encontrar a pasta do modelo
# Se o arquivo está em: zapguard_backend/api/v1/services/
# parents[0] = services/ | parents[1] = v1/ | parents[2] = api/ | parents[3] = zapguard_backend/
# Usamos parents[4] para subir até projeto_final_pln-main/ onde está a pasta 'utils'
_MODEL_PATH = BASE_DIR.parents[4] / "utils" / "train_model" / "zapguard_model_final"

# Converte para string absoluta (evita erro de caracteres inválidos no Windows)
_MODEL_DIR = str(_MODEL_PATH.absolute())

# Verificação simples no terminal para te ajudar a debugar
if not os.path.exists(_MODEL_DIR):
    print(f"\n[AVISO] Pasta do modelo não encontrada em: {_MODEL_DIR}")
    print("[DICA] Verifique se a pasta 'utils' está no mesmo nível da 'zapguard_backend'.\n")
else:
    print(f"\n[SUCESSO] Carregando modelo de: {_MODEL_DIR}\n")

# Carrega modelo e tokenizador
_device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
_tokenizer = AutoTokenizer.from_pretrained(_MODEL_DIR, local_files_only=True)
_model = AutoModelForSequenceClassification.from_pretrained(_MODEL_DIR, local_files_only=True).to(_device)
_model.eval()
# --- FIM DO BLOCO CORRIGIDO ---

class AnalyzeService:
    """
    Camada de Serviço (Business Logic).
    Carrega o modelo BERTimbau fine-tunado e executa a inferência real.
    """

    async def evaluate_message(self, message: str) -> dict:
        # Tokeniza a mensagem
        inputs = _tokenizer(
            message,
            padding="max_length",
            truncation=True,
            max_length=128,
            return_tensors="pt"
        ).to(_device)

        # Inferência
        with torch.no_grad():
            outputs = _model(**inputs)

        # Converte logits em probabilidades via softmax
        probs = torch.nn.functional.softmax(outputs.logits, dim=-1)
        spam_prob = probs[0][1].item()

        is_phishing = spam_prob >= 0.5
        confidence = round(spam_prob if is_phishing else (1 - spam_prob), 2)
        alert_msg = "Risco Alto de Fraude" if is_phishing else "Seguro"

        return {
            "is_phishing": is_phishing,
            "confidence": confidence,
            "alert": alert_msg,
        }