/* ==========================================================================
   PROJETO DE EXTENSÃO — EQUIPE ATLAS | IFSP CAMPUS GUARULHOS
   Interações acessíveis (sem dependências externas)
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Menu responsivo acessível */
  const navToggle = document.querySelector('[data-nav-toggle]');
  const navMenu = document.getElementById('nav-principal');

  if (navToggle && navMenu) {
    const fecharMenu = () => {
      navMenu.classList.remove('aberto');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const aberto = navMenu.classList.toggle('aberto');
      navToggle.setAttribute('aria-expanded', String(aberto));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('aberto')) {
        fecharMenu();
        navToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        navMenu.classList.contains('aberto') &&
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        fecharMenu();
      }
    });
  }

  /* 2. Substituição limpa para fotografias ainda não adicionadas pela equipe */
  const criarSlotMidia = (titulo, caminho, compacto) => {
    const slot = document.createElement('div');
    slot.className = compacto ? 'midia-slot galeria-item__slot' : 'midia-slot';
    slot.setAttribute('role', 'img');
    slot.setAttribute('aria-label', `${titulo} — arquivo aguardando inserção em ${caminho}`);

    const rotulo = document.createElement('span');
    rotulo.className = 'midia-slot__rotulo';
    rotulo.textContent = 'Registro aguardando arquivo';

    const elTitulo = document.createElement('p');
    elTitulo.className = 'midia-slot__titulo';
    elTitulo.textContent = titulo;

    const elCaminho = document.createElement('code');
    elCaminho.className = 'midia-slot__caminho';
    elCaminho.textContent = caminho;

    slot.append(rotulo, elTitulo, elCaminho);
    return slot;
  };

  const aplicarFallbackImagem = (img) => {
    if (img.dataset.fallbackAplicado === 'true') return;
    img.dataset.fallbackAplicado = 'true';
    const titulo = img.dataset.fallbackTitulo || 'Registro fotográfico';
    const caminho = img.dataset.fallbackCaminho || img.getAttribute('src') || '';
    const compacto = img.dataset.fallbackCompact === 'true';
    const slot = criarSlotMidia(titulo, caminho, compacto);
    img.replaceWith(slot);
  };

  document.querySelectorAll('img[data-fallback-titulo]').forEach((img) => {
    img.addEventListener('error', () => aplicarFallbackImagem(img));
    if (img.complete && img.naturalWidth === 0) {
      aplicarFallbackImagem(img);
    }
  });

  /* 3. Indicação de carregamento para áudio e vídeo */
  const audioEl = document.querySelector('[data-audio-entrevista]');
  const audioStatus = document.querySelector('[data-audio-status]');
  if (audioEl && audioStatus) {
    audioEl.addEventListener('loadedmetadata', () => {
      const minutos = Math.floor(audioEl.duration / 60);
      const segundos = String(Math.floor(audioEl.duration % 60)).padStart(2, '0');
      audioStatus.textContent = `Áudio carregado (${minutos}:${segundos}). A transcrição não está incluída nesta versão do portal.`;
    });
  }

  /* 4. Lightbox acessível para galeria fotográfica (Página 3) */
  const lightbox = document.getElementById('lightbox');
  const gatilhos = Array.from(document.querySelectorAll('[data-lightbox-trigger]'));

  if (lightbox && gatilhos.length > 0) {
    const lbTitulo = document.getElementById('lightbox-titulo');
    const lbConteudo = lightbox.querySelector('[data-lightbox-conteudo]');
    const lbLegenda = lightbox.querySelector('[data-lightbox-legenda]');
    const btnFechar = lightbox.querySelector('[data-lightbox-close]');
    const btnAnterior = lightbox.querySelector('[data-lightbox-prev]');
    const btnProxima = lightbox.querySelector('[data-lightbox-next]');

    let indiceAtual = 0;
    let ultimoFoco = null;

    const renderizarItem = (indice) => {
      indiceAtual = (indice + gatilhos.length) % gatilhos.length;
      const item = gatilhos[indiceAtual];
      const titulo = item.dataset.titulo || 'Registro fotográfico';
      const legenda = item.dataset.legenda || '';
      const src = item.dataset.src || '';

      lbTitulo.textContent = `${titulo} (${indiceAtual + 1}/${gatilhos.length})`;
      lbLegenda.textContent = legenda;
      lbConteudo.innerHTML = '';

      const img = document.createElement('img');
      img.src = src;
      img.alt = legenda || titulo;
      img.addEventListener('error', () => {
        lbConteudo.innerHTML = '';
        lbConteudo.appendChild(
          criarSlotMidia(
            `${titulo} — adicione a imagem anonimizada nesta pasta`,
            src,
            false
          )
        );
      });
      lbConteudo.appendChild(img);
    };

    const abrirLightbox = (indice) => {
      ultimoFoco = document.activeElement;
      renderizarItem(indice);
      lightbox.hidden = false;
      lightbox.classList.add('aberto');
      document.body.style.overflow = 'hidden';
      btnFechar.focus();
    };

    const fecharLightbox = () => {
      lightbox.classList.remove('aberto');
      lightbox.hidden = true;
      document.body.style.overflow = '';
      if (ultimoFoco && typeof ultimoFoco.focus === 'function') {
        ultimoFoco.focus();
      }
    };

    gatilhos.forEach((btn, idx) => {
      btn.addEventListener('click', () => abrirLightbox(idx));
    });

    btnFechar.addEventListener('click', fecharLightbox);
    btnAnterior.addEventListener('click', () => renderizarItem(indiceAtual - 1));
    btnProxima.addEventListener('click', () => renderizarItem(indiceAtual + 1));

    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) fecharLightbox();
    });

    document.addEventListener('keydown', (event) => {
      if (!lightbox.classList.contains('aberto')) return;
      if (event.key === 'Escape') fecharLightbox();
      if (event.key === 'ArrowLeft') renderizarItem(indiceAtual - 1);
      if (event.key === 'ArrowRight') renderizarItem(indiceAtual + 1);
    });
  }

  /* 5. Destaque da seção atual no sumário lateral */
  const linksSumario = Array.from(document.querySelectorAll('.sumario-lateral__lista a[href^="#"]'));
  if (linksSumario.length > 0 && 'IntersectionObserver' in window) {
    const mapaSecoes = linksSumario
      .map((link) => {
        const id = link.getAttribute('href').slice(1);
        const el = document.getElementById(id);
        return el ? { link, el } : null;
      })
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            linksSumario.forEach((l) => l.classList.remove('ativo'));
            const alvo = mapaSecoes.find((item) => item.el === entrada.target);
            if (alvo) alvo.link.classList.add('ativo');
          }
        });
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0 }
    );

    mapaSecoes.forEach(({ el }) => observer.observe(el));
  }
})();
