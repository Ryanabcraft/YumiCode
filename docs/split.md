# Split de sessões

Abra duas sessões lado a lado na mesma janela. Cada lado tem sua própria sessão, pasta e cabeçalho.

## 1. Abrir o split

O caminho principal é o botão **sempre visível** na barra de título, ao lado dos controles de aba. O tooltip diz `Open in split view` quando o split está fechado e `Close split view` quando está aberto. Um clique alterna o estado: abre o split fechado e fecha o aberto. A dica de onboarding também abre o split.

A paleta de comandos (`Open in split view` / `Close split view`) e o menu da aba continuam disponíveis como alternativas.

## 2. Escolher a sessão de cada lado

O split começa com a sessão atual no lado esquerdo e o lado direito vazio. No cabeçalho de cada pane:

- clique no título da sessão para abrir o seletor e escolher outra sessão do mesmo servidor — inclusive uma de outro projeto ou pasta;
- use o botão `+` para criar uma sessão nova na pasta daquele pane. Se o pane estiver vazio, ele usa a pasta do outro lado.

Trocar a sessão de um pane não altera a do outro: cada lado guarda a sua. Abrir uma sessão filha ou subagent troca a sessão no **pane focado**, sem mexer no outro — o mesmo vale para abrir pai, fork, voz e sidebar.

## 3. Ajustar a divisória

Arraste a divisória e os panes **realmente mudam de largura**: o esquerdo ocupa a fração `ratio` e o direito `1 - ratio`, então 50/50 vira 60/40 (ou outra proporção) à medida que você arrasta. Um duplo clique na divisória restaura 50/50.

## 4. Fechar

Cada pane tem um botão de fechar no próprio cabeçalho. Você também pode usar o botão da barra de título ou `Close split view` na paleta de comandos. Ao fechar um pane, o outro volta a ocupar a janela inteira.

## O que persiste

O layout — sessões de cada lado, pane em foco e largura da divisória (`ratio` de um lado, `1 - ratio` do outro) — é salvo e volta depois de recarregar a janela. Se uma sessão salva tiver sido apagada, aquele pane volta a ficar vazio.

## Limites

- São dois panes por janela; não há um terceiro.
- Os dois panes usam o mesmo servidor: o seletor só mostra sessões desse servidor.
- Em rotas como Configurações, Nova sessão, Início e Automações, a divisória recolhe e a página ocupa a janela sozinha. Ao voltar para uma sessão, o layout anterior retorna.
