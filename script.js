/* Sela & Sola: loja fictícia de demonstração.
   Catálogo, filtros, sacola, frete e checkout 100% simulados no navegador.
   Nenhum dado sai da página; a sacola fica no localStorage para o teste continuar. */
(function () {
  "use strict";

  var IMG = function (id, w) {
    return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=" + (w || 900) + "&q=80";
  };

  var CATEGORIES = {
    botas: "Botas",
    sapatos: "Sapatos",
    sandalias: "Sandálias",
    tenis: "Tênis de couro"
  };

  var PRODUCTS = [
    {
      id: "bota-cariri", name: "Bota Cariri", category: "botas", price: 489,
      color: "Caramelo queimado", leather: "Atanado bovino", sole: "Borracha costurada",
      note: "Cano médio e cadarço encerado, para estrada de terra e calçada de pedra.",
      desc: "A bota de todo dia da bancada: cano que abraça o tornozelo sem apertar, bico arredondado e costura aparente no contorno da sola. O couro começa firme e vai desenhando o pé nas primeiras semanas de uso.",
      sizes: [37, 38, 39, 40, 41, 42, 43, 44], ratio: "ratio-tall",
      img: IMG("1520639888713-7851133b1ed0"), alt: "Mãos amarrando os cadarços de botas de couro marrom"
    },
    {
      id: "sandalia-rio", name: "Sandália Rio São Francisco", category: "sandalias", price: 219,
      color: "Areia", leather: "Atanado macio", sole: "Cortiça com borracha",
      note: "Duas tiras largas com fivela, palmilha que molda com o calor do pé.",
      desc: "Sandália de tira larga para atravessar o dia sem pensar nela: fivela de ajuste, palmilha anatômica de cortiça e sola de borracha fina que não escorrega em piso liso.",
      sizes: [34, 35, 36, 37, 38, 39, 40], ratio: "ratio-square",
      img: IMG("1603487742131-4160ec999306"), alt: "Par de sandálias de couro claro com fivelas sobre tecido felpudo"
    },
    {
      id: "sapato-engenho", name: "Sapato Engenho", category: "sapatos", price: 399,
      color: "Conhaque", leather: "Atanado bovino", sole: "Couro com capa de borracha",
      note: "Derby de bico limpo, brilho que aparece com pano seco e paciência.",
      desc: "Um derby sem enfeite: cadarço fino, bico limpo e couro conhaque que escurece onde dobra. Vai do escritório à festa de interior sem trocar de par no caminho.",
      sizes: [38, 39, 40, 41, 42, 43, 44, 45], ratio: "ratio-wide",
      img: IMG("1449505278894-297fdb3edbc1"), alt: "Par de sapatos sociais de couro marrom sobre piso de madeira"
    },
    {
      id: "bota-chapada", name: "Bota Chapada", category: "botas", price: 459,
      color: "Caramelo", leather: "Atanado bovino", sole: "Borracha com salto baixo",
      note: "Cano curto com zíper lateral, para calçar sem sentar na calçada.",
      desc: "Botinha de cano curto com zíper lateral e salto baixo e firme. O couro caramelo combina com calça, saia e vestido de algodão, e o bico levemente alongado alonga a silhueta.",
      sizes: [34, 35, 36, 37, 38, 39, 40], ratio: "ratio-tall",
      img: IMG("1531310197839-ccf54634509e"), alt: "Pernas com botas curtas de couro caramelo em rua de pedra"
    },
    {
      id: "sapato-feira", name: "Sapato Feira de Caruaru", category: "sapatos", price: 429,
      color: "Marrom café", leather: "Atanado bovino", sole: "Couro costurado",
      note: "Fivela dupla no lugar do cadarço, homenagem ao couro das feiras livres.",
      desc: "Modelo de fivela dupla, sem cadarço para amarrar no meio do dia. O nome brinca com as feiras onde o couro nordestino sempre foi vendido em banca, com cheiro de atanado no ar.",
      sizes: [39, 40, 41, 42, 43, 44], ratio: "ratio-wide",
      img: IMG("1533867617858-e7b97e060509"), alt: "Par de sapatos de couro marrom com fivelas sobre superfície escura"
    },
    {
      id: "tenis-areia", name: "Tênis Areia", category: "tenis", price: 349,
      color: "Areia e branco", leather: "Couro liso", sole: "Borracha vulcanizada",
      note: "Cabedal de couro claro sobre sola reta, o par de bater perna na cidade.",
      desc: "Tênis de couro liso com sola reta e cadarço de algodão. É o par para andar a cidade inteira: o couro respira melhor que tecido sintético e limpa com pano úmido.",
      sizes: [36, 37, 38, 39, 40, 41, 42, 43], ratio: "ratio-square",
      img: IMG("1603808033192-082d6919d3e1"), alt: "Tênis bege de couro sobre fundo laranja"
    },
    {
      id: "bota-noite-agreste", name: "Bota Noite do Agreste", category: "botas", price: 519,
      color: "Preto tinta", leather: "Atanado bovino", sole: "Borracha tratorada leve",
      note: "Preta, de cano curto e salto firme, para noite de forró e chão de salão.",
      desc: "A bota preta da casa: cano curto, salto firme e sola que segura em piso de salão. Couro preto tinta que pede cera de vez em quando e devolve brilho discreto.",
      sizes: [35, 36, 37, 38, 39, 40, 41], ratio: "ratio-square",
      img: IMG("1582897085656-c636d006a246"), alt: "Pernas levantadas calçando botas pretas de couro"
    },
    {
      id: "sapato-mata", name: "Sapato Mata", category: "sapatos", price: 379,
      color: "Verde musgo", leather: "Atanado tingido", sole: "Borracha natural",
      note: "Brogue verde musgo com furinhos feitos um a um no bico.",
      desc: "Para quem cansou do marrom de sempre: brogue verde musgo com perfurações no bico e sola de borracha natural. O tingimento é feito na manta, então cada par sai com um tom levemente próprio.",
      sizes: [37, 38, 39, 40, 41, 42], ratio: "ratio-tall",
      img: IMG("1560343090-f0409e92791a"), alt: "Sapato brogue verde musgo sobre pedestal claro"
    },
    {
      id: "sandalia-renda", name: "Sandália Renda", category: "sandalias", price: 289,
      color: "Nude rosado", leather: "Atanado macio", sole: "Couro com salto bloco",
      note: "Tiras finas trançadas e salto bloco baixo, desenho de renda de bilro.",
      desc: "Sandália de tiras trançadas que lembram o desenho da renda de bilro, com salto bloco baixo para aguentar a festa inteira em pé. Fecha no tornozelo com fivela pequena.",
      sizes: [34, 35, 36, 37, 38, 39], ratio: "ratio-wide",
      img: IMG("1519415943484-9fa1873496d4"), alt: "Sandálias e sapatos claros de salto arranjados em círculo"
    },
    {
      id: "bota-estrada", name: "Bota Estrada Real", category: "botas", price: 549,
      color: "Marrom escuro", leather: "Atanado grosso", sole: "Borracha costurada",
      note: "A mais robusta da bancada: couro grosso, cano firme e sola para anos.",
      desc: "A bota de couro mais grosso da casa, feita para quem anda muito e troca de par pouco. Cano firme, costura reforçada no calcanhar e sola costurada que pode ser refeita quando gastar.",
      sizes: [40, 41, 42, 43, 44, 45], ratio: "ratio-tall",
      img: IMG("1638247025967-b4e38f787b76"), alt: "Pessoa de calça jeans e botas de couro marrom em calçada da cidade"
    }
  ];

  /* Frete fictício por região (primeiro dígito do CEP). Valores de demonstração. */
  var FREIGHT = {
    "0": { label: "Grande São Paulo (simulado)", price: 24.9, days: "3 a 5 dias úteis" },
    "1": { label: "Interior de SP (simulado)", price: 27.9, days: "3 a 6 dias úteis" },
    "2": { label: "RJ e ES (simulado)", price: 29.9, days: "4 a 7 dias úteis" },
    "3": { label: "MG (simulado)", price: 28.9, days: "4 a 7 dias úteis" },
    "4": { label: "BA e SE (simulado)", price: 19.9, days: "2 a 4 dias úteis" },
    "5": { label: "PE, AL, PB e RN (simulado)", price: 16.9, days: "2 a 4 dias úteis" },
    "6": { label: "CE, PI, MA, PA, AP, AM, RR e AC (simulado)", price: 34.9, days: "5 a 9 dias úteis" },
    "7": { label: "DF, GO, TO, MT, MS e RO (simulado)", price: 32.9, days: "5 a 8 dias úteis" },
    "8": { label: "PR e SC (simulado)", price: 26.9, days: "3 a 6 dias úteis" },
    "9": { label: "RS (simulado)", price: 28.9, days: "4 a 7 dias úteis" }
  };
  var FREE_FREIGHT_FROM = 499; /* subtotal demo a partir do qual o frete simulado é grátis */

  var money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  var $ = function (sel) { return document.querySelector(sel); };

  var grid = $("#product-grid");
  var resultsLine = $("#results-line");
  var emptyState = $("#empty-state");
  var searchInput = $("#search");
  var sizeFilter = $("#size-filter");
  var sortSelect = $("#sort");
  var overlay = $("#overlay");
  var modal = $("#product-modal");
  var drawer = $("#cart-drawer");
  var checkout = $("#checkout-modal");
  var toast = $("#toast");

  var state = { category: "todas", search: "", size: "", sort: "relevancia" };
  var cart = loadCart();
  var freight = null; /* { cep, label, price, days } */
  var couponApplied = false;
  var currentProduct = null;
  var selectedSize = null;
  var modalQty = 1;
  var lastFocus = null;
  var toastTimer = null;

  /* ---------- utilidades ---------- */
  function normalize(text) {
    return String(text || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function productById(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }
  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toast.hidden = true; }, 3400);
  }

  /* ---------- sacola: persistência ---------- */
  function loadCart() {
    try {
      var raw = window.localStorage.getItem("sela-sola-demo-cart-v1");
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (item) {
        var p = item && productById(item.id);
        return p && p.sizes.indexOf(item.size) !== -1 && item.qty > 0;
      }).map(function (item) {
        return { id: item.id, size: item.size, qty: Math.min(9, Math.max(1, item.qty | 0)) };
      });
    } catch (err) {
      return [];
    }
  }
  function saveCart() {
    try { window.localStorage.setItem("sela-sola-demo-cart-v1", JSON.stringify(cart)); } catch (err) { /* sem armazenamento, segue o teste */ }
  }
  function cartCount() {
    return cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
  }
  function cartSubtotal() {
    return cart.reduce(function (sum, item) {
      return sum + productById(item.id).price * item.qty;
    }, 0);
  }
  function freightPrice() {
    if (!freight) return null;
    return cartSubtotal() >= FREE_FREIGHT_FROM ? 0 : freight.price;
  }
  function discountValue() {
    return couponApplied ? Math.round(cartSubtotal() * 0.10 * 100) / 100 : 0;
  }
  function cartTotal() {
    return cartSubtotal() - discountValue() + (freightPrice() || 0);
  }

  /* ---------- catálogo ---------- */
  function buildSizeFilter() {
    var sizes = {};
    PRODUCTS.forEach(function (p) { p.sizes.forEach(function (s) { sizes[s] = true; }); });
    Object.keys(sizes).sort(function (a, b) { return a - b; }).forEach(function (size) {
      var opt = document.createElement("option");
      opt.value = size;
      opt.textContent = "Tamanho " + size;
      sizeFilter.appendChild(opt);
    });
  }

  function filteredProducts() {
    var term = normalize(state.search).trim();
    var list = PRODUCTS.filter(function (p) {
      if (state.category !== "todas" && p.category !== state.category) return false;
      if (state.size && p.sizes.indexOf(Number(state.size)) === -1) return false;
      if (term) {
        var haystack = normalize(p.name + " " + CATEGORIES[p.category] + " " + p.color + " " + p.leather + " " + p.note);
        if (haystack.indexOf(term) === -1) return false;
      }
      return true;
    });
    if (state.sort === "preco-menor") list.sort(function (a, b) { return a.price - b.price; });
    if (state.sort === "preco-maior") list.sort(function (a, b) { return b.price - a.price; });
    if (state.sort === "nome") list.sort(function (a, b) { return a.name.localeCompare(b.name, "pt-BR"); });
    return list;
  }

  function renderProducts() {
    var list = filteredProducts();
    grid.innerHTML = list.map(function (p) {
      return (
        '<article class="product">' +
          '<button type="button" class="product-media ' + p.ratio + '" data-open="' + p.id + '" aria-label="Ver detalhes de ' + escapeHtml(p.name) + '">' +
            '<img src="' + p.img + '" alt="' + escapeHtml(p.alt) + '" width="900" height="1000" loading="lazy" onerror="this.onerror=null;this.src=\'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22900%22 height=%221000%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%23e2d2b4%22/%3E%3C/svg%3E\'">' +
            '<span class="demo-tag">preço demo</span>' +
          "</button>" +
          '<p class="product-cat">' + CATEGORIES[p.category] + " · " + escapeHtml(p.color) + "</p>" +
          '<h3 class="product-name"><button type="button" data-open="' + p.id + '">' + escapeHtml(p.name) + "</button></h3>" +
          '<p class="product-note">' + escapeHtml(p.note) + "</p>" +
          '<div class="product-meta">' +
            '<p class="product-price">' + money.format(p.price) + "<small>valor fictício</small></p>" +
            '<p class="product-sizes">tamanhos<br>' + p.sizes[0] + " ao " + p.sizes[p.sizes.length - 1] + "</p>" +
          "</div>" +
          '<button type="button" class="btn btn-ghost product-cta" data-open="' + p.id + '">Escolher tamanho</button>' +
        "</article>"
      );
    }).join("");

    emptyState.hidden = list.length !== 0;
    grid.hidden = list.length === 0;
    if (list.length === 0) {
      resultsLine.textContent = "Nenhum par encontrado com esses critérios.";
    } else if (list.length === 1) {
      resultsLine.textContent = "Um par na bancada com esses critérios.";
    } else {
      resultsLine.textContent = list.length + " pares na bancada" +
        (state.category !== "todas" ? " em " + CATEGORIES[state.category].toLowerCase() : "") +
        (state.size ? ", no tamanho " + state.size : "") + ".";
    }
  }

  /* ---------- camadas (modal / sacola / checkout) ---------- */
  function openLayer(layer, preserveFocus) {
    if (!preserveFocus || !lastFocus) lastFocus = document.activeElement;
    overlay.hidden = false;
    layer.hidden = false;
    document.body.classList.add("no-scroll");
    var target = layer.querySelector("[data-autofocus]") || layer.querySelector("button, input, select, [tabindex]");
    if (target) target.focus();
  }
  function closeLayers() {
    [modal, drawer, checkout].forEach(function (layer) { layer.hidden = true; });
    overlay.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  function anyLayerOpen() {
    return !modal.hidden || !drawer.hidden || !checkout.hidden;
  }
  function trapTab(event) {
    var layer = !checkout.hidden ? checkout : (!drawer.hidden ? drawer : modal);
    var focusables = Array.prototype.slice.call(
      layer.querySelectorAll('button:not([disabled]), input:not([disabled]), select, a[href], [tabindex]:not([tabindex="-1"])')
    ).filter(function (el) { return el.offsetParent !== null; });
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); first.focus();
    }
  }

  /* ---------- modal do produto ---------- */
  function openProduct(id) {
    var p = productById(id);
    if (!p) return;
    currentProduct = p;
    selectedSize = null;
    modalQty = 1;
    $("#qty-value").textContent = "1";
    $("#qty-minus").disabled = true;
    $("#qty-plus").disabled = false;
    $("#size-error").hidden = true;
    var img = $("#modal-img");
    img.onerror = function () { img.onerror = null; img.src = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22900%22 height=%221100%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%23e2d2b4%22/%3E%3C/svg%3E"; };
    img.src = p.img;
    img.alt = p.alt;
    $("#modal-category").textContent = CATEGORIES[p.category] + " · projeto demonstrativo";
    $("#modal-title").textContent = p.name;
    $("#modal-price").innerHTML = money.format(p.price) + "<small>preço demo</small>";
    $("#modal-desc").textContent = p.desc;
    $("#modal-leather").textContent = p.leather;
    $("#modal-sole").textContent = p.sole;
    $("#modal-color").textContent = p.color;
    $("#modal-sizes").innerHTML = p.sizes.map(function (size) {
      return '<button type="button" class="size-option" data-size="' + size + '" aria-pressed="false" aria-label="Tamanho ' + size + '">' + size + "</button>";
    }).join("");
    openLayer(modal);
    $("#close-modal").focus();
  }

  function addToCart() {
    if (!currentProduct) return;
    if (!selectedSize) {
      $("#size-error").hidden = false;
      var firstSize = $("#modal-sizes .size-option");
      if (firstSize) firstSize.focus();
      return;
    }
    var existing = null;
    cart.forEach(function (item) {
      if (item.id === currentProduct.id && item.size === selectedSize) existing = item;
    });
    if (existing) existing.qty = Math.min(9, existing.qty + modalQty);
    else cart.push({ id: currentProduct.id, size: selectedSize, qty: modalQty });
    saveCart();
    renderCart();
    modal.hidden = true;
    showToast(currentProduct.name + ", tamanho " + selectedSize + ", entrou na sacola (demo).");
    openLayer(drawer, true);
    $("#close-cart").focus();
  }

  /* ---------- sacola ---------- */
  function renderCart() {
    var count = cartCount();
    var badge = $("#cart-count");
    badge.textContent = count;
    badge.setAttribute("aria-label", count + (count === 1 ? " item" : " itens") + " na sacola");

    var wrap = $("#cart-items");
    var empty = cart.length === 0;
    $("#cart-empty").hidden = !empty;
    $("#cart-foot").hidden = empty;
    wrap.hidden = empty;

    wrap.innerHTML = cart.map(function (item, index) {
      var p = productById(item.id);
      return (
        '<div class="cart-item">' +
          '<img src="' + p.img + '" alt="' + escapeHtml(p.alt) + '" width="200" height="240" loading="lazy" onerror="this.onerror=null;this.src=\'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22240%22%3E%3Crect width=%22100%25%22 height=%22100%25%22 fill=%22%23e2d2b4%22/%3E%3C/svg%3E\'">' +
          "<div>" +
            "<h3>" + escapeHtml(p.name) + "</h3>" +
            '<p class="cart-item-meta">' + CATEGORIES[p.category] + " · tamanho " + item.size + " · " + money.format(p.price) + " (demo)</p>" +
            '<div class="cart-item-controls">' +
              '<span class="mini-stepper">' +
                '<button type="button" data-dec="' + index + '" aria-label="Diminuir quantidade de ' + escapeHtml(p.name) + ' tamanho ' + item.size + '">−</button>' +
                "<output aria-label=\"Quantidade\">" + item.qty + "</output>" +
                '<button type="button" data-inc="' + index + '" aria-label="Aumentar quantidade de ' + escapeHtml(p.name) + ' tamanho ' + item.size + '">+</button>' +
              "</span>" +
              '<button type="button" class="remove-item" data-remove="' + index + '">remover</button>' +
            "</div>" +
          "</div>" +
          '<p class="cart-item-price">' + money.format(p.price * item.qty) + "</p>" +
        "</div>"
      );
    }).join("");

    var subtotal = cartSubtotal();
    var ship = freightPrice();
    var discount = discountValue();
    $("#cart-subtotal").textContent = money.format(subtotal);
    $("#cart-discount-line").hidden = discount === 0;
    $("#cart-discount").textContent = "- " + money.format(discount);
    $("#cart-shipping").textContent = ship === null ? "a calcular" : (ship === 0 ? "grátis (simulado)" : money.format(ship));
    $("#cart-total").textContent = money.format(cartTotal());
    var falta = FREE_FREIGHT_FROM - subtotal;
    $("#freight-progress-text").textContent = falta > 0
      ? "Faltam " + money.format(falta) + " de subtotal demo para o frete simulado sair grátis."
      : "Frete simulado grátis liberado neste subtotal demo.";
    $("#freight-progress-bar").style.width = Math.min(100, subtotal / FREE_FREIGHT_FROM * 100) + "%";
  }

  function formatCep(value) {
    var digits = value.replace(/\D/g, "").slice(0, 8);
    return digits.length > 5 ? digits.slice(0, 5) + "-" + digits.slice(5) : digits;
  }

  function calcFreight() {
    var input = $("#cep");
    var feedback = $("#cep-feedback");
    var digits = input.value.replace(/\D/g, "");
    if (digits.length !== 8) {
      freight = null;
      feedback.textContent = "Digite um CEP com 8 números para simular o frete. Pode inventar um.";
      feedback.classList.add("is-error");
      renderCart();
      input.focus();
      return;
    }
    var rule = FREIGHT[digits.charAt(0)];
    freight = { cep: formatCep(digits), label: rule.label, price: rule.price, days: rule.days };
    feedback.classList.remove("is-error");
    feedback.textContent = "Frete simulado para " + freight.cep + ", " + rule.label + ", prazo fictício de " + rule.days + "." +
      (cartSubtotal() >= FREE_FREIGHT_FROM
        ? " Como o subtotal demo passou de " + money.format(FREE_FREIGHT_FROM) + ", o frete sai grátis nesta simulação."
        : " Acima de " + money.format(FREE_FREIGHT_FROM) + " de subtotal demo, o frete simulado é grátis.");
    renderCart();
  }

  /* ---------- checkout ---------- */
  function renderCheckoutSummary() {
    var subtotal = cartSubtotal();
    var ship = freightPrice();
    var lines = cart.map(function (item) {
      var p = productById(item.id);
      return '<div class="sum-line"><span>' + escapeHtml(p.name) + " · tam. " + item.size + " × " + item.qty + "</span><span>" + money.format(p.price * item.qty) + "</span></div>";
    }).join("");
    lines += '<div class="sum-line"><span>Frete simulado' + (freight ? " para " + freight.cep : "") + "</span><span>" +
      (ship === null ? "a calcular na sacola" : (ship === 0 ? "grátis" : money.format(ship))) + "</span></div>";
    if (discountValue() > 0) {
      lines += '<div class="sum-line"><span>Cupom BANCADA10 (demo)</span><span>- ' + money.format(discountValue()) + "</span></div>";
    }
    lines += '<div class="sum-line sum-total"><span>Total simulado</span><span>' + money.format(cartTotal()) + "</span></div>";
    $("#checkout-summary").innerHTML = lines;
  }

  function openCheckout() {
    if (!cart.length) return;
    $("#checkout-step-form").hidden = false;
    $("#checkout-step-done").hidden = true;
    $("#checkout-error").hidden = true;
    if (freight) $("#ck-cep").value = freight.cep;
    renderCheckoutSummary();
    drawer.hidden = true;
    openLayer(checkout, true);
    $("#ck-name").focus();
  }

  function submitCheckout(event) {
    event.preventDefault();
    var name = $("#ck-name").value.trim();
    var email = $("#ck-email").value.trim();
    var address = $("#ck-address").value.trim();
    var city = $("#ck-city").value.trim();
    var uf = $("#ck-uf").value.trim().toUpperCase();
    var cepDigits = $("#ck-cep").value.replace(/\D/g, "");
    var payment = (document.querySelector('input[name="payment"]:checked') || {}).value || "Pix (simulado)";
    var error = $("#checkout-error");

    var problem = "";
    if (name.length < 3) problem = "Conte seu nome completo para a encenação ficar completa.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) problem = "Confira o e-mail: ele precisa ter @ e um domínio, mesmo sendo de mentirinha.";
    else if (address.length < 6) problem = "Informe rua, número e bairro do endereço fictício de entrega.";
    else if (city.length < 2) problem = "Informe a cidade de entrega.";
    else if (!/^[A-Z]{2}$/.test(uf)) problem = "Escolha a UF de entrega.";
    else if (cepDigits.length !== 8) problem = "Informe o CEP de entrega com 8 números para fechar o frete simulado. Pode inventar um.";

    if (problem) {
      error.textContent = problem;
      error.hidden = false;
      error.scrollIntoView({ block: "nearest" });
      return;
    }
    error.hidden = true;

    var rule = FREIGHT[cepDigits.charAt(0)];
    freight = { cep: formatCep(cepDigits), label: rule.label, price: rule.price, days: rule.days };
    var total = cartTotal();
    var items = cartCount();
    var code = "DEMO-" + Math.random().toString(36).slice(2, 7).toUpperCase();

    $("#done-text").textContent =
      "Pronto, " + name.split(" ")[0] + ": o pedido de mentirinha " + code + " foi confirmado nesta página. " +
      "Numa loja real, os detalhes iriam para " + email + " e o par seguiria para " + city + "/" + uf + ".";
    $("#done-details").innerHTML =
      "<div><dt>Código do pedido</dt><dd>" + code + "</dd></div>" +
      "<div><dt>Itens</dt><dd>" + items + (items === 1 ? " par" : " pares") + "</dd></div>" +
      "<div><dt>Pagamento</dt><dd>" + escapeHtml(payment) + "</dd></div>" +
      "<div><dt>Entrega</dt><dd>" + escapeHtml(address) + ", " + escapeHtml(city) + "/" + escapeHtml(uf) +
        (freight ? " · CEP " + freight.cep : "") + "</dd></div>" +
      "<div><dt>Prazo</dt><dd>" + (freight ? freight.days + " (fictício)" : "a combinar na simulação") + "</dd></div>" +
      (discountValue() > 0 ? "<div><dt>Cupom BANCADA10</dt><dd>- " + money.format(discountValue()) + "</dd></div>" : "") +
      "<div><dt>Total simulado</dt><dd>" + money.format(total) + "</dd></div>";

    cart = [];
    freight = null;
    couponApplied = false;
    $("#cep").value = "";
    $("#cep-feedback").textContent = "";
    $("#coupon").value = "";
    $("#coupon-feedback").textContent = "";
    saveCart();
    renderCart();
    event.target.reset();
    $("#checkout-step-form").hidden = true;
    $("#checkout-step-done").hidden = false;
    $("#done-close").focus();
  }

  /* ---------- eventos ---------- */
  function bindEvents() {
    $("#filters").addEventListener("submit", function (e) { e.preventDefault(); });
    searchInput.addEventListener("input", function () {
      state.search = searchInput.value;
      $("#clear-search").hidden = !searchInput.value;
      renderProducts();
    });
    $("#clear-search").addEventListener("click", function () {
      searchInput.value = "";
      $("#clear-search").hidden = true;
      state.search = "";
      $("#clear-search").hidden = true;
      renderProducts();
      searchInput.focus();
    });
    $("#coupon-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var code = $("#coupon").value.trim().toUpperCase();
      var feedback = $("#coupon-feedback");
      if (code === "BANCADA10") {
        couponApplied = true;
        feedback.classList.remove("is-error");
        feedback.textContent = "Cupom aplicado: 10% de desconto simulado no subtotal.";
      } else {
        couponApplied = false;
        feedback.classList.add("is-error");
        feedback.textContent = code ? "Esse cupom não existe nesta demonstração. Tente BANCADA10." : "Digite um cupom. Dica da demo: BANCADA10.";
      }
      renderCart();
    });
    var ckCep = $("#ck-cep");
    ckCep.addEventListener("input", function () { ckCep.value = formatCep(ckCep.value); });
    sizeFilter.addEventListener("change", function () {
      state.size = sizeFilter.value;
      renderProducts();
    });
    sortSelect.addEventListener("change", function () {
      state.sort = sortSelect.value;
      renderProducts();
    });
    $("#category-pills").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.category = btn.getAttribute("data-category");
      Array.prototype.forEach.call(this.querySelectorAll(".pill"), function (pill) {
        var active = pill === btn;
        pill.classList.toggle("is-active", active);
        pill.setAttribute("aria-pressed", active ? "true" : "false");
      });
      renderProducts();
    });
    $("#clear-filters").addEventListener("click", function () {
      state = { category: "todas", search: "", size: "", sort: "relevancia" };
      searchInput.value = "";
      $("#clear-search").hidden = true;
      sizeFilter.value = "";
      sortSelect.value = "relevancia";
      Array.prototype.forEach.call(document.querySelectorAll("#category-pills .pill"), function (pill) {
        var active = pill.getAttribute("data-category") === "todas";
        pill.classList.toggle("is-active", active);
        pill.setAttribute("aria-pressed", active ? "true" : "false");
      });
      renderProducts();
      searchInput.focus();
    });

    grid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-open]");
      if (btn) openProduct(btn.getAttribute("data-open"));
    });

    $("#modal-sizes").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-size]");
      if (!btn) return;
      selectedSize = Number(btn.getAttribute("data-size"));
      $("#size-error").hidden = true;
      Array.prototype.forEach.call(this.querySelectorAll(".size-option"), function (opt) {
        var active = opt === btn;
        opt.classList.toggle("is-selected", active);
        opt.setAttribute("aria-pressed", active ? "true" : "false");
      });
    });
    function syncQty() {
      $("#qty-value").textContent = modalQty;
      $("#qty-minus").disabled = modalQty <= 1;
      $("#qty-plus").disabled = modalQty >= 9;
    }
    $("#qty-minus").addEventListener("click", function () {
      modalQty = Math.max(1, modalQty - 1); syncQty();
    });
    $("#qty-plus").addEventListener("click", function () {
      modalQty = Math.min(9, modalQty + 1); syncQty();
    });
    $("#add-to-cart").addEventListener("click", addToCart);
    $("#close-modal").addEventListener("click", closeLayers);

    $("#open-cart").addEventListener("click", function () {
      renderCart();
      openLayer(drawer);
      $("#close-cart").focus();
    });
    $("#close-cart").addEventListener("click", closeLayers);
    $("#cart-go-shop").addEventListener("click", function () {
      closeLayers();
      document.getElementById("loja").scrollIntoView({ behavior: "smooth" });
    });
    $("#cart-items").addEventListener("click", function (e) {
      var inc = e.target.closest("[data-inc]");
      var dec = e.target.closest("[data-dec]");
      var rem = e.target.closest("[data-remove]");
      if (inc) {
        var i = Number(inc.getAttribute("data-inc"));
        cart[i].qty = Math.min(9, cart[i].qty + 1);
      } else if (dec) {
        var j = Number(dec.getAttribute("data-dec"));
        cart[j].qty -= 1;
        if (cart[j].qty <= 0) cart.splice(j, 1);
      } else if (rem) {
        var removed = cart.splice(Number(rem.getAttribute("data-remove")), 1)[0];
        if (removed) showToast(productById(removed.id).name + " saiu da sacola.");
      } else {
        return;
      }
      saveCart();
      renderCart();
    });

    var cepInput = $("#cep");
    cepInput.addEventListener("input", function () { cepInput.value = formatCep(cepInput.value); });
    $("#cep-form").addEventListener("submit", function (e) {
      e.preventDefault();
      calcFreight();
    });

    $("#open-checkout").addEventListener("click", openCheckout);
    $("#close-checkout").addEventListener("click", closeLayers);
    $("#checkout-form").addEventListener("submit", submitCheckout);
    $("#done-close").addEventListener("click", function () {
      closeLayers();
      document.getElementById("loja").scrollIntoView({ behavior: "smooth" });
    });

    overlay.addEventListener("click", closeLayers);
    document.addEventListener("keydown", function (e) {
      if (!anyLayerOpen()) return;
      if (e.key === "Escape") closeLayers();
      if (e.key === "Tab") trapTab(e);
    });
  }

  /* ---------- animação moderada (GSAP), respeitando movimento reduzido ---------- */
  function animate() {
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof window.gsap === "undefined") return;
    var gsap = window.gsap;
    gsap.from(".hero .reveal", {
      y: 26, opacity: 0, duration: 0.85, ease: "power3.out", stagger: 0.12, clearProps: "transform,opacity"
    });
    if (typeof window.ScrollTrigger !== "undefined") {
      gsap.registerPlugin(window.ScrollTrigger);
      [".shop .section-head", ".craft-copy", ".guide-grid", ".faq-list"].forEach(function (sel) {
        gsap.from(sel, {
          y: 30, opacity: 0, duration: 0.8, ease: "power3.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: sel, start: "top 86%" }
        });
      });
    }
  }

  buildSizeFilter();
  renderProducts();
  renderCart();
  bindEvents();
  animate();
})();
