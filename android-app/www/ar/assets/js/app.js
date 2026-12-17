(function () {
  "use strict";

  const UI = {
    en: {
      copied: "Copied!",
      theme: "Toggle dark mode",
      routed: "Detected file type — opening the matching tool..."
    },
    ar: {
      copied: "تم النسخ!",
      theme: "تبديل الوضع الليلي والنهاري",
      routed: "تم التعرف على نوع الملف — جارٍ فتح الأداة المناسبة..."
    },
    es: {
      copied: "¡Copiado!",
      theme: "Cambiar tema",
      routed: "Archivo detectado — abriendo la herramienta adecuada..."
    }
  };

  const lang = (document.documentElement.lang || "en").toLowerCase().slice(0, 2);
  window.QT_I18N = UI[lang] || UI.en;

  if (window.QT_CONFIG && window.QT_CONFIG.ADS_ENABLED === true) {
    document.body.classList.add("ads-enabled");
  }

  // Light-first theme (just like PDFServices), remembers user toggle
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("qt_theme") || "light";
  root.setAttribute("data-theme", savedTheme);

  const themeBtn = document.getElementById("themeToggle");
  function renderThemeIcon(mode) {
    if (!themeBtn) return;
    themeBtn.innerHTML = mode === "dark"
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    themeBtn.setAttribute("aria-label", window.QT_I18N.theme);
  }
  renderThemeIcon(savedTheme);
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("qt_theme", next);
      renderThemeIcon(next);
    });
  }

  // Mobile Menu
  const menuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // The unified homepage directory contains 83 core tools plus 52 real estate calculators (135 total).
  const searchInput = document.getElementById("toolSearch");
  const catTabs = document.querySelectorAll("[data-filter]");
  const toolsGrid = document.querySelector(".tools-grid");
  const emptyState = document.getElementById("emptyState");
  let activeCat = "all";
  const realEstateTools = [["homeowners-insurance-calculator","Homeowners Insurance Calculator","homeowners insurance, property insurance, insurance premium"],["mortgage-calculator","Mortgage Calculator","mortgage, monthly payment, home loan, principal and interest"],["rent-vs-buy-calculator","Rent vs. Buy Calculator","rent vs buy, renting, buying a home"],["cap-rate-calculator","Cap Rate Calculator","cap rate, capitalization rate, investment property"],["cash-on-cash-return-calculator","Cash-on-Cash Return Calculator","cash on cash, cash-on-cash, investment return"],["closing-costs-calculator","Closing Costs Calculator","closing costs, home purchase fees"],["down-payment-calculator","Down Payment Calculator","down payment, mortgage deposit"],["dscr-calculator","DSCR Calculator","dscr, debt service coverage ratio"],["rental-property-roi-calculator","Rental Property ROI Calculator","roi, rental property roi, return on investment"],["mortgage-refinance-calculator","Mortgage Refinance Calculator","mortgage refinance, refinance savings"],["house-flipping-profit-calculator","House Flipping Profit Calculator","house flipping, flip profit"],["property-tax-calculator","Property Tax Calculator","property tax, real estate tax"],["acres-to-square-feet-converter","Acres to Square Feet Converter","acres, square feet, land area conversion"],["square-feet-to-square-meters-converter","Square Feet to Square Meters Converter","square feet, square meters, area conversion"],["fha-loan-calculator","FHA Loan Calculator","fha mortgage, fha loan"],["va-loan-calculator","VA Loan Calculator","va loan, veterans mortgage"],["va-loan-closing-costs-calculator","VA Loan Closing Costs Calculator","va loan closing costs, va funding fee, va buyer closing costs, 4 percent seller concessions"],["usda-loan-calculator","USDA Loan Calculator","usda mortgage, rural development loan"],["pmi-calculator","PMI Calculator","pmi, private mortgage insurance"],["hoa-fees-calculator","HOA Fees Calculator","hoa, homeowners association fees"],["home-equity-calculator","Home Equity Calculator","home equity, equity loan"],["rental-cash-flow-calculator","Rental Cash Flow Calculator","rental cash flow, monthly rental income"],["gross-rental-yield-calculator","Gross Rental Yield Calculator","gross rental yield, rental yield"],["net-operating-income-calculator","Net Operating Income (NOI) Calculator","noi, net operating income, property income"],["real-estate-commission-calculator","Real Estate Commission Calculator","real estate commission, realtor fee"],["capital-gains-tax-estimator","Capital Gains Tax Estimator","capital gains, property sale tax"],["home-sale-net-proceeds-calculator","Home Sale Net Proceeds Calculator","home sale proceeds, net proceeds"],["mortgage-amortization-calculator","Mortgage Amortization Schedule","mortgage amortization, payment schedule"],["extra-mortgage-payment-calculator","Extra Mortgage Payment Calculator","extra mortgage payment, early payoff"],["mortgage-points-calculator","Mortgage Points Calculator","mortgage points, discount points"],["fixed-vs-adjustable-mortgage-calculator","Fixed vs. ARM Calculator","fixed rate, adjustable rate, arm mortgage"],["escrow-calculator","Escrow Payment Calculator","escrow, property tax and insurance"],["home-appreciation-calculator","Home Appreciation Calculator","home appreciation, property value growth"],["home-maintenance-cost-calculator","Home Maintenance Cost Calculator","home maintenance budget, upkeep cost"],["total-cost-of-homeownership-calculator","Total Cost of Homeownership Calculator","total homeownership cost, owning a home"],["rent-affordability-calculator","Rent Affordability Calculator","rent affordability, how much rent can i afford"],["rent-increase-calculator","Rent Increase Calculator","rent increase, rent hike"],["security-deposit-calculator","Security Deposit Calculator","security deposit, rental deposit"],["rental-yield-calculator","Rental Yield Calculator","rental yield, investment yield"],["real-estate-investment-analyzer","Real Estate Deal Analyzer","real estate roi, investment analysis, property deal"],["price-per-square-foot-calculator","Price Per Square Foot Calculator","price per square foot, property price"],["property-area-calculator","Property Area Calculator","property area, area calculation"],["lot-size-calculator","Lot Size Calculator","lot size, land dimensions"],["property-value-growth-calculator","Property Value Growth Calculator","property value growth, appreciation forecast"],["annual-property-tax-to-monthly-cost-calculator","Annual to Monthly Property Tax Calculator","annual property tax, monthly tax cost"],["square-feet-to-acres-converter","Square Feet to Acres Converter","square feet to acres, land conversion"],["brrrr-calculator","BRRRR Calculator","brrrr, buy rehab rent refinance repeat, rental property refinance"],["home-affordability-calculator","Home Affordability Calculator","home affordability, how much house can i afford, debt to income"],["monthly-mortgage-payment-calculator","Monthly Mortgage Payment Calculator","monthly mortgage payment, principal and interest, home loan payment"],["monthly-rent-calculator","Monthly Rent Calculator","monthly rent, annual rent, prorated rent calculation"],["rental-property-expense-calculator","Rental Property Expense Calculator","rental property expenses, landlord operating costs, 50 percent rule"],["vacancy-rate-calculator","Vacancy Rate Calculator","vacancy rate, rental occupancy, lost rent, vacancy reserve"]];
  const realEstateNames = {
    ar: {
      "homeowners-insurance-calculator":"حاسبة تأمين المنزل",
      "mortgage-calculator":"حاسبة الرهن العقاري",
      "rent-vs-buy-calculator":"الاستئجار أم شراء المنزل؟",
      "cap-rate-calculator":"حاسبة معدل الرسملة",
      "cash-on-cash-return-calculator":"حاسبة العائد النقدي على الاستثمار",
      "closing-costs-calculator":"حاسبة تكاليف إتمام شراء المنزل",
      "down-payment-calculator":"حاسبة الدفعة المقدمة",
      "dscr-calculator":"حاسبة نسبة تغطية خدمة الدين",
      "rental-property-roi-calculator":"حاسبة عائد الاستثمار العقاري",
      "mortgage-refinance-calculator":"حاسبة إعادة تمويل الرهن العقاري",
      "house-flipping-profit-calculator":"حاسبة أرباح تجديد وبيع المنازل",
      "property-tax-calculator":"حاسبة ضريبة العقار",
      "acres-to-square-feet-converter":"تحويل الأفدنة إلى قدم مربع",
      "square-feet-to-square-meters-converter":"تحويل القدم المربع إلى متر مربع",
      "fha-loan-calculator":"حاسبة قرض FHA",
      "va-loan-calculator":"حاسبة قرض VA",
      "va-loan-closing-costs-calculator":"حاسبة تكاليف إغلاق قرض VA",
      "usda-loan-calculator":"حاسبة قرض USDA",
      "pmi-calculator":"حاسبة تأمين الرهن العقاري PMI",
      "hoa-fees-calculator":"حاسبة رسوم اتحاد ملاك المنازل",
      "home-equity-calculator":"حاسبة حقوق الملكية في المنزل",
      "rental-cash-flow-calculator":"حاسبة التدفق النقدي للعقار المؤجر",
      "gross-rental-yield-calculator":"حاسبة العائد الإيجاري الإجمالي",
      "net-operating-income-calculator":"حاسبة صافي الدخل التشغيلي",
      "real-estate-commission-calculator":"حاسبة عمولة الوساطة العقارية",
      "capital-gains-tax-estimator":"تقدير ضريبة الأرباح الرأسمالية",
      "home-sale-net-proceeds-calculator":"حاسبة صافي حصيلة بيع المنزل",
      "mortgage-amortization-calculator":"جدول سداد الرهن العقاري",
      "extra-mortgage-payment-calculator":"حاسبة الدفعات الإضافية للرهن",
      "mortgage-points-calculator":"حاسبة نقاط الرهن العقاري",
      "fixed-vs-adjustable-mortgage-calculator":"مقارنة الرهن ثابت ومتغير الفائدة",
      "escrow-calculator":"حاسبة حساب الضمان العقاري",
      "home-appreciation-calculator":"حاسبة ارتفاع قيمة المنزل",
      "home-maintenance-cost-calculator":"حاسبة تكاليف صيانة المنزل",
      "total-cost-of-homeownership-calculator":"حاسبة التكلفة الإجمالية لامتلاك المنزل",
      "rent-affordability-calculator":"حاسبة القدرة على تحمّل الإيجار",
      "rent-increase-calculator":"حاسبة زيادة الإيجار",
      "security-deposit-calculator":"حاسبة مبلغ التأمين الإيجاري",
      "rental-yield-calculator":"حاسبة العائد من الإيجار",
      "real-estate-investment-analyzer":"محلل الاستثمار العقاري",
      "price-per-square-foot-calculator":"حاسبة سعر القدم المربع",
      "property-area-calculator":"حاسبة مساحة العقار",
      "lot-size-calculator":"حاسبة مساحة قطعة الأرض",
      "property-value-growth-calculator":"حاسبة نمو قيمة العقار",
      "annual-property-tax-to-monthly-cost-calculator":"تحويل ضريبة العقار السنوية إلى تكلفة شهرية",
      "square-feet-to-acres-converter":"تحويل القدم المربع إلى أفدنة",
      "brrrr-calculator":"حاسبة استراتيجية BRRRR العقارية",
      "home-affordability-calculator":"حاسبة القدرة على شراء منزل",
      "monthly-mortgage-payment-calculator":"حاسبة قسط الرهن العقاري الشهري",
      "monthly-rent-calculator":"حاسبة الإيجار الشهري",
      "rental-property-expense-calculator":"حاسبة مصروفات العقار المؤجر",
      "vacancy-rate-calculator":"حاسبة معدل شغور العقار"
    },
    es: {
      "homeowners-insurance-calculator":"Calculadora de seguro de vivienda",
      "mortgage-calculator":"Calculadora de hipoteca",
      "rent-vs-buy-calculator":"¿Alquilar o comprar vivienda?",
      "cap-rate-calculator":"Calculadora de tasa de capitalización",
      "cash-on-cash-return-calculator":"Calculadora de retorno sobre efectivo invertido",
      "closing-costs-calculator":"Calculadora de gastos de cierre",
      "down-payment-calculator":"Calculadora de pago inicial",
      "dscr-calculator":"Calculadora de cobertura del servicio de deuda",
      "rental-property-roi-calculator":"Calculadora de ROI de propiedad en alquiler",
      "mortgage-refinance-calculator":"Calculadora de refinanciación hipotecaria",
      "house-flipping-profit-calculator":"Calculadora de ganancias por reforma y reventa",
      "property-tax-calculator":"Calculadora de impuesto sobre la propiedad",
      "acres-to-square-feet-converter":"Convertir acres a pies cuadrados",
      "square-feet-to-square-meters-converter":"Convertir pies cuadrados a metros cuadrados",
      "fha-loan-calculator":"Calculadora de préstamo FHA",
      "va-loan-calculator":"Calculadora de préstamo VA",
      "va-loan-closing-costs-calculator":"Calculadora de gastos de cierre de préstamo VA",
      "usda-loan-calculator":"Calculadora de préstamo USDA",
      "pmi-calculator":"Calculadora de seguro hipotecario PMI",
      "hoa-fees-calculator":"Calculadora de cuotas de comunidad de propietarios",
      "home-equity-calculator":"Calculadora del capital acumulado de la vivienda",
      "rental-cash-flow-calculator":"Calculadora de flujo de caja del alquiler",
      "gross-rental-yield-calculator":"Calculadora de rentabilidad bruta del alquiler",
      "net-operating-income-calculator":"Calculadora de ingreso operativo neto",
      "real-estate-commission-calculator":"Calculadora de comisión inmobiliaria",
      "capital-gains-tax-estimator":"Estimador del impuesto sobre ganancias de capital",
      "home-sale-net-proceeds-calculator":"Calculadora del beneficio neto por venta de vivienda",
      "mortgage-amortization-calculator":"Tabla de amortización hipotecaria",
      "extra-mortgage-payment-calculator":"Calculadora de pagos hipotecarios adicionales",
      "mortgage-points-calculator":"Calculadora de puntos hipotecarios",
      "fixed-vs-adjustable-mortgage-calculator":"Comparador de hipoteca fija y variable",
      "escrow-calculator":"Calculadora de cuenta de depósito en garantía",
      "home-appreciation-calculator":"Calculadora de revalorización de vivienda",
      "home-maintenance-cost-calculator":"Calculadora de mantenimiento del hogar",
      "total-cost-of-homeownership-calculator":"Calculadora del coste total de ser propietario",
      "rent-affordability-calculator":"Calculadora de capacidad de pago del alquiler",
      "rent-increase-calculator":"Calculadora de aumento del alquiler",
      "security-deposit-calculator":"Calculadora de depósito de garantía",
      "rental-yield-calculator":"Calculadora de rentabilidad del alquiler",
      "real-estate-investment-analyzer":"Analizador de inversión inmobiliaria",
      "price-per-square-foot-calculator":"Calculadora de precio por pie cuadrado",
      "property-area-calculator":"Calculadora de superficie de propiedad",
      "lot-size-calculator":"Calculadora del tamaño del terreno",
      "property-value-growth-calculator":"Calculadora del crecimiento del valor inmobiliario",
      "annual-property-tax-to-monthly-cost-calculator":"Convertir impuesto anual en coste mensual",
      "square-feet-to-acres-converter":"Convertir pies cuadrados a acres",
      "brrrr-calculator":"Calculadora de estrategia inmobiliaria BRRRR",
      "home-affordability-calculator":"Calculadora de cuánto puedes pagar por una vivienda",
      "monthly-mortgage-payment-calculator":"Calculadora de cuota hipotecaria mensual",
      "monthly-rent-calculator":"Calculadora de alquiler mensual",
      "rental-property-expense-calculator":"Calculadora de gastos de propiedad en alquiler",
      "vacancy-rate-calculator":"Calculadora de tasa de desocupación"
    }
  };
  if (toolsGrid) {
    realEstateTools.forEach(function (item) {
      const tile = document.createElement("a");
      const rootPath = document.body.getAttribute("data-root") || "./";
      tile.href = rootPath + "real-estate-tools/" + item[0] + "/";
      tile.className = "tool-tile real-estate-search-tile";
      tile.setAttribute("data-category", "realestate");
      tile.setAttribute("data-slug", item[0]);
      tile.innerHTML = '<div class="tile-badge"><img class="tool-3d-icon" src="' + rootPath + 'assets/img/tools-3d/' + item[0] + '.png" alt="" width="48" height="48" loading="lazy" decoding="async"></div><div class="tile-body"><h3></h3><p></p></div>';
      tile.querySelector("h3").textContent = (realEstateNames[lang] && realEstateNames[lang][item[0]]) || item[1];
      tile.querySelector("p").textContent = lang === "ar"
        ? "حاسبة للسوق العقاري الأمريكي · تفتح الأداة باللغة الإنجليزية"
        : lang === "es"
          ? "Calculadora para el mercado inmobiliario de EE. UU. · Se abre en inglés"
          : "US real estate calculator · Opens in English";
      toolsGrid.appendChild(tile);
    });
  }
  const tiles = Array.from(document.querySelectorAll(".tool-tile"));
  function filterTools() {
    if (!tiles.length) return;
    const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
    let shown = 0;
    tiles.forEach(function (tile) {
      const c = (tile.getAttribute("data-category") || "").toLowerCase();
      const hay = (tile.textContent + " " + (tile.getAttribute("data-slug") || "")).toLowerCase();
      const isRealEstate = c === "realestate";
      const okCat = activeCat === "all" || c === activeCat;
      const okQ = !q || hay.includes(q);
      const show = okCat && okQ;
      tile.style.display = show ? "flex" : "none";
      if (show) shown++;
    });
    if (emptyState) emptyState.style.display = shown === 0 ? "block" : "none";
  }
  if (searchInput) searchInput.addEventListener("input", filterTools);
  catTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      catTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activeCat = tab.getAttribute("data-filter") || "all";
      filterTools();
    });
  });
  // Show all 134 tools on first load, including the 51 real estate calculators.
  filterTools();

  // Hero Smart File Dropzone Auto-Router
  const heroDrop = document.getElementById("heroDropzone");
  const heroFileBtn = document.getElementById("heroFileBtn");
  const heroFileInput = document.getElementById("heroFileInput");
  const rootPrefix = document.body.getAttribute("data-root") || "./";
  const langPrefix = lang === "ar" ? "ar/" : "";

  function routeDroppedFile(file) {
    if (!file) return;
    const name = file.name.toLowerCase();
    let target = rootPrefix + langPrefix + "tools/image-tool/index.html";
    if (name.endsWith(".json")) {
      target = rootPrefix + langPrefix + "tools/json-formatter/index.html";
    } else if (name.endsWith(".txt") || name.endsWith(".md")) {
      target = rootPrefix + langPrefix + "tools/word-counter/index.html";
    } else if (name.endsWith(".pdf")) {
      target = rootPrefix + "tools/pdf-merge/index.html";
      // Fallback to image-tool or all-tools if pdf-merge isn't built yet
      const pdfSection = document.querySelector('[data-filter="pdf"]');
      if (pdfSection) {
        pdfSection.click();
        document.getElementById("all-tools").scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.location.href = target;
  }

  if (heroFileBtn && heroFileInput) {
    heroFileBtn.addEventListener("click", () => heroFileInput.click());
    heroFileInput.addEventListener("change", () => routeDroppedFile(heroFileInput.files[0]));
  }
  if (heroDrop) {
    heroDrop.addEventListener("dragover", function (e) { e.preventDefault(); heroDrop.classList.add("dragover"); });
    heroDrop.addEventListener("dragleave", () => heroDrop.classList.remove("dragover"));
    heroDrop.addEventListener("drop", function (e) {
      e.preventDefault();
      heroDrop.classList.remove("dragover");
      if (e.dataTransfer.files && e.dataTransfer.files[0]) routeDroppedFile(e.dataTransfer.files[0]);
    });
  }

  // Strictly Localized Copy Helper (Zero hardcoded Arabic on English pages)
  window.qtCopyText = async function (text, btn) {
    if (!text || !text.trim()) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    if (btn) {
      const orig = btn.getAttribute("data-orig") || btn.textContent;
      btn.setAttribute("data-orig", orig);
      btn.textContent = window.QT_I18N.copied;
      setTimeout(() => { btn.textContent = orig; }, 1500);
    }
  };
})();
