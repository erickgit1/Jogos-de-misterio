document.documentElement.classList.add('js');

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ---------- Repassa UTMs/parâmetros do anúncio para o checkout da Cakto ---------- */
(() => {
    const params = new URLSearchParams(location.search);
    if (![...params.keys()].length) return;
    $$('[data-checkout]').forEach(a => {
        const url = new URL(a.href);
        params.forEach((v, k) => { if (!url.searchParams.has(k)) url.searchParams.set(k, v); });
        a.href = url.toString();
    });
})();

/* ---------- Amostras do PDF ---------- */
const samples = [
    ['images/capa.png', 'O dossiê', 'O ponto de partida da investigação.'],
    ['images/suspeitos.jpg', 'Os suspeitos', 'Quatro pessoas. Quatro versões da mesma noite.'],
    ['images/planta.png', 'A planta da rádio', 'Reconstrua os caminhos de cada personagem.'],
    ['images/acusacao.png', 'Sua acusação', 'Reúna as provas antes de abrir a solução.']
];
samples.forEach(s => { const i = new Image(); i.src = s[0]; }); // pré-carrega
let sample = 0;
const img = $('#sample-img');
$$('[data-sample]').forEach(btn => btn.addEventListener('click', () => {
    sample = Number(btn.dataset.sample);
    const [src, title, caption] = samples[sample];
    img.classList.add('swap');
    setTimeout(() => {
        img.src = src;
        img.alt = title + '; página real do PDF';
        img.classList.remove('swap');
    }, 180);
    $('#sample-caption').textContent = caption;
    $$('[data-sample]').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
}));

/* ---------- Modal ---------- */
const modal = $('#modal');
const content = $('#modal-content');
const openModal = (html, isSample) => {
    modal.classList.toggle('sample-modal', !!isSample);
    content.innerHTML = html;
    modal.showModal();
};
const openSample = () => {
    const [src, title] = samples[sample];
    openModal(`<h2>${title}</h2><img src="${src}" alt="Amostra ampliada: ${title}">`, true);
};
$('#zoom').addEventListener('click', openSample);
img.style.cursor = 'zoom-in';
img.addEventListener('click', openSample);

const texts = {
    legal: ['Informações da compra', 'Silêncio na Estação é um produto digital composto por quatro arquivos em PDF. O preço promocional atual é R$ 29,90; o preço regular previsto após a promoção é R$ 59,90. O pagamento é processado pela Cakto, onde você confere o produto, o valor, os dados do vendedor e as condições antes de concluir. A liberação do conteúdo ocorre por e-mail após a aprovação do pagamento. Você pode solicitar reembolso em até 7 dias após a compra.'],
    privacy: ['Privacidade', 'Esta página não solicita dados pessoais nem dados de cartão. Ao clicar em comprar, você acessa o checkout da Cakto, onde informa os dados necessários à compra. Consulte a política de privacidade da plataforma no checkout. A hospedagem desta página pode registrar dados técnicos de acesso.']
};
$$('[data-modal]').forEach(b => b.addEventListener('click', () => {
    const [t, p] = texts[b.dataset.modal];
    openModal(`<h2>${t}</h2><p>${p}</p>`);
}));
$('#close-modal').addEventListener('click', () => modal.close());
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

/* ---------- Revelar seções ao rolar ---------- */
if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('.reveal').forEach(el => io.observe(el));
} else {
    $$('.reveal').forEach(el => el.classList.add('in'));
}

/* ---------- Barra fixa de compra: aparece depois do hero, some na oferta e no CTA final ---------- */
(() => {
    const bar = $('#sticky-buy');
    if (!bar) return;
    const link = bar.querySelector('a');
    const hero = $('.hero');
    const hideZones = [$('#oferta'), $('.last')];
    let pastHero = false;
    const inZone = new Set();
    const update = () => {
        const show = pastHero && inZone.size === 0;
        bar.classList.toggle('show', show);
        bar.setAttribute('aria-hidden', String(!show));
        link.tabIndex = show ? 0 : -1;
    };
    if (!('IntersectionObserver' in window)) return;
    new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; update(); }).observe(hero);
    const zoneIO = new IntersectionObserver(entries => {
        entries.forEach(e => e.isIntersecting ? inZone.add(e.target) : inZone.delete(e.target));
        update();
    }, { threshold: 0.15 });
    hideZones.forEach(z => z && zoneIO.observe(z));
})();

/* ---------- Oferta de 30% OFF quando a pessoa volta do checkout ---------- */
(() => {
    const d = $('#volta');
    if (!d || !d.showModal) return;
    const S = window.sessionStorage;
    $$('[data-checkout]').forEach(a => a.addEventListener('click', () => {
        try { if (!a.dataset.oferta) S.setItem('foi-checkout', '1'); } catch (e) {}
    }));
    const abrir = () => {
        try {
            if (S.getItem('foi-checkout') !== '1' || S.getItem('volta-vista')) return;
            S.setItem('foi-checkout', '0');
            S.setItem('volta-vista', '1');
        } catch (e) { return; }
        setTimeout(() => { if (!d.open) d.showModal(); }, 350);
    };
    window.addEventListener('pageshow', abrir);
    $$('#volta [data-fecha]').forEach(b => b.addEventListener('click', () => d.close()));
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
})();
