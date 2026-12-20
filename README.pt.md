# Caldas GPT

[**Descarregar para Windows x64**](https://github.com/dcaldas01/caldas-gpt/releases/latest) · [**English**](README.md)

Conversa com os modelos do Codex, Claude Code e Google Antigravity numa única aplicação para Windows. Escolhe português ou inglês, pesquisa o histórico local e consulta os limites comunicados por cada serviço.

![Ecrã inicial do Caldas GPT em português](docs/pt.png)

## Primeiros passos

1. Descarrega o ZIP para Windows na [página de versões](https://github.com/dcaldas01/caldas-gpt/releases/latest). Extrai os ficheiros e abre `Caldas GPT.exe`.
2. Escolhe o idioma e o nome a mostrar no perfil. Podes mudar ambos nas **Definições**.
3. Abre **Definições → Ligações** e inicia sessão na ferramenta oficial que queres usar. Só precisas de instalar as ferramentas dos serviços que escolheres.
4. Clica no nome do modelo no topo para escolher o serviço e o modelo. Em **Utilização restante** podes consultar as quotas e as horas de renovação disponíveis.

A aplicação precisa do [.NET 8 Desktop Runtime para Windows x64](https://dotnet.microsoft.com/en-us/download/dotnet/8.0) e do [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/en-us/microsoft-edge/webview2/). O executável não tem assinatura digital.

| Serviço | Ferramenta local | Verificação |
| --- | --- | --- |
| Codex | [ChatGPT para Windows](https://chatgpt.com/download/) com Codex | Testado com uma conta real |
| Claude | [Claude Code](https://code.claude.com/docs/en/setup) para Windows | Testado com respostas simuladas |
| Gemini | [Antigravity CLI](https://antigravity.google/docs/install/?tab=cli) com conta Google | Testado com respostas simuladas |

Os modelos disponíveis dependem da conta e da versão da ferramenta instalada. O separador Gemini mostra as [quotas do Antigravity](https://antigravity.google/docs/cli/commands/usage/). As opções GPT-6.4 Astra e GPT-6.3 Astra usam o mesmo modelo GPT-6.3 Astra.

## Aplicações e ferramentas

Escolhe Codex, Claude ou Gemini. Em **Ferramentas**, ativa apenas o que precisas para a conversa. As ferramentas locais funcionam com o Claude e o Gemini mesmo sem o Codex instalado.

- Escolhe uma pasta e pede “Lista os ficheiros desta pasta e resume notas.txt”. Também podes criar novos ficheiros TXT, MD e CSV.
- Escolhe uma janela do Windows para ler texto, premir botões e preencher campos compatíveis. O navegador integrado abre páginas HTTPS numa janela própria.
- Em **Aplicações**, procura um serviço e escolhe **Ligar**. Autoriza o acesso no ChatGPT. Regressa ao Caldas GPT, atualiza a lista e escolhe **Usar**. Se a conta já estiver ligada, basta escolher **Usar**.

O catálogo e as ligações do ChatGPT precisam de uma sessão ativa do Codex no PC. O modelo escolhido recebe os resultados das ações que autorizares. A seleção de uma pasta permite listar os nomes dos ficheiros. Ao mudar de serviço ou de conversa, volta a selecionar as ferramentas necessárias. A disponibilidade depende das permissões da conta e das ações que cada aplicação disponibiliza ao Codex. Uma tarefa com várias ações pode consumir várias chamadas ao modelo.

![Ferramentas da conversa](docs/tools.pt.png)

## Atualizações

Se tens uma versão anterior à 3.1, instala a 3.1 manualmente. A partir daí, a aplicação consulta o GitHub ao abrir e de seis em seis horas enquanto estiver aberta. Também podes usar **Definições → Procurar atualizações**.

- **Atualizar** descarrega e verifica o ZIP da última versão estável, guarda uma cópia do executável anterior e reinicia a aplicação. Guarda os rascunhos e exporta as conversas temporárias antes de atualizar.
- **Agora não** adia o aviso até voltares a abrir a aplicação.
- **Ignorar esta versão** dispensa o aviso apenas para essa versão. A procura manual continua disponível.

Usa uma pasta onde possas escrever, sem executar como administrador. O histórico guardado e o perfil ficam no PC. Se a instalação falhar, extrai o ZIP da versão nova manualmente.

## Privacidade e ajuda

O histórico fica no perfil do Windows. A ferramenta selecionada recebe o contexto recente da conversa e os anexos de texto incluídos. Podes abrir uma nova conversa antes de mudar de serviço. As conversas temporárias ficam fora do histórico da aplicação. Cada fornecedor aplica as suas próprias condições de retenção e faturação.

Se faltar um serviço, atualiza a ferramenta oficial, inicia sessão e abre **Definições → Ligações → Atualizar ligações**. **Copiar diagnóstico** inclui as versões das ferramentas, o estado das ligações e a contagem de modelos e limites. Consulta o [guia para Windows](docs/LEIA-ME.txt).

## Compilar no Windows

Instala o SDK do .NET 8. Na pasta do repositório, executa

```powershell
dotnet publish src/Caldas.csproj -c Release -o dist
```

Abre `dist\Caldas GPT.exe`. A aplicação inclui a [licença](src/license.txt) e os [avisos](src/notice.txt) do WebView2.

O Caldas GPT é uma aplicação independente.
