# Web Retro Games

Portal com catálogo expandido de jogos, aplicações e emuladores, indo de plataformas retrô até cenários modernos via streaming/cloud.

## O que foi implementado

- catálogo massivo com dezenas de itens;
- categorias por geração/plataforma (8-bit, 16-bit, 32-bit, arcade, portátil, PS3 avançado, PS4 streaming etc.);
- filtros por tipo e categoria, além de busca textual;
- painel rápido com contagem dinâmica;
- modal com metadados detalhados;
- integração Libretro com upload de ROM para emuladores configurados.

## Rodando localmente

```bash
python3 -m http.server 4173
```

Abra `http://localhost:4173`.

## Deploy em ~2 minutos (comandos exatos)

> Pré-requisito: Node.js 18+ instalado.

### 1) Vercel

```bash
npm i -g vercel
vercel login
vercel --prod
```

### 2) Netlify

```bash
npm i -g netlify-cli
netlify login
netlify init
netlify deploy --prod --dir .
```

### 3) Cloudflare Pages (Wrangler)

```bash
npm i -g wrangler
wrangler login
wrangler pages project create web-retro-games
wrangler pages deploy . --project-name web-retro-games
```

## Arquivos de produção já prontos

- `vercel.json` (headers + comportamento de URL);
- `netlify.toml` (publish + headers);
- `wrangler.toml` (deploy de Pages estático).

## Sobre jogos modernos pesados (PS3/PS4 e AAA)

Para jogos de alta demanda, o fluxo recomendado é:

- cloud gaming (GeForce NOW, Boosteroid, Xbox Cloud, Luna);
- hosts remotos com GPU para emuladores avançados (ex.: RPCS3);
- streaming para navegador no portal.

Isso está refletido no catálogo através das categorias `ps3-avancado`, `ps4-streaming` e `moderno-streaming`.

## Personalização

Edite `catalogo.json` para:

- adicionar/remover itens;
- alterar URLs reais dos provedores;
- configurar emuladores Libretro em `emulator.baseUrl` e `emulator.core`.

## Aviso

Use jogos/ROMs apenas quando possuir direitos de uso/distribuição.
