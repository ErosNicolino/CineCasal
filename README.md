# 🎬 CINE CASAL

<p align="center">
  <img src="public/image.png" alt="Cine Casal - Tela Inicial" width="100%" style="border-radius: 10px"/>
</p>

> **“O que vamos assistir hoje?”** 🍿

Aplicação web desenvolvida em **React** para ajudar casais a organizarem, acompanharem e decidirem suas maratonas de filmes e sagas.
O Cine Casal permite criar coleções personalizadas, acompanhar o progresso filme por filme, atribuir notas individuais e até **sortear automaticamente** o próximo filme da noite.

O projeto foi desenvolvido com forte foco em **Experiência do Usuário (UX)**, **Clean Code** e na **simulação de um ambiente full-stack local**.

---

## 🚀 Funcionalidades

### 📚 Gestão de Coleções

* **Criação Personalizada:** Cadastre novas sagas com título, capa, sinopse e uma lista de filmes totalmente customizável.
* **Progresso Detalhado:** Controle individual de cada filme por meio de checkboxes.
* **Automação Inteligente:** Ao marcar todos os filmes, a saga é automaticamente concluída.
* **Contador Visual:** Acompanhe rapidamente o progresso na tela inicial (ex: `2/5 assistidos`).

### ⭐ Sistema de Avaliação (Casal)

* **Notas Decimais:** Avaliações de `0.0` a `10.0`.
* **Dupla Avaliação:** Campos separados para cada pessoa do casal.
* **Trava de Spoiler:** As notas só ficam visíveis após a saga ser concluída.

### 🎲 Extras

* **Sorteador Inteligente:** Escolhe aleatoriamente apenas entre sagas ainda não concluídas.
* **Busca em Tempo Real:** Filtragem instantânea por título.
* **UI Cinema Dark:** Interface imersiva com tema escuro, efeitos de *blur* e *grayscale* para itens assistidos.

---

## 🛠️ Stack Tecnológica

* **Core:** React + Vite
* **Estilização:** Tailwind CSS
* **Ícones:** Lucide React
* **Backend (Simulado):** JSON Server (API REST local)
* **Lógica:** React Hooks (`useState`, `useEffect`) e Fetch API

---

## 📂 Estrutura do Projeto

O projeto adota uma arquitetura simples e objetiva, focada na composição de componentes e em um fluxo único de dados.

```
cine-casal/
├── public/
│   ├── covers/          # Capas das sagas (ex: matrix.jpg)
│   ├── cine.ico         # Favicon
│   └── image.png        # Screenshot exibido no README
├── src/
│   ├── assets/          # Assets estáticos do build
│   ├── App.jsx          # Lógica principal e componentes (modais, listas, sorteador)
│   ├── main.jsx         # Ponto de entrada da aplicação
│   └── index.css        # Configurações do Tailwind CSS
├── db.json              # Banco de dados local (JSON Server)
└── arquivos de configuração
```

---

## ▶️ Como Executar

Este projeto requer **dois terminais rodando simultaneamente**:
um para o front-end e outro para o back-end simulado.

### Pré-requisitos

* Node.js instalado.

### Passo 1: Clonar e instalar dependências

* Clone o repositório
* Acesse a pasta do projeto
* Execute `npm install`

### Passo 2: Iniciar o Backend (Terminal 1)

* Execute: `npx json-server --watch db.json --port 3000`
* A API local será iniciada na porta **3000**

### Passo 3: Iniciar o Frontend (Terminal 2)

* Execute: `npm run dev`
* Acesse: **[http://localhost:5173](http://localhost:5173)**

---

## 🖼️ Como Adicionar Capas

Para que as imagens apareçam corretamente nos cards:

1. Salve os arquivos `.jpg` ou `.png` na pasta:
   **public/covers/**
2. Ao criar uma coleção no site, informe apenas o nome do arquivo.

**Exemplo:**
Imagem salva como `shrek.jpg` → digite `shrek.jpg` no campo de imagem.

---

## 🧠 Aprendizados e Conceitos Aplicados

Este projeto consolidou conhecimentos importantes, como:

* **Optimistic UI:** Atualizações instantâneas na interface antes da resposta do servidor.
* **Gerenciamento de Estado Complexo:** Manipulação de estruturas aninhadas (filmes dentro de sagas).
* **CRUD Completo:** Create, Read, Update (parcial e total) e Delete via Fetch API.
* **Design Responsivo:** Layout em grid adaptável (2 colunas no mobile até 6 colunas no desktop).
* **Simulação Full-Stack:** Integração realista entre front-end e API REST local.

---

## ✨ Autor

Feito por **Eros Nicolino da Rocha**
