# Preservação das ROMs — Game Guess V36

Este pacote V36 é um **overlay de código**. Ele não contém nem exclui arquivos ROM.

A árvore `main` consultada em 16/12/2026 continha os seguintes arquivos. Eles devem permanecer no repositório e na pasta do projeto:

| Caminho | Tamanho informado pelo GitHub | Git blob SHA |
|---|---:|---|
| `roms/v178/kf2k2mp2.zip` | 86.694.745 bytes | `283ee77544fc8f8732240d54a2d8b6aba75665a1` |
| `roms/neogeo/neobombe.zip` | 7.431.142 bytes | `a0727aead0a9972c27a353a324a3e2c93d8ae226` |
| `roms/arcade/samsh5spho.zip` | 83.295.234 bytes | `32b8d9ba88157395c8582b6e85bfde7b7df0a6a0` |
| `roms/arcade/mvsc.zip` | 21.493.122 bytes | `0bb7eeac817a1ba1e6a093a37e91b1689e2715ff` |
| `roms/arcade/xmvsfur1.zip` | 18.468.916 bytes | `fb9387babaaa46a20c9a6d016e74ead292e65568` |
| `qsound.bin` | 8.192 bytes | `d8cf48ad54a8aeb18fc8aa275d1ef76fc4820c8c` |

**Não substitua a pasta inteira do projeto pelo conteúdo deste overlay.** Extraia os arquivos por cima da pasta V35 existente, confirmando a opção de mesclar/substituir apenas arquivos com o mesmo caminho. Como não há nenhum caminho `roms/` ou `qsound.bin` neste ZIP, a extração normal preserva esses arquivos já existentes.

Após aplicar, execute `npm test`. Antes do deploy, confirme com `git status --short` que nenhum arquivo `roms/` ou `qsound.bin` aparece como removido.
