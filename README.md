# Projeto de Extensão — Equipe Atlas (IFSP Campus Guarulhos)

Portal estático da Equipe Atlas para documentar o projeto **Oficinas de Robótica Educacional para estudantes do 5º ano**, desenvolvido no IFSP — Campus Guarulhos em parceria com a E.E. Professor Silvério Bertoni.

O site foi feito com HTML, CSS e JavaScript puro. Não usa gerenciador de pacotes nem etapa de compilação.

## Páginas

1. **A Equipe** (`index.html`): apresentação do projeto, ficha técnica e integrantes.
2. **A Demanda** (`demanda.html`): contexto, entrevista em áudio, diagnóstico, público e linha do tempo.
3. **A Ação** (`acao.html`): resultados, plano da oficina, materiais, registros fotográficos e audiovisuais e síntese da experiência.

As páginas têm navegação compartilhada, sumário interno, layout responsivo e recursos básicos de acessibilidade. O JavaScript controla o menu para telas pequenas, a ampliação das fotos (lightbox), o fallback para imagens indisponíveis e o destaque da seção atual no sumário.

## Estrutura de arquivos

```text
atlas/
├── index.html
├── demanda.html
├── acao.html
├── README.md
├── css/
│   └── estilo.css
├── js/
│   └── main.js
├── assets/
│   ├── audio/
│   │   └── entrevistaProductOwner.mp4
│   ├── img/
│   │   ├── alunos.jpeg
│   │   ├── Cartao de Missao - Montagem e Novos Formatos_page-0001.jpg
│   │   ├── certificado.png
│   │   ├── entrevista-ilustracao.jpg
│   │   ├── formato.jpeg
│   │   ├── grupo.jpeg
│   │   ├── logo-ifsp-guarulhos.svg
│   │   ├── logoGrupo.png
│   │   ├── preparacaoKits1.jpeg
│   │   ├── preparacaoKits2.jpeg
│   │   ├── preparacaoKits3.jpeg
│   │   └── robo.jpeg
│   └── video/
│       ├── testeRobo.mp4
│       └── video-robo.mp4
```

## Como visualizar localmente

Com Python 3 instalado, abra um terminal na pasta `atlas/` e inicie um servidor local:

```bash
python3 -m http.server 8000
```

Depois, acesse <http://localhost:8000>. Para encerrar o servidor, use `Ctrl+C` no terminal.

A abertura direta do arquivo HTML também pode funcionar, mas o servidor local é recomendado para testar os caminhos relativos e os arquivos de mídia.

## Publicação no cPanel

Mantenha `index.html`, `demanda.html` e `acao.html` na raiz da pasta publicada, junto das pastas `css/`, `js/`, `assets/` e `documentos/`.

1. Envie ou clone o conteúdo completo de `atlas/` para o diretório definido pela hospedagem (por exemplo, `public_html/info042026/atlas`).
2. Configure o domínio ou subdomínio para apontar para esse diretório.
3. Se usar Git Version Control do cPanel, conecte o repositório autorizado e publique a branch configurada pelo recurso **Pull or Deploy → Update from Remote**.

Não inclua senhas, tokens nem credenciais de hospedagem no repositório. Os nomes de arquivo usados nos links são sensíveis a maiúsculas e minúsculas em servidores Linux; preserve os nomes existentes, inclusive espaços e acentos quando houver.
