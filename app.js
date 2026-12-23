// Katalog produk dan harga demo
const products = [
    {
        id: 'mix',
        name: 'Dimsum Mix',
        desc: 'Isi ayam pilihan, gurih dan juicy.',
        price: 25000
    },
    {
        id: 'nori',
        name: 'Dimsum Nori',
        desc: 'Dimsum ayam dibalut nori.',
        price: 28000
    },
    {
        id: 'rambutan',
        name: 'Dimsum Rambutan',
        desc: 'Olahan ayam dan udang dengan kulit pangsit renyah.',
        price: 30000
    },
    {
        id: 'gyoza',
        name: 'Gyoza',
        desc: 'Daging cincang dan sayuran dalam kulit tipis.',
        price: 28000
    },
    {
        id: 'siomay',
        name: 'Siomay Mini Ayam',
        desc: 'Isi ayam pilihan dengan rasa gurih.',
        price: 24000
    }
];

// Pilihan ukuran kemasan
const packs = [
    [
        '500 g', 1
    ],
    [
        '1 kg', 2
    ],
    [
        '5 kg', 10
    ],
    [
        '10 kg', 20
    ]
];
const rup = n => 'Rp' + n.toLocaleString('id-ID');
let cart = [];
try {
    cart = JSON.parse(localStorage.getItem('foodina-cart') || '[]');
}
catch {
}
;
function save() {
    try {
        localStorage.setItem('foodina-cart', JSON.stringify(cart));
    }
    catch {
    }
    ;
    const count = document.querySelector('#count');
    if (count)
        count.textContent = cart.reduce((s, x) => s + x.qty, 0);
}
save();

// Template kartu produk
function card(p, full) {
    return `<article class="tile"><img src="assets/${p.id}.jpg" alt="${p.name}"><h3>${p.name}</h3><p>${p.desc}</p>${full ? `<strong id="price-${p.id}">${rup(p.price)}</strong> <small>DEMO</small><label>Kemasan<select id="pack-${p.id}" onchange="updatePrice('${p.id}')">${packs.map(([n, m], i) => `<option value="${i}">${n}</option>`).join('')}</select></label><label>Jumlah<input id="qty-${p.id}" type="number" min="1" max="999" value="1"></label><button onclick="add('${p.id}')">Tambah ke keranjang</button><div id="status-${p.id}" role="status"></div>` : `<div class="preview-price">${rup(p.price)} <small>/ 500 g · DEMO</small></div><a class="textlink" href="dimsum.html">Lihat produk ↗</a>`}</article>`;
}

// Perbarui harga sesuai kemasan
function updatePrice(id) {
    let p = products.find(x => x.id === id);
    document.querySelector('#price-' + id).textContent = rup(p.price * packs[+document.querySelector('#pack-' + id).value][1]);
}

// Tambah produk ke keranjang
function add(id) {
    let pack = +document.querySelector('#pack-' + id).value, qty = +document.querySelector('#qty-' + id).value;
    if (!Number.isInteger(qty) || qty < 1 || qty > 999)
        return alert('Jumlah harus 1–999.');
    let item = cart.find(x => x.id === id && x.pack === pack);
    if (item)
        item.qty += qty;
    else
        cart.push({
            id,
            pack,
            qty
        });
    save();
    document.querySelector('#status-' + id).textContent = 'Ditambahkan ke keranjang.';
}
if (document.querySelector('#catalog'))
    document.querySelector('#catalog').innerHTML = products.map(p => card(p, true)).join('');
if (document.querySelector('#featured'))
    document.querySelector('#featured').innerHTML = products.map(p => card(p, false)).join('');
function total() {
    return cart.reduce((s, x) => s + products.find(p => p.id === x.id).price * packs[x.pack][1] * x.qty, 0);
}

