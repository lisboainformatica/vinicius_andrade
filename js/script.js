/* script.js - Cards, formulário e Lightbox */
document.addEventListener('DOMContentLoaded', function () {
  // 1) Animação do título
  const title = document.getElementById('page-title');
  if (title) {
    requestAnimationFrame(() => {
      title.style.transition = 'opacity 600ms ease, transform 600ms cubic-bezier(.2,.8,.2,1)';
      title.style.transform = 'translateY(0)';
      title.style.opacity = '1';
    });
  }

  // 2) Cards - abrir/fechar com animação suave
  const cards = Array.from(document.querySelectorAll('.card'));
  cards.forEach(card => {
    const targetId = card.dataset.target;
    const panel = targetId ? document.getElementById(targetId) : null;
    if (!panel) return;

    function toggleCard() {
      const expanded = card.getAttribute('aria-expanded') === 'true';
      cards.forEach(c => {
        const otherPanel = document.getElementById(c.dataset.target);
        if (otherPanel && c !== card) {
          otherPanel.classList.remove('expanded');
          c.setAttribute('aria-expanded', 'false');
        }
      });
      if (expanded) {
        panel.classList.remove('expanded');
        card.setAttribute('aria-expanded', 'false');
      } else {
        panel.classList.add('expanded');
        card.setAttribute('aria-expanded', 'true');
      }
    }

    card.addEventListener('click', toggleCard);
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleCard();
      }
    });
  });

  // 3) Formulário - validação simulada
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const result = document.getElementById('form-result');
      result.hidden = true;
      result.textContent = '';

      const name = form.querySelector('#name');
      const message = form.querySelector('#message');
      const topic = form.querySelector('input[name="topic"]:checked');

      let errors = [];
      if (!name.value.trim()) errors.push('O campo Nome é obrigatório.');
      if (!topic) errors.push('Selecione um Assunto.');
      if (!message.value.trim() || message.value.trim().length < 10)
        errors.push('A mensagem deve ter pelo menos 10 caracteres.');

      if (errors.length > 0) {
        result.hidden = false;
        result.style.background = '#fff0f0';
        result.style.border = '1px solid #ffd6d6';
        result.textContent = 'Erros: ' + errors.join(' ');
        if (!name.value.trim()) name.focus();
        return;
      }

      result.hidden = false;
      result.style.background = '#effff4';
      result.style.border = '1px solid #d7ffd9';
      result.textContent = `Mensagem enviada com sucesso (simulação).`;
      form.reset();
      result.focus?.();
    });
  }

  // 4) Lightbox - ampliador de imagens
  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    const lightboxImg = lightbox.querySelector("img");
    const caption = document.getElementById("caption");
    const closeBtn = lightbox.querySelector(".close");
    const triggers = document.querySelectorAll(".lightbox-trigger");

    triggers.forEach(img => {
      img.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
        caption.textContent = img.alt || "";
      });
    });

    closeBtn.addEventListener("click", () => {
      lightbox.style.display = "none";
      lightboxImg.src = "";
    });

    lightbox.addEventListener("click", e => {
      if (e.target === lightbox) {
        lightbox.style.display = "none";
        lightboxImg.src = "";
      }
    });
  }
});
