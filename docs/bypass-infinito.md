# Bypass infinito — WARP e Tor

O bypass do YumiCode agora tem duas saídas atrás da mesma porta local. O servidor continua apontando para o túnel em `127.0.0.1:40100`; o túnel escolhe por onde o tráfico sai.

## Como a rota é escolhida

1. **WARP primeiro.** O proxy do Cloudflare WARP em `127.0.0.1:40000` é a saída padrão, com chave nova e bloco IPv6 `/64` novo a cada giro.
2. **Tor quando o WARP não tem bloco livre.** Depois de seis giros sem resposta, o túnel troca para o SOCKS do Tor em `127.0.0.1:9050` e pede um circuito novo com `NEWNYM`.
3. **Volta ao WARP quando o Tor falha.** Se o circuito não responder, a busca volta ao WARP e continua.

A troca acontece sem mudar `service.json`, sem reiniciar o app e sem derrubar a conversa: os sockets abertos na saída antiga são fechados na troca de backend.

## A busca não tem fim

Antes havia um teto de três tentativas. Se as três caíam em bloco já gasto, o app mostrava `no free exit left -- every block is spent`. Esse texto não existe mais.

Agora a busca roda por janelas de 180 segundos, com número de giros ilimitado dentro de cada janela. Fim de janela abre a seguinte. Um giro que não responde custa uma pausa curta (1s, 2s, 4s, 8s, até 15s) e o loop continua. Só para quando o gateway responde de verdade.

Enquanto a busca corre, o composer fica livre na hora. O resultado chega pela notificação do tray e pelo painel de Configurações → Bypass, que mostra a rota ativa (`WARP` ou `Tor`) e o número de giros da rodada.

## Instalação automática

O WARP e o Tor são instalados pelo próprio app na mesma passada de inicialização. Não é preciso instalar Tor Browser nem baixar nada na mão.

A ordem de fontes do `tor.exe` é:

1. `tor.exe` de uma instalação do GambiarraCode já presente na máquina;
2. Tor Browser instalado no Windows;
3. winget (`TorProject.TorBrowser`);
4. Expert Bundle oficial de `dist.torproject.org`, quando nada acima está disponível.

O instalador atual do YumiCode leva só o proxy do WARP; o `tor.exe` vem de uma dessas fontes na primeira execução.

O binário fica em `%LOCALAPPDATA%\YumiCode\tor`, com `torrc`, diretório de dados e cookie de controle próprios. A instalação é limitada no tempo, então uma fonte lenta nunca impede o app de abrir.
