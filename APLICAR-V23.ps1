param(
  [switch]$DeployProduction
)

$ErrorActionPreference = "Stop"
$RepoRoot = $PSScriptRoot
$Branch = "release/game-guess-v23-stop-termo-visual"

function Run-Command {
  param([string]$Name, [scriptblock]$Command)
  Write-Host ""
  Write-Host "==> $Name" -ForegroundColor Cyan
  & $Command
  if ($LASTEXITCODE -ne 0) {
    throw "$Name falhou (código $LASTEXITCODE)."
  }
}

try {
  Set-Location $RepoRoot

  if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw "Git não está instalado ou não está no PATH." }
  if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw "Node.js não está instalado. Instale Node.js 22 LTS e tente novamente." }
  if (-not (Get-Command npm -ErrorAction SilentlyContinue)) { throw "npm não está disponível. Reinstale Node.js 22 LTS." }

  if (-not (Test-Path (Join-Path $RepoRoot ".git"))) {
    throw "Extraia este ZIP na pasta raiz do clone Git do Game Guess (a pasta que contém .git)."
  }

  $origin = (& git remote get-url origin 2>$null)
  if ($LASTEXITCODE -ne 0 -or $origin -notmatch "github\.com[:/]alyssonxx/game-guess(?:\.git)?$") {
    throw "O remote origin não aponta para github.com/alyssonxx/game-guess. Verifique se está na pasta correta."
  }

  Write-Host "Projeto: $RepoRoot" -ForegroundColor Green
  Write-Host "Branch alvo: $Branch" -ForegroundColor Green

  $dirty = & git status --porcelain
  if ($LASTEXITCODE -ne 0) { throw "Não foi possível verificar o estado do Git." }
  if ($dirty) {
    $stamp = Get-Date -Format "yyyyMMdd-HHmmss"
    $message = "backup-before-game-guess-v23-$stamp"
    Write-Host "Alterações locais detectadas. Guardando tudo em stash: $message" -ForegroundColor Yellow
    & git stash push -u -m $message
    if ($LASTEXITCODE -ne 0) { throw "Não foi possível guardar as alterações locais. Faça backup manual e tente novamente." }
  }

  Run-Command "Baixando a branch V23" { git fetch origin $Branch }
  $localBranch = & git show-ref --verify --quiet "refs/heads/$Branch"
  if ($LASTEXITCODE -eq 0) {
    Run-Command "Trocando para a branch V23" { git switch $Branch }
  } else {
    Run-Command "Criando a branch local V23" { git switch --track -c $Branch "origin/$Branch" }
  }
  Run-Command "Atualizando os arquivos" { git pull --ff-only origin $Branch }

  Write-Host ""
  Write-Host "Node: $(node --version) | npm: $(npm --version)" -ForegroundColor Green
  Run-Command "Instalando dependências" { npm ci }
  Run-Command "Executando testes de regressão" { npm test }
  Run-Command "Verificando sintaxe do Stop" { node --check table-games.js }
  Run-Command "Verificando sintaxe do Termo" { node --check termo.js }
  Run-Command "Verificando sintaxe do Firebase" { node --check firebase.js }
  Run-Command "Verificando sintaxe da interface V23" { node --check experience-v23.js }
  Run-Command "Verificando sintaxe da API de palavras" { node --check api-handlers/word.js }

  Write-Host ""
  Write-Host "V23 aplicada e testes aprovados nesta cópia local." -ForegroundColor Green
  Write-Host "A branch local atual é: $Branch"
  Write-Host "As alterações locais anteriores, caso existissem, continuam guardadas em git stash."

  if ($DeployProduction) {
    if (-not (Test-Path (Join-Path $RepoRoot ".vercel/project.json"))) {
      throw "A pasta não está vinculada à Vercel. Execute 'npx vercel link' primeiro e depois rode este script com -DeployProduction."
    }
    $confirm = Read-Host "Para publicar em PRODUÇÃO na Vercel, digite PUBLICAR"
    if ($confirm -ne "PUBLICAR") {
      Write-Host "Publicação cancelada. A V23 continua aplicada e testada localmente." -ForegroundColor Yellow
      exit 0
    }
    Run-Command "Deploy de produção na Vercel" { npx vercel@latest --prod }
    Write-Host "Deploy solicitado. Confirme o status final no painel da Vercel." -ForegroundColor Green
  } else {
    Write-Host ""
    Write-Host "Para publicar pela CLI, execute este script com -DeployProduction." -ForegroundColor Yellow
    Write-Host "Se a integração GitHub/Vercel estiver ativa, confira o Preview Deployment da branch antes de fazer merge para main." -ForegroundColor Yellow
  }
}
catch {
  Write-Host ""
  Write-Host "ERRO: $($_.Exception.Message)" -ForegroundColor Red
  Write-Host "Nenhuma alteração foi enviada para produção por este script." -ForegroundColor Yellow
  exit 1
}
