# Bypass — saída pelo WARP

O bypass do YumiCode põe um túnel local na frente do servidor. O servidor aponta para `127.0.0.1:40100`; o túnel fala com o proxy do Cloudflare WARP em `127.0.0.1:40000`.

## Como a saída gira

1. Uma chave nova do WARP é registrada e o proxy reconecta.
2. O túnel lê o endereço de saída e o bloco IPv6 `/64` em que ele cai.
3. Os sockets abertos na saída antiga são fechados, então nada continua respondendo pelo endereço anterior.

Tudo isso sem mudar `service.json` e sem reiniciar o app.

## Janelas de busca

Cada janela dura 180 segundos e aceita no máximo seis giros no WARP. Um giro que não responde custa uma pausa curta, que cresce de 1s até 15s.

Quando os seis giros acabam, a janela fecha com `hop budget spent on WARP` — o app para de girar e informa, em vez de ficar alternando. Enquanto o bloqueio estiver de pé, o guarda tenta de novo na próxima janela.

## Limite do que isso resolve

O gateway conta o uso pela conta, não pelo endereço. Um `/64` novo pode voltar já gasto — nesse caso o giro é registrado como `landed on a spent block` e a janela continua até o orçamento acabar. O bypass muda de onde a requisição sai; ele não zera o que a conta já consumiu.

## Instalação automática

O WARP é instalado pelo próprio app na primeira execução, com teto de 240 segundos. Se a instalação não terminar a tempo, o app abre direto, sem túnel, e tenta de novo depois.

## Sobre o Tor

A versão 3.3.1 removeu o Tor do caminho de execução: as saídas do Tor são IPv4 e constam em lista pública, então os giros caíam em endereço já bloqueado e o app ficava alternando entre os dois backends. Hoje o bypass trabalha só com o WARP.
