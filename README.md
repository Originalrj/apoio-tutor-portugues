# TutorPT — Apoio ao tutor de português

Plataforma de auxílio para tutores e professores de português para estrangeiros, criada para uso em aulas online (por exemplo, na Preply) e para compartilhar materiais entre tutores amigos.

## O que já tem

- **43 cartões** pesquisáveis de temas que os alunos sempre perguntam (muito × muita, ser × estar, por × para, saudade, jeito, né, restaurante, médico, pronúncia etc.)
- **8 trilhas por objetivo do aluno** (começando do zero, viagem ao Brasil, conversação, tempos verbais, morar no Brasil, trabalho, família brasileira e gramática que trava), cada uma com 8 aulas em ordem, progresso marcável e plano copiável
- **Tempos verbais em linha do tempo** (passado, presente, futuro, gentileza/hipótese) com tabela comparativa de falar, comer, partir, ser, ter, ir e fazer
- **Exercícios interativos**: 80 questões em 16 temas (escolher a opção certa ou completar a frase), correção imediata com explicação, desafio misto de 10, revisão dos erros guardados no navegador, recorde por tema e resultado copiável; botão “Praticar este tema” dentro de cada cartão com quiz
- **Ficha do aluno**: vários alunos, nível, objetivo, trilha associada com progresso por aluno, interesses, pontos fortes, erros recorrentes, temas trabalhados, plano da próxima aula, histórico de aulas, resumo copiável e backup exportável/importável em JSON. Os dados ficam só no navegador do tutor (localStorage), sem servidor
- Cada cartão traz:
  - por que o aluno trava;
  - regra de bolso em linguagem simples;
  - roteiro curto em inglês para o tutor falar;
  - exemplos do dia a dia com tradução;
  - erro mais comum e correção gentil;
  - prática de 2 minutos e tarefa curta.
- Filtros por categoria e nível (A1–B1), favoritos salvos no navegador
- Copiar roteiro, copiar folha do aluno e imprimir/salvar em PDF
- Roteiro “Aula de hoje em 5 minutos” e checklist do tutor

## Como usar

Abra `index.html` no navegador. Não precisa instalar nada: é HTML, CSS e JavaScript puro.

Para publicar no GitHub Pages (repositório público): Settings → Pages → Deploy from a branch → `main` / `(root)`.

## Como adicionar um tema

Edite `app.js` e adicione um objeto ao array `TOPICS`, seguindo o mesmo formato dos existentes. Mantenha:

1. uma regra de bolso que o aluno consiga repetir;
2. um roteiro em inglês de 20–30 segundos;
3. exemplos da vida real, não de livro;
4. o erro típico já previsto.

## Roadmap

Veja [docs/roadmap.md](docs/roadmap.md).

## Observação

Materiais originais para apoio em aula. A plataforma é independente e não é afiliada à Preply.
