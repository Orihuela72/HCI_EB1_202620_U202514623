// =========================================================
// DATOS INICIALES DE PRODUCTOS (PANTALLA 1 Y PANTALLA 3)
// =========================================================
const initialProducts = [
  {
    id: 1,
    name: "Silla",
    category: "mueble",
    description: "silla",
    modality: "Trueque",
    condition: 7,
    clicks: 148,
    advertiser: "Lucía Mendoza - San Borja - 991 234 567",
    image:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
          <rect width="200" height="200" fill="#E3EEF8"/>
          <rect x="65" y="35" width="70" height="55" rx="8" fill="#2B5B84"/>
          <rect x="60" y="95" width="80" height="16" rx="6" fill="#6D28D9"/>
          <rect x="68" y="111" width="12" height="54" fill="#2B5B84"/>
          <rect x="120" y="111" width="12" height="54" fill="#2B5B84"/>
        </svg>
      `)
  },
  {
    id: 2,
    name: "Polo",
    category: "ropa",
    description: "rosa",
    modality: "Donacion",
    condition: 9,
    clicks: 94,
    advertiser: "Andrés Torres - Miraflores - 992 345 678",
    image:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
          <rect width="200" height="200" fill="#FCE7F3"/>
          <path d="M60 45 L82 35 Q100 48 118 35 L140 45 L162 78 L142 92 L130 76 L130 160 L70 160 L70 76 L58 92 L38 78 Z" fill="#EC4899"/>
        </svg>
      `)
  },
  {
    id: 3,
    name: "Lámpara",
    category: "objetos domesticos",
    description: "foco roto",
    modality: "Donacion",
    condition: 5,
    clicks: 63,
    advertiser: "Jorge Salazar - Surco - 993 456 789",
    image:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
          <rect width="200" height="200" fill="#E3EEF8"/>
          <polygon points="65,45 135,45 152,95 48,95" fill="#6D28D9"/>
          <rect x="94" y="95" width="12" height="55" fill="#2B5B84"/>
          <rect x="70" y="150" width="60" height="12" rx="6" fill="#2B5B84"/>
        </svg>
      `)
  }
];

let products = [...initialProducts];
let currentRoute = "inicio";
let currentLang = "es";
let selectedModality = "todos";
let uploadedImageDataUrl = "";

// =========================================================
// DICCIONARIO BILINGÜE (ESPAÑOL / INGLÉS)
// =========================================================
const translations = {
  es: {
    nav_home: "Inicio",
    nav_search: "Búsqueda",
    nav_barter_nav: "Trueque",
    nav_cta_barter: "Trueque",
    org_badge: "Supervisado por Organización ReusaHogar",
    hero_today: '¡Hoy acordamos!: <span class="highlight-number">¡60 trueques y 7 donaciones!</span>',
    hero_sub: "Dando una segunda vida a muebles, ropa y objetos del hogar de forma segura y solidaria.",
    about_title: "¿Quiénes somos?",
    about_text:
      "<strong>ReusaHogar</strong> es una plataforma comunitaria y organización dedicada a reducir el desperdicio doméstico conectando a vecinos y anunciantes responsables. Facilitamos el intercambio justo (trueque) y la donación directa de muebles, vestimenta y artículos del hogar, verificando cada publicación para garantizar confianza y transparencia.",
    popular_title: "Artículos populares del día",
    search_heading: "Explorar catálogo del hogar",
    search_subheading: "Encuentra muebles, ropa y objetos disponibles mediante trueque o donación.",
    label_search: "Buscar producto",
    placeholder_search: "Ej. Silla, polo, lámpara...",
    label_type: "Tipo de objeto",
    opt_all_types: "Todos los tipos",
    opt_furniture: "Mueble",
    opt_clothes: "Ropa",
    opt_home: "Objetos domésticos",
    label_condition: "Estado mínimo",
    opt_any_cond: "Cualquier estado",
    label_modality: "Modalidad:",
    btn_all: "Todos",
    btn_donation: "Donación",
    btn_barter: "Trueque",
    advertiser_title: "Rellenar datos para anunciante",
    advertiser_subtitle: "Publica un mueble, prenda u objeto doméstico para intercambio o donación supervisado por ReusaHogar.",
    form_photo_label: "Foto del artículo",
    form_photo_box: "Recuadro para subir foto",
    form_photo_hint: "Haz clic aquí para seleccionar imagen",
    btn_sample_img: "Usar imagen de muestra",
    form_name: "Nombre del producto",
    form_category: "Categoría",
    form_modality: "Tipo de oferta",
    form_score: "Puntuación de estado (1 a 10)",
    form_desc: "Descripción del artículo",
    form_adv_data: "Datos del anunciante (Nombre, distrito, teléfono/correo)",
    btn_publish: "Publicar artículo en ReusaHogar",
    rec_title: "Recomendaciones para ingresar tus datos correctamente",
    th_aspect: "Campo",
    th_tip: "Recomendación clave",
    th_example: "Ejemplo válido",
    td_photo: "Fotografía",
    td_photo_tip: "Usa luz natural y muestra el objeto completo sin filtros.",
    td_photo_ex: "Foto frontal de silla de madera limpia.",
    td_desc: "Descripción",
    td_desc_tip: "Detalla defectos reales (rayones, piezas faltantes) con honestidad.",
    td_desc_ex: '"Lámpara funcional, foco roto."',
    td_cond: "Estado (/10)",
    td_cond_tip: "10 = como nuevo, 7 = buen uso, 5 = requiere reparación menor.",
    td_data: "Tus Datos",
    td_data_tip: "Incluye zona de entrega y un canal activo para coordinar rápido.",
    footer_org: "Organización de Economía Circular del Hogar",
    footer_contact: "Contacto oficial",
    btn_read: "Leer página",
    ai_btn: "Chat IA",
    clicks_word: "Clics"
  },
  en: {
    nav_home: "Home",
    nav_search: "Search",
    nav_barter_nav: "Barter",
    nav_cta_barter: "Barter",
    org_badge: "Supervised by ReusaHogar Organization",
    hero_today: 'Today we agreed on!: <span class="highlight-number">60 barters & 7 donations!</span>',
    hero_sub: "Giving a second life to furniture, clothing, and household items safely and collaboratively.",
    about_title: "Who are we?",
    about_text:
      "<strong>ReusaHogar</strong> is a community marketplace and organization dedicated to reducing household waste by connecting neighbors and responsible advertisers. We facilitate fair bartering and direct donations of furniture, clothing, and household goods.",
    popular_title: "Popular items of the day",
    search_heading: "Explore household catalog",
    search_subheading: "Find furniture, clothes, and household items available for barter or donation.",
    label_search: "Search product",
    placeholder_search: "E.g. Chair, polo shirt, lamp...",
    label_type: "Item type",
    opt_all_types: "All types",
    opt_furniture: "Furniture",
    opt_clothes: "Clothing",
    opt_home: "Household items",
    label_condition: "Minimum condition",
    opt_any_cond: "Any condition",
    label_modality: "Modality:",
    btn_all: "All",
    btn_donation: "Donation",
    btn_barter: "Barter",
    advertiser_title: "Fill in advertiser details",
    advertiser_subtitle: "Post furniture, clothing, or household objects for barter or donation supervised by ReusaHogar.",
    form_photo_label: "Item photo",
    form_photo_box: "Box to upload photo",
    form_photo_hint: "Click here to select an image",
    btn_sample_img: "Use sample image",
    form_name: "Product name",
    form_category: "Category",
    form_modality: "Offer type",
    form_score: "Condition score (1 to 10)",
    form_desc: "Item description",
    form_adv_data: "Advertiser details (Name, district, phone/email)",
    btn_publish: "Publish item on ReusaHogar",
    rec_title: "Recommendations for entering your information",
    th_aspect: "Field",
    th_tip: "Key recommendation",
    th_example: "Valid example",
    td_photo: "Photo",
    td_photo_tip: "Use natural light and show the full item without filters.",
    td_photo_ex: "Front photo of a clean wooden chair.",
    td_desc: "Description",
    td_desc_tip: "Honestly detail real flaws (scratches, missing parts).",
    td_desc_ex: '"Working lamp, broken bulb."',
    td_cond: "Condition (/10)",
    td_cond_tip: "10 = like new, 7 = good use, 5 = needs minor repair.",
    td_data: "Your Details",
    td_data_tip: "Include pickup area and an active contact channel.",
    footer_org: "Household Circular Economy Organization",
    footer_contact: "Official Contact",
    btn_read: "Read page",
    ai_btn: "AI Chat",
    clicks_word: "Clicks"
  }
};

// =========================================================
// NAVEGACIÓN ENTRE PANTALLAS
// =========================================================
function navigateTo(route) {
  currentRoute = route;

  document.querySelectorAll(".screen").forEach((sec) => sec.classList.remove("active"));
  const targetScreen = document.getElementById(`screen-${route}`);
  if (targetScreen) targetScreen.classList.add("active");

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.route === route);
  });

  // Actualizar contexto del chat IA
  const badge = document.getElementById("ai-context-badge");
  const routeNames = {
    inicio: currentLang === "es" ? "Inicio (Estadísticas y Popular)" : "Home (Stats & Popular)",
    busqueda: currentLang === "es" ? "Búsqueda (Catálogo Cliente)" : "Search (Client Catalog)",
    trueque: currentLang === "es" ? "Trueque (Formulario Anunciante)" : "Barter (Advertiser Form)"
  };
  badge.textContent = `Contexto: ${routeNames[route]}`;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-route]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    navigateTo(el.dataset.route);
  });
});

// =========================================================
// RENDERIZADO DE PRODUCTOS (PANTALLA 1 Y PANTALLA 3)
// =========================================================
function renderPopularHome() {
  const container = document.getElementById("popular-list");
  // Mostrar el artículo popular principal (Silla) y los más clicados
  const sorted = [...products].sort((a, b) => b.clicks - a.clicks);
  const topItem = sorted[0];

  container.innerHTML = `
    <article class="product-card">
      <div class="product-left">
        <img src="${topItem.image}" alt="${topItem.name}" class="product-img" />
        <div class="product-info">
          <span class="product-meta-tag">${topItem.category}</span>
          <h3>${topItem.name}</h3>
          <p class="product-desc">${topItem.description}</p>
          <div style="margin-top:8px;">
            <button class="btn-primary-purple" onclick="openItemModal(${topItem.id})">
              ${topItem.modality === "Trueque" ? (currentLang === "es" ? "Trueque" : "Barter") : (currentLang === "es" ? "Donación" : "Donation")}
            </button>
            <span class="condition-badge" style="margin-left:8px;">
              ${currentLang === "es" ? "Estado" : "Condition"}: ${topItem.condition}/10
            </span>
          </div>
        </div>
      </div>
      <div class="product-right">
        <div class="clicks-box">
          <span class="clicks-number" id="home-clicks-count">${topItem.clicks}</span>
          <span class="clicks-label">${translations[currentLang].clicks_word}</span>
        </div>
      </div>
    </article>
  `;
}

function renderCatalog() {
  const container = document.getElementById("catalog-list");
  const query = document.getElementById("search-query").value.trim().toLowerCase();
  const typeFilter = document.getElementById("filter-type").value;
  const minCondition = parseInt(document.getElementById("filter-condition").value, 10);

  const filtered = products.filter((item) => {
    const matchesText =
      item.name.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);
    const matchesType = typeFilter === "todos" || item.category === typeFilter;
    const matchesModality =
      selectedModality === "todos" || item.modality === selectedModality;
    const matchesCond = item.condition >= minCondition;

    return matchesText && matchesType && matchesModality && matchesCond;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="card-blue" style="text-align:center;">
        <p>${currentLang === "es" ? "No se encontraron productos con esos filtros." : "No products found with those filters."}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered
    .map(
      (item) => `
      <article class="product-card">
        <div class="product-left">
          <img src="${item.image}" alt="${item.name}" class="product-img" />
          <div class="product-info">
            <span class="product-meta-tag">${item.category}</span>
            <h3>${item.name}</h3>
            <p class="product-desc">${item.description}</p>
          </div>
        </div>
        <div class="product-right">
          <button class="btn-primary-purple" onclick="openItemModal(${item.id})">
            ${item.modality === "Trueque" ? (currentLang === "es" ? "Trueque" : "Barter") : (currentLang === "es" ? "Donación" : "Donation")}
          </button>
          <span class="condition-badge">
            ${currentLang === "es" ? "Estado" : "Condition"} ${item.condition}/10
          </span>
        </div>
      </article>
    `
    )
    .join("");
}

// Eventos de filtros Pantalla 1
document.getElementById("search-query").addEventListener("input", renderCatalog);
document.getElementById("filter-type").addEventListener("change", renderCatalog);
document.getElementById("filter-condition").addEventListener("change", renderCatalog);

document.querySelectorAll(".btn-filter-blue").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".btn-filter-blue").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedModality = btn.dataset.modality;
    renderCatalog();
  });
});

// =========================================================
// MODAL DE INTERACCIÓN Y CONTEO DE CLICS
// =========================================================
window.openItemModal = function (id) {
  const item = products.find((p) => p.id === id);
  if (!item) return;

  item.clicks += 1;
  renderPopularHome();

  const modal = document.getElementById("item-modal");
  const modalBody = document.getElementById("modal-body");

  modalBody.innerHTML = `
    <h2 style="color:var(--blue-30-primary); margin-bottom:8px;">${item.name} (${item.modality})</h2>
    <p style="margin-bottom:10px;"><strong>${currentLang === "es" ? "Descripción:" : "Description:"}</strong> ${item.description}</p>
    <p style="margin-bottom:10px;"><strong>${currentLang === "es" ? "Estado:" : "Condition:"}</strong> ${item.condition}/10</p>
    <div style="background:var(--blue-30-soft); padding:12px; border-radius:10px; margin-bottom:14px;">
      <strong>${currentLang === "es" ? "Datos del anunciante:" : "Advertiser contact:"}</strong><br/>
      <span>${item.advertiser}</span>
    </div>
    <p style="font-size:0.85rem; color:var(--text-muted);">
      🛡️ ${currentLang === "es" ? "Transacción supervisada por Organización ReusaHogar." : "Transaction supervised by ReusaHogar Organization."}
    </p>
  `;

  modal.classList.remove("hidden");
};

document.getElementById("close-modal").addEventListener("click", () => {
  document.getElementById("item-modal").classList.add("hidden");
});

// =========================================================
// PANTALLA 2: SUBIDA DE FOTO Y PUBLICACIÓN DE ANUNCIANTE
// =========================================================
const dropzone = document.getElementById("photo-dropzone");
const photoInput = document.getElementById("item-photo-input");
const photoPreview = document.getElementById("photo-preview");
const photoPlaceholder = document.getElementById("photo-placeholder");

dropzone.addEventListener("click", () => photoInput.click());

photoInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    uploadedImageDataUrl = ev.target.result;
    photoPreview.src = uploadedImageDataUrl;
    photoPreview.classList.remove("hidden");
    photoPlaceholder.classList.add("hidden");
  };
  reader.readAsDataURL(file);
});

document.getElementById("btn-sample-photo").addEventListener("click", () => {
  uploadedImageDataUrl =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#E3EEF8"/>
        <rect x="45" y="75" width="110" height="65" rx="10" fill="#2B5B84"/>
        <circle cx="100" cy="60" r="18" fill="#6D28D9"/>
      </svg>
    `);
  photoPreview.src = uploadedImageDataUrl;
  photoPreview.classList.remove("hidden");
  photoPlaceholder.classList.add("hidden");
});

