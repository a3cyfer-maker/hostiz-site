# Hostiz

Site estático da Hostiz. Os arquivos publicados ficam em `dist/` (HTML, CSS, JavaScript, imagens e vídeo); não há etapa de compilação.

## Referência visual atual

A última versão revisada no Sites é a versão 47, com foco em negócios locais de Sorocaba, vídeo do polvo em loop sem moldura, layout responsivo e quatro projetos no portfólio:

| Projeto | Link |
| --- | --- |
| Lu Móveis Planejados | https://lucostamoveis.com/ |
| Identidade Fora da Caixa | https://identidadeforadacaixa.site/ |
| TEX VPN | https://texvpn.online/ |
| Fernanda De Grande | https://fernandadegrande.a3cyfer.workers.dev/ |

Referência: https://hostiz-tecnologia.dvdasl.chatgpt.site/
Commit da fonte no Sites: `374e92f58d116807e4c0e6692a7bf0511fa91381` (repositório separado).

**Sincronizado em 27/11/2026:** a pasta `dist/` deste GitHub recebeu os arquivos utilizados pela versão 47 do Sites, incluindo o vídeo e os quatro projetos. O deploy na Cloudflare deve ser confirmado no painel.

## Validação

```sh
node scripts/validate-static-site.mjs
node --check dist/script.js
```

## Publicação

Destino escolhido: Cloudflare Workers, Worker `hostiz-site`, domínio desejado `hostiz.com.br`. Consulte [DEPLOY.md](DEPLOY.md).

A publicação no Sites e a publicação via GitHub/Cloudflare são independentes. A Hostoo deixou de ser o destino desejado; o workflow FTP legado está desativado.
