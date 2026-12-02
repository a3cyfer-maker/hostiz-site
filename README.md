# Hostiz

Site estático da Hostiz. Os arquivos publicados ficam em `dist/` (HTML, CSS, JavaScript, imagens e vídeo); não há etapa de compilação.

## Referência visual atual

A última versão revisada no Sites é a versão 48, com foco em negócios locais de Sorocaba, vídeo do polvo em loop sem moldura, layout responsivo e quatro projetos no portfólio:

| Projeto | Link |
| --- | --- |
| Lu Móveis Planejados | https://lucostamoveis.com/ |
| Identidade Fora da Caixa | https://identidade-fora-da-caixa.pages.dev/ |
| TEX VPN | https://texvpn.online/ |
| Fernanda De Grande | https://fernandadegrande.a3cyfer.workers.dev/ |

Referência: https://hostiz-tecnologia.dvdasl.chatgpt.site/
Commit da fonte no Sites: `d60bf5c7a4851b20d58abebb7d22332d9d671443` (repositório separado).

**Sincronizado em 02/12/2026:** aplicada a alteração da versão 48 do Sites: os dois links de Identidade Fora da Caixa agora apontam para o Cloudflare Pages. A correção de reprodução do vídeo existente neste repositório foi preservada. O deploy na Cloudflare deve ser confirmado no painel ou pelo conteúdo público.

## Validação

```sh
node scripts/validate-static-site.mjs
node --check dist/script.js
```

## Publicação

Destino escolhido: Cloudflare Workers, Worker `hostiz-site`, domínio desejado `hostiz.com.br`. Consulte [DEPLOY.md](DEPLOY.md).

A publicação no Sites e a publicação via GitHub/Cloudflare são independentes. A Hostoo deixou de ser o destino desejado; o workflow FTP legado está desativado.