document.getElementById("publish-form").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("item-name").value.trim();
  const category = document.getElementById("item-category").value;
  const modality = document.getElementById("item-modality").value;
  const condition = parseInt(document.getElementById("item-condition").value, 10);
  const description = document.getElementById("item-description").value.trim();
  const advertiser = document.getElementById("advertiser-data").value.trim();

  const fallbackImg =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
        <rect width="200" height="200" fill="#F3E8FF"/>
        <text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" font-size="22" font-family="sans-serif" fill="#6D28D9">ReusaHogar</text>
      </svg>
    `);

  products.unshift({
    id: Date.now(),
    name,
    category,
    description,
    modality,
    condition,
    clicks: 1,
    advertiser,
    image: uploadedImageDataUrl || fallbackImg
  });

  // Limpiar formulario
  e.target.reset();
  uploadedImageDataUrl = "";
  photoPreview.classList.add("hidden");
  photoPlaceholder.classList.remove("hidden");

  renderCatalog();
  renderPopularHome();

  alert(
    currentLang === "es"
      ? "¡Artículo publicado con éxito en ReusaHogar!"
      : "Item successfully published on ReusaHogar!"
  );
  navigateTo("busqueda");
});

// =========================================================
// PIE DE PÁGINA: CAMBIO DE IDIOMA Y LECTURA POR ALTAVOZ
// =========================================================
document.getElementById("btn-lang").addEventListener("click", () => {
  currentLang = currentLang === "es" ? "en" : "es";
  document.getElementById("lang-label").textContent =
    currentLang === "es" ? "Español / EN" : "English / ES";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (translations[currentLang][key]) {
      el.innerHTML = translations[currentLang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (translations[currentLang][key]) {
      el.placeholder = translations[currentLang][key];
    }
  });

  renderCatalog();
  renderPopularHome();
});

// Botón Leer por altavoces (Web Speech API)
document.getElementById("btn-read").addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    alert("Tu navegador no soporta lectura en voz alta.");
    return;
  }

  window.speechSynthesis.cancel();

  let speechText = "";
  if (currentRoute === "busqueda") {
    speechText =
      currentLang === "es"
        ? "Pantalla de búsqueda para clientes. Aquí puedes usar los filtros por tipo: mueble, ropa u objetos domésticos, filtrar por estado y elegir entre donación o trueque. Actualmente destacan: Silla en trueque estado 7 de 10, Polo rosa en donación estado 9 de 10, y Lámpara con foco roto en donación estado 5 de 10."
        : "Client search screen. Use filters by type: furniture, clothes, or household items, filter by condition, and choose between donation or barter.";
  } else if (currentRoute === "trueque") {
    speechText =
      currentLang === "es"
        ? "Pantalla para anunciantes. Rellena los datos para publicar tu artículo: sube una foto en el recuadro izquierdo, escribe la descripción, indica la puntuación de estado sobre 10 y agrega tus datos de contacto. Revisa la tabla inferior de recomendaciones para publicar con claridad."
        : "Advertiser screen. Fill in your item photo, description, condition score out of 10, and your contact details. Check the recommendations table below.";
  } else {
    speechText =
      currentLang === "es"
        ? "Bienvenido a ReusaHogar. Hoy acordamos 60 trueques y 7 donaciones. Somos una organización que impulsa el intercambio y donación responsable de objetos del hogar. El artículo popular del día es la Silla, disponible para trueque con estado 7 de 10."
        : "Welcome to ReusaHogar. Today we agreed on 60 barters and 7 donations. We are an organization promoting responsible household exchange. Today's popular item is the Chair.";
  }

  const utterance = new SpeechSynthesisUtterance(speechText);
  utterance.lang = currentLang === "es" ? "es-ES" : "en-US";
  window.speechSynthesis.speak(utterance);
});

// =========================================================
// CHAT DE IA CONTEXTUAL
// =========================================================
const chatWindow = document.getElementById("ai-chat-window");
const chatMessages = document.getElementById("ai-chat-messages");
const chatInput = document.getElementById("ai-chat-input");

document.getElementById("toggle-ai-chat").addEventListener("click", () => {
  chatWindow.classList.toggle("hidden");
});

document.getElementById("close-chat").addEventListener("click", () => {
  chatWindow.classList.add("hidden");
});

function appendChatMessage(text, sender) {
  const div = document.createElement("div");
  div.className = `ai-msg ${sender}`;
  div.innerHTML = text;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getAIResponse(question) {
  const q = question.toLowerCase();

  if (q.includes("nombre") || q.includes("suger") || q.includes("producto")) {
    return "💡 <strong>Ideas de nombres claros:</strong> Usa <em>[Objeto] + [Material/Color] + [Detalle]</em>. Por ejemplo: <em>'Silla de madera clásica'</em>, <em>'Polo algodón rosa talla M'</em> o <em>'Lámpara de mesa sin foco'</em>.";
  }

  if (q.includes("estado") || q.includes("10") || q.includes("significa")) {
    return "📊 <strong>Significado del estado (/10):</strong><br>• <strong>9-10:</strong> Como nuevo, sin detalles.<br>• <strong>7-8:</strong> Buen estado funcional con uso normal.<br>• <strong>5-6:</strong> Funcional pero requiere arreglo menor (ej. foco roto).";
  }

  if (q.includes("trueque") || q.includes("donacion") || q.includes("donación")) {
    return "♻️ <strong>Trueque</strong> significa intercambiar tu objeto por otro artículo que necesites sin usar dinero. <strong>Donación</strong> es entregarlo gratuitamente a alguien de la comunidad bajo la supervisión de ReusaHogar.";
  }

  if (q.includes("funciona") || q.includes("pagina") || q.includes("página") || q.includes("web")) {
    if (currentRoute === "inicio") {
      return "🏠 Estás en <strong>Inicio</strong>: aquí ves nuestro impacto diario (60 trueques y 7 donaciones), quiénes somos y el artículo más popular del día con su contador de clics.";
    }
    if (currentRoute === "busqueda") {
      return "🔍 Estás en <strong>Búsqueda</strong>: escribe el nombre del producto, filtra por categoría (mueble, ropa, objetos domésticos), estado mínimo o elige entre <em>Donación</em> y <em>Trueque</em>.";
    }
    return "📝 Estás en <strong>Trueque (Anunciante)</strong>: sube una foto, describe tu objeto, califica su estado sobre 10 y deja tus datos. ReusaHogar supervisa la publicación.";
  }

  return "Puedo ayudarte a redactar títulos atractivos para tus muebles o ropa, explicarte la escala de estado /10 o guiarte en la pantalla actual. ¿Sobre qué artículo tienes dudas?";
}

document.getElementById("ai-chat-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const userText = chatInput.value.trim();
  if (!userText) return;

  appendChatMessage(userText, "user");
  chatInput.value = "";

  setTimeout(() => {
    appendChatMessage(getAIResponse(userText), "bot");
  }, 300);
});

document.querySelectorAll(".quick-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    const q = chip.dataset.q;
    appendChatMessage(q, "user");
    setTimeout(() => {
      appendChatMessage(getAIResponse(q), "bot");
    }, 250);
  });
});

// Inicialización al cargar
renderPopularHome();
renderCatalog();