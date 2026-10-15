# CS 1.6 no Arcade — Piloto Oracle (até 10 amigos)

## Escopo e limites

Este pacote **não inclui Counter-Strike, arquivos proprietários nem uma instalação jogável validada**.
É uma ponte de integração do seu Game Guess V19.11.1 e um Docker Compose para **testar**
`balintsoos/cs16-web-server` em VM Oracle. Ele NÃO muda nem substitui seu KOF, os arquivos
de ROMs, o Firebase ou o servidor do EmulatorJS.

O botão do CS permanece OCULTO até que as duas variáveis abaixo estejam corretas.
Quando habilitado, o botão abre a página HTTPS do jogo em nova aba; NÃO há ainda sala por
código integrada ao Firebase, pontuação, torneio, replay, login nem proteção de acesso ao CS.
Há um único servidor compartilhado; dez amigos podem entrar no mesmo jogo, se a VM aguentar.

## 1 — Oracle Cloud (web)

1. Acesse https://cloud.oracle.com/ e entre na região principal da conta.
2. Compute > Instances > Create instance. Nome sugerido: `arcade-cs16-test`.
3. Ubuntu 24.04 compatível com Ampere; shape `VM.Standard.A1.Flex` **Always Free**;
   teste com **2 OCPUs e 12 GB RAM**, dentro da cota da documentação de junho/2026
   se disponíveis para sua tenancy (confirme a etiqueta Always Free/estimativa R$0).
   Caso sua cota seja outra, use a que a console mostrar.
4. VCN com sub-rede **pública**; habilite IPv4 público. Salve a **chave SSH privada**.
   Restrinja a porta SSH a seu IP de administração, se possível.
5. Sua conta pode receber `out of host capacity`; não avance para modalidade paga por engano.

## 2 — Portas de entrada da Oracle (security list ou NSG)

Adicione regras stateful de **ingress** em sua VCN/NSG, *somente*:

| Protocolo | Destino | Origem | Uso |
|---|---|---|---|
| TCP | 80 | 0.0.0.0/0 | Certificado HTTPS/redirecionamento |
| TCP | 443 | 0.0.0.0/0 | Site e WebSocket seguro |
| UDP | 27018 | 0.0.0.0/0 | WebRTC/servidor de jogo |
| TCP | 27018 | 0.0.0.0/0 | Somente se o cliente precisar; teste primeiro sem |
| TCP | 22 | Seu IP/32 | Administração SSH |

A porta HTTP interna 27016 é encaminhada pelo Caddy; **não exponha 27016 publicamente**.
A VM também pode ter firewall interno (ufw/iptables); libere nele as mesmas portas necessárias.

## 3 — Acessar VM e instalar Docker

No PowerShell do Windows, com chave SSH baixada e permissão adequada:

```powershell
ssh -i "C:\CAMINHO\sua-chave.key" ubuntu@SEU_IP_PUBLICO
```

No Ubuntu instale o Docker Engine e o Compose Plugin seguindo a documentação oficial:
https://docs.docker.com/engine/install/ubuntu/

Valide:

```bash
sudo docker version
sudo docker compose version
uname -m
```

Se `uname -m` retornar `aarch64`, **não é execução nativa do CS**.
A imagem disponível é `linux/386`. Habilite emulação QEMU/binfmt (apenas diagnóstico):

```bash
sudo docker run --privileged --rm tonistiigi/binfmt --install i386
```

**AVISO:** QEMU pode ser lento demais para 10 jogadores e até impedir a inicialização;
não é configuração de produção garantida.

## 4 — DNS e HTTPS

Crie um domínio/subdomínio que você controle (`cs.seudominio.com`) com registro A apontando
para o IPv4 público da VM. Sem domínio, use um domínio dinâmico controlado por você.
HTTPS válido é necessário para incorporação segura ao Arcade HTTPS e para WebSocket WSS.
O Caddy obterá o certificado automaticamente, se o DNS e as portas estiverem corretos.

## 5 — Subir o teste

Copie a pasta `oracle/cs16` para a VM (via scp ou Git sem segredos), por exemplo `~/cs16`.
No servidor:

```bash
cd ~/cs16
cp .env.example .env
nano .env
# PUBLIC_IP=IP_DA_VM
# CS_HOST=cs.seudominio.com
sudo docker compose config
sudo docker compose up -d
sudo docker compose ps
sudo docker compose logs -f --tail=100 cs16 caddy
```

Abra `https://cs.seudominio.com/` em navegador externo e teste **primeiro com 2 jogadores**.
Se funcionar, faça testes com 4, 6 e 10, monitorando `sudo docker stats` e lag.
Caso apareçam erros de arquitetura, falhas do QEMU ou perda de desempenho, pare o teste;
neste caso a melhor saída será um build ARM nativo (projeto de engenharia adicional)
ou uma VPS x86. Não force gastos na conta Oracle.

## 6 — Integração na Vercel

Copie para seu projeto **somente** estes arquivos do pacote:

- `index.html` — substitui o original, adicionando card inicialmente oculto.
- `cs16-arcade.js` — novo script do card.
- `api/cs16-config.js` — nova função que valida a URL HTTPS.

Em Vercel > Project > Settings > Environment Variables, configure:

```dotenv
CS16_ENABLED=true
CS16_SERVER_URL=https://cs.seudominio.com
```

Faça um novo deploy. Agora aparece o card de CS 1.6. Para desligar a função sem alterar código,
defina `CS16_ENABLED=false` e redeploy. Não coloque senha administrativa nessa URL nem no JavaScript.

## 7 — Etapa futura: igual ao KOF

A implantação acima **não oferece** criação de várias salas por código como o KOF.
Primeiro validaremos um servidor compartilhado para os 10 amigos.
Depois será necessário implementar autenticação/acesso privado, provisionamento de salas,
limites de jogadores por sala e relatórios de partidas (e analisar direitos de distribuição).

## Segurança e direitos

Este projeto de terceiros é experimental e não foi auditado. É necessário avaliar o que a imagem
baixa/distribui e assegurar direito de uso de arquivos do CS 1.6, especialmente ao servir
assets de jogo por HTTP a outros navegadores. Não exponha RCON/credenciais nem comandos
administrativos para acesso público; teste em ambiente isolado e privado.

## Reverter

Restaure o `index.html` original, apague `cs16-arcade.js` e `api/cs16-config.js` e faça deploy.
Isso não altera seu KOF, Firebase, EmulatorJS nem o servidor atual do Render.