// Tampilkan isi keranjang
function render() {
    let el = document.querySelector('#cart');
    if (!el)
        return;
    el.innerHTML = cart.length ? cart.map((x, i) => {
        let p = products.find(p => p.id === x.id);
        return `<div class="cartrow"><strong>${p.name} · ${packs[x.pack][0]}</strong><input aria-label="Jumlah ${p.name}" type="number" min="1" max="999" value="${x.qty}" onchange="changeQty(${i},this.value)"><span>${rup(p.price * packs[x.pack][1] * x.qty)}</span><button onclick="removeItem(${i})">Hapus</button></div>`;
    }).join('') + `<h2>Total demo: ${rup(total())}</h2>` : '<p>Keranjang kosong. <a href="dimsum.html">Pilih produk</a>.</p>';
    document.querySelector('#order button').disabled = !cart.length;
}
function changeQty(i, v) {
    if (Number.isInteger(+v) && +v > 0 && +v <= 999)
        cart[i].qty = +v;
    save();
    render();
}
function removeItem(i) {
    cart.splice(i, 1);
    save();
    render();
}
render();

// Salin ringkasan pesanan
async function copyMessage(msg) {
    try {
        await navigator.clipboard.writeText(msg);
        document.querySelector('#feedback').textContent = 'Ringkasan disalin. Belum dikirim.';
    }
    catch {
        document.querySelector('#feedback').textContent = msg;
    }
}
document.querySelector('#order')?.addEventListener('submit', e => {
    e.preventDefault();
    if (!cart.length)
        return;
    let f = new FormData(e.target);
    copyMessage('Pesanan DEMO Foodina\n' + [
        ...f
    ].map(([k, v]) => k + ': ' + v).join('\n') + '\n' + cart.map(x => products.find(p => p.id === x.id).name + ' ' + packs[x.pack][0] + ' x ' + x.qty).join('\n') + '\nTotal demo: ' + rup(total()));
});
document.querySelector('#inquiry')?.addEventListener('submit', e => {
    e.preventDefault();
    copyMessage([
        ...new FormData(e.target)
    ].map(([k, v]) => k + ': ' + v).join('\n'));
});

// Pencarian produk
const search = document.querySelector('#search');
if (search)
    search.addEventListener('input', () => {
        let list = products.filter(p => (p.name + ' ' + p.desc).toLowerCase().includes(search.value.toLowerCase()));
        document.querySelector('#catalog').innerHTML = list.length ? list.map(p => card(p, true)).join('') : '<p>Produk tidak ditemukan.</p>';
    });

// Navigasi responsif
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('header nav');
if (toggle && menu) {
    toggle.addEventListener('click', () => {
        const open = menu.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
    }));
}
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
        }
    }), {
        threshold: .08
    });
    document.querySelectorAll('.home main section:not(.hero) > .section-head,.home .story > div,.home .business > .grid,.home .quality-band > div').forEach(el => {
        el.classList.add('reveal-ready');
        observer.observe(el);
    });
}

// Kontrol animasi running text
const pauseTrust = document.querySelector(".trust-control");
if (pauseTrust) {
    pauseTrust.addEventListener("click", () => {
        const paused = pauseTrust.closest(".trust").classList.toggle("is-paused");
        pauseTrust.textContent = paused ? "Putar" : "Jeda";
        pauseTrust.setAttribute("aria-pressed", String(paused));
    });
}

// Isi nomor WhatsApp resmi dalam format internasional, tanpa tanda +.
const FOODINA_WHATSAPP = "";
document.querySelectorAll('[data-wa]').forEach(button => button.addEventListener('click', () => {
    const message = button.dataset.wa === 'paket' ? 'Halo Foodina, saya tertarik paket gerobak + dimsum. Mohon informasi harga dan isi paket.' : 'Halo Foodina, saya tertarik gerobak dimsum. Mohon informasi harga dan spesifikasi.';
    if (!/^62[0-9]{8,13}$/.test(FOODINA_WHATSAPP)) {
        alert('Nomor WhatsApp sales Foodina belum tersedia.');
        return;
    }
    window.open('https://wa.me/' + FOODINA_WHATSAPP + '?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
}));

