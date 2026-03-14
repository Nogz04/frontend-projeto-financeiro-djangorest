# 💸 Painel de Controle Financeiro (Frontend)

Este é o repositório do Frontend do nosso sistema de Controle Financeiro. Ele foi criado para ser a interface visual que o usuário enxerga e interage, consumindo os dados diretamente da nossa API Django REST.

Desenvolvido por **Matheus Nogueira** 🚀

---

## 🎨 Tecnologias e Estilo

Foquei em criar uma interface moderna, rápida e responsiva. O projeto roda nas seguintes tecnologias:
* **React** (Biblioteca principal de UI)
* **Vite** (Geração e build do projeto extremamente veloz, adeus ao react-scripts antigo!)
* **Tailwind CSS** (Para fazer toda a estilização e degradês bonitos direto nas classes, sem CSS externo gigante)
* **Axios** (Responsável por fazer as chamadas HTTP para o nosso Backend de forma simples)

---

## ✨ Features do Painel

* **Dashboard de Resumo**: Exibe 3 cards (Receitas, Despesas e Saldo Total). Os valores nunca são somados pelo navegador, eles vêm do cálculo performático do backend.
* **Filtros Avançados**: Uma barra de pesquisa dupla que permite buscar por texto (Categoria ou Descrição) ou filtrar por tipos (Apenas Entradas ou Saídas).
* **Edição ao Vivo**: Ao clicar no ícone de lápis ✏️ em alguma despesa, o formulário é preenchido e a tela rola para cima automaticamente para facilitar a atualização.

---

## 📦 Como rodar esse projeto no seu PC

Se você acabou de clonar este repositório, não se preocupe com o tamanho inicial dele! A mágica do Node faz tudo acontecer:

**1. Faça o Clone e entre na pasta:**
```bash
git clone <URL_DO_FRONTEND_AQUI>
cd frontend-projeto-financeiro-djangorest
cd frontend
```

**2. Instale os Pacotes**
Como ignoramos a imensa pasta `node_modules` no Git, precisamos pedir pro NPM baixar todos os módulos (React, Tailwind, Axios) novos do arquivo `package.json`:
```bash
npm install
```

**3. Inicie a comunicação com o Backend**
Antes de testar o Front, certifique-se de que a API (O projeto Django) está rodando localmente na porta 8000, pois o Axios vai buscar as informações nela (`http://127.0.0.1:8000`).

**4. Suba o ambiente de desenvolvimento**
```bash
npm run dev
```

Pronto! Um link com o site em `localhost:5173` aparecerá no seu terminal. É só clicar e gerenciar as contas!

---
