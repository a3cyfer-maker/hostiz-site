# Publicação da Hostiz na Cloudflare

Atualizado em 02/12/2026.

## Estrutura e versões

O site é estático e a pasta publicada é `dist/`, com `index.html`, `styles.css`, `script.js` e `assets/`. Não precisa de build nem servidor de aplicação.

A versão de referência é a versão 48 do Sites, descrita no README. Em 02/12/2026 foram sincronizados os dois links de Identidade Fora da Caixa para https://identidade-fora-da-caixa.pages.dev/. Os arquivos visuais da versão 47 e a correção de reprodução do vídeo existente no GitHub foram preservados. Os commits e deploys do Sites não atualizam este GitHub automaticamente.

## Cloudflare Workers com GitHub

Conecte `a3cyfer-maker/hostiz-site`, branch `main`:

| Campo | Configuração |
| --- | --- |
| Nome do Worker | `hostiz-site` |
| Diretório raiz | Raiz do repositório |
| Comando de build | Vazio |
| Comando de implantação | `npx wrangler deploy --assets ./dist --name hostiz-site` |

O comando de implantação é diferente do campo de build. Se a interface não permitir definir o comando, confira os logs e ajuste as configurações de Builds antes de considerar o deploy concluído.

Teste primeiro a URL workers.dev retornada pela Cloudflare. Confira a hero, a reprodução do vídeo, o menu mobile, os contatos, os quatro projetos e seus links. O estado da publicação e do domínio precisa ser confirmado no painel; esta documentação não comprova que o deploy ocorreu.

## Domínio

No Worker, em Configurações → Domínios e rotas, adicione os domínios personalizados `hostiz.com.br` e `www.hostiz.com.br`. O domínio deve estar na conta Cloudflare. Resolva apenas registros A/AAAA/CNAME em conflito com esses endereços, preservando outros registros DNS.

Após a ativação, verifique HTTPS e ambos os endereços. Ao preparar o código para produção, ajuste canonical, og:url e dados estruturados para o domínio público; não altere URLs de imagens sem confirmar os arquivos correspondentes.

## Atualizações seguintes

1. Atualize os arquivos necessários em `dist/`.
2. Execute a validação estática e a checagem de JavaScript do README.
3. Envie para `main`.
4. Se a integração de Builds estiver ativa, acompanhe a implantação no painel da Cloudflare.
5. Verifique o resultado público e guarde a versão anterior para rollback.

## FTP legado

`.github/workflows/deploy-ftp.yml` foi desativado: não reage a pushes e seu job está bloqueado mesmo quando acionado manualmente. Ele não publica arquivos nem usa segredos FTP. A publicação atual utiliza a integração de Builds da Cloudflare.

## Documentação oficial

- https://developers.cloudflare.com/workers/static-assets/
- https://developers.cloudflare.com/workers/ci-cd/builds/configuration/
- https://developers.cloudflare.com/workers/configuration/routing/custom-domains/

## Configuração versionada

`wrangler.jsonc` define o Worker `hostiz-site` e os assets em `./dist`. Com essa configuração, o comando de implantação pode ser `npx wrangler deploy`. Os domínios continuam sob gerenciamento do painel da Cloudflare.
