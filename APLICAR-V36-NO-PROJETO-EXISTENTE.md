# Aplicar o overlay Game Guess V36

1. Faça um backup/branch da pasta V35 que veio no ZIP enviado.
2. Extraia este pacote **sobre a pasta existente**, escolhendo mesclar arquivos e substituir os arquivos de mesmo nome. Não apague nem recrie a pasta inteira do repositório.
3. Mantenha a pasta `roms/` original e `qsound.bin` no mesmo lugar. A lista de caminhos e hashes que estavam na `main` está em `ROM-PRESERVATION-V36.md`.
4. Na raiz, rode `npm test`.
5. Confira `git status --short`: nenhum caminho `roms/` nem `qsound.bin` pode aparecer como removido.
6. Faça commit/deploy somente depois de revisar as alterações e manter os binários ROM.

Este pacote foi produzido sobre os arquivos V35 fornecidos na conversa. Eles não têm os mesmos hashes de alguns arquivos da `main` remota consultada; por isso, compare/reconcilie diferenças locais antes de substituir a `main` de produção. Não faça merge cego de uma árvore V35 com outra árvore que tenha alterações independentes.

O overlay contém apenas arquivos de código/documentação/teste alterados ou adicionados. Não inclui ROMs, BIOS, credenciais, `.env` ou `node_modules`.
