# GLITCH

Jogo de ação com história, em português, que roda no navegador. Visual de xilogravura de cordel, luz de lamparina.

![Título do GLITCH](docs/titulo.png)

## A história

Em Candúrnia, cada pessoa tem uma lanterna com o próprio nome. Uma noite, o rei Ermengar cantava para a filha dormir e parou uma nota antes do fim. A nota que faltou começou a se repetir. Chamaram aquilo de *a Teima*: quem a ouve fica preso no que estava fazendo. Ermengar a prendeu no próprio corpo, trancou-se atrás de três selos e disse *já volto*. Isso faz trezentos anos.

Você é a chama de uma lanterna que se quebrou no trigal. O jogo tem uma batalha de treino, três guardiões, Candúrnia em 3D para explorar com nove memórias escondidas, dois enigmas e três finais. Quem acha as nove memórias descobre de quem era a lanterna.

## Jogar no seu computador

No Windows, com Python instalado, dê dois cliques em `abrir-glitch-teste.bat`: o jogo abre no navegador e a janela preta fica aberta enquanto você joga.

Em qualquer sistema, use um servidor local, porque o navegador não carrega tudo direto do disco:

```
python -m http.server 8123
```

Depois abra <http://localhost:8123>. Pelo menu do navegador dá para instalar como aplicativo. Sem internet o jogo continua funcionando, com trilha sintetizada no lugar das músicas.

## Controles

| Ação | Mouse e teclado | Toque |
|---|---|---|
| Mover a alma | mouse | arrastar o dedo |
| Andar pelo mapa | cursor ou setas | segurar o dedo |
| Atirar | botão esquerdo ou Z | FOGO |
| Escudo | botão direito ou X | ESCUDO |
| Clarão (anel de luz cheio) | E ou botão do meio | CLARÃO |
| Dom | espaço | DOM |
| Trocar de dom | Q ou a roda | TROCAR |
| Pular cena ou enigma | S | PULAR |
| Pausa, som, tela cheia | P, M, F | botão II |

## A luta

- Acertos e raspões fecham um **anel de luz** em volta da faísca. Cheio, ele vira o clarão: limpa a tela e atravessa o guardião.
- Todo guardião tem um **ponto fraco**, marcado por uma mira que acende quando você se alinha: ali o tiro vale o dobro.
- Descanse o dedo por um instante e a próxima fagulha sai como **lança**.
- Quando um selo racha, cai um **caco de máscara**. Quem busca recupera um rosto.
- Golpes no ponto fraco cansam o guardião mais depressa. Quando o fio amarelo sob a vida dele se completa, ele **abre a guarda** por alguns segundos.
- Cada **memória** achada numa região enche um quarto do anel de luz na luta contra o guardião dela.
- Erguer o escudo no último instante devolve o golpe.
- Os vaga-lumes que você junta no caminho viram luz para a luta seguinte.

## Pastas

- `js/`: o jogo, sem etapa de compilação. A ordem dos arquivos está no `index.html`.
- `music/`, `fonts/`: trilha e letras (autores em [LICENCAS.md](LICENCAS.md)).
- `testes/`: um robô que joga do título aos créditos. Precisa de Node 22 e Chrome.

```
node testes/tudo.mjs
```

O salvamento fica no navegador de quem joga.
