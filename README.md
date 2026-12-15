# ZapGuard

Aplicação acadêmica que analisa mensagens e aponta sinais que podem indicar golpes ou fraudes. O projeto foi iniciado na disciplina de **Processamento de Linguagem Natural (PLN)** e está sendo retomado na disciplina de **Deep Learning**.

## Integrantes atuais

- Rafael Lima
- Ingrid Ferreira

## Sobre o projeto

O ZapGuard recebe o texto de uma mensagem e usa um modelo BERTimbau ajustado para classificá-la como suspeita ou não suspeita. A interface apresenta o resultado e uma estimativa de confiança.

O resultado é apenas um alerta automático: uma mensagem classificada como não suspeita ainda pode ser fraudulenta. Confirme pedidos e links por canais oficiais.

## Tecnologias

- **Modelo:** BERTimbau (`neuralmind/bert-base-portuguese-cased`) com classificação binária
- **Backend:** Python, FastAPI, PyTorch e Transformers
- **Interface:** React, TypeScript e Vite
- **Dados:** arquivo CSV com as colunas `labels` e `text`

## Estrutura

```text
zapguard_backend/              API e serviço de análise
utils/
  notebooks/
    zapguard_treino.ipynb      Notebook de treinamento
  train_model/
    dataset_pt_completo.csv    Dados usados no treinamento
    zapguard_backend.py        Script de treinamento
frontend/                      Interface web
requirements.txt               Dependências do backend
```

## Executar localmente

### 1. Preparar o modelo

Os pesos do modelo não são incluídos no repositório: a pasta está ignorada pelo Git por causa do tamanho do arquivo. O `model.safetensors` tem mais de 100 MB, acima do limite para um arquivo comum no GitHub.

Treine o modelo pelo notebook em `utils/notebooks/zapguard_treino.ipynb` ou use o artefato treinado da equipe. Coloque os arquivos do modelo e do tokenizador na pasta:

```text
utils/train_model/zapguard_model_final/
```

Essa pasta precisa conter, entre outros arquivos, `config.json`, `model.safetensors`, `tokenizer.json` e `tokenizer_config.json`. Para compartilhar os pesos junto ao GitHub, use Git LFS ou publique o artefato separadamente e documente como obtê-lo.

### 2. Iniciar o backend

No PowerShell, na raiz do projeto:

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Set-Location .\zapguard_backend
..\.venv\Scripts\python.exe main.py
```

O backend ficará disponível em `http://127.0.0.1:8000`. A documentação interativa da API pode ser acessada em `http://127.0.0.1:8000/docs`.

### 3. Iniciar a interface

Em outro terminal, na raiz do projeto:

```powershell
Set-Location .\frontend
npm ci
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Abra `http://127.0.0.1:5173`. Mantenha o backend e a interface rodando em terminais separados.

## Treinar no Google Colab

1. Abra `utils/notebooks/zapguard_treino.ipynb` no Colab.
2. Selecione um ambiente com GPU, se disponível.
3. Envie `utils/train_model/dataset_pt_completo.csv` para o ambiente e ajuste o caminho de leitura no notebook, se necessário.
4. Execute as etapas de treinamento até a exportação do modelo.
5. Baixe a pasta `zapguard_model_final` gerada e coloque-a em `utils/train_model/` no projeto.

O ambiente do Colab é temporário; baixe os arquivos do modelo antes de encerrar a sessão.

## Endpoint de análise

```text
POST /api/v1/analyze
```

Exemplo de corpo da solicitação:

```json
{

[FP #1] "Câmera bastante boa, 10.1mega pixels, 3optical e 5digital dooms. Tenha uma linda férias, fique seguro e espero que você tenha uma boa viagem! Feliz ano novo para vocês dois!",

[FP #2] "SORRY IM STYLE FUCKED APÓS ÚLTIMA NOITE WENT TOBED AT 430 GOT UP 4 WORK AT 630",

[FP #3] "Hey...Great deal...Farm tour 9am a 5pm $95/pax, $50 depósito até 16 de maio",

[FP #4] "Abra o rebtel com o firefox. Quando ele carrega, basta colocar mais sinal no local do nome do usuário, e ele irá mostrar-lhe dois números. O número inferior é o meu número. Uma vez que você escolher esse número, o pin será exibido bem!",

[FP #5] "Olá.Damn esta coisa de Natal.Eu acho que eu decidi manter este mp3 que não funciona.",

[FN #1] "ROMCAPspam Todo mundo ao redor deve estar respondendo bem à sua presença, pois você é tão quente e saindo.",

[FN #2] "O dinheiro que eu ganhei ganhou o número 946 do que eu faço o próximo",

[FN #3] "Você já recebeu seu conteúdo móvel.",

[FN #4] "Get 2 Burger King antes do 1o de Setembro e vá Large ou Super com Coca-Cola e saia um vencedor",

[FN #5] "Você percebe que em cerca de 40 anos, teremos milhares de mulheres velhas correndo com tatuagens?",

[FN #6] "Filthy histórias e meninas esperando por você",

}
```

