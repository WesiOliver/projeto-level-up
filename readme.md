# Level Up — Projeto Criando o Futuro

> **Ninguém precisa começar a jornada profissional sozinho.**

Site institucional de página única (*one-page*), desenvolvido com abordagem *mobile-first*, para apresentar o **Level Up**: uma iniciativa de acolhimento, troca de experiências e apoio contínuo a jovens aprendizes por meio de uma comunidade estruturada no **Microsoft Teams**.

---

## Sobre o projeto

O **Level Up** nasceu para reduzir as inseguranças e os desafios comuns do início da jornada profissional no ambiente corporativo, conectando jovens aprendizes de diferentes áreas, turnos e unidades em um espaço colaborativo.

Na comunidade no **Microsoft Teams**, os aprendizes contam com canais temáticos dedicados a:
- **Dúvidas:** perguntas objetivas sobre rotinas, sistemas e orientações do dia a dia.
- **Integração:** boas-vindas, apresentações e aproximação entre equipes.
- **Desenvolvimento:** dicas de estudo, organização, ferramentas e habilidades profissionais.
- **Oportunidades:** compartilhamento de informações e iniciativas de crescimento.
- **Papo de Aprendiz:** espaço aberto para conversas cotidianas e fortalecimento de laços.

---

## Funcionalidades e destaques

- **Design *mobile-first* e responsivo:** construído com **Bootstrap 5**, pensado especialmente para acessos vindos da bio do Instagram e de divulgações no LinkedIn.
- **Saudação dinâmica no cabeçalho:** exibe *Bom dia*, *Boa tarde* ou *Boa noite* de acordo com o horário local do visitante.
- **Apresentação completa do projeto:** explica contexto, proposta, resumo executivo, pilares de atuação, organização dos canais e passo a passo de participação.
- **Destaques do Instagram:** seção preparada para incorporar publicações oficiais do perfil `@proj.levelup`.
- **Galeria de integrantes:** apresenta os participantes com foto (ou avatar com iniciais), links do LinkedIn quando disponíveis e observação discreta para quem já encerrou o ciclo de jovem aprendiz.
- **Acessibilidade e usabilidade:** foco visível via teclado, navegação suave, suporte a `prefers-reduced-motion` e botão de retorno ao topo.

---

## Tecnologias utilizadas

- **HTML5** semântico
- **CSS3** customizado + **Bootstrap 5.3** (via CDN)
- **JavaScript** (Vanilla JS para saudação dinâmica, animações de rolagem com `IntersectionObserver` e controle de navegação)
- **Google Fonts** (`Poppins` e `Nunito`)

---

## Estrutura de pastas

```text
level-up/
├── assets/         # Logo, favicons, imagem Open Graph e fotos dos integrantes
├── index.html      # Estrutura principal da página única
├── style.css       # Identidade visual, variáveis e ajustes responsivos
├── script.js       # Interações, saudação dinâmica e animações ao rolar
└── README.md       # Documentação do repositório
```

---

## Como publicar no GitHub Pages

1. Crie um repositório público no **GitHub** (por exemplo, `level-up`).
2. Envie os arquivos `index.html`, `style.css`, `script.js` e a pasta `assets/` para a raiz do repositório.
3. No GitHub, acesse **Settings > Pages**.
4. Em **Build and deployment**, selecione a branch `main` (ou `master`) e a pasta `/ (root)`, depois clique em **Save**.
5. Após alguns minutos, o site ficará disponível em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

---

## Checklist antes de ir ao ar

- [ ] Conferir se os nomes dos arquivos em `assets/` correspondem exatamente (incluindo letras maiúsculas/minúsculas e sem espaços) ao que está no `index.html`.
- [ ] Atualizar as meta tags `og:url`, `og:image` e `twitter:image` com o endereço final publicado.
- [ ] Revisar os links oficiais do Instagram e adicionar os códigos de incorporação (*embed*) desejados na seção de publicações.

---

Projeto **Level Up** — *Projeto Criando o Futuro* (2026).
