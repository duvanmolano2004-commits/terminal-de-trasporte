/* ============================================================
   TERMINAL DE TRANSPORTE — app.js
   Archivo: js/app.js
   ============================================================ */

"use strict";

/* ===========================
   1. BASE DE DATOS LOCAL
=========================== */
const DB = {

  empresas: [
    { id:1, nombre:"Transportes del Norte S.A.", tipo:"intermunicipal", rutas:["Bogotá","Medellín","Bucaramanga"], vehiculos:"Buses, Busetas", fundacion:"1985", emoji:"🏢", color:"#1a4fc4" },
    { id:2, nombre:"Expreso Rápido Ltda.",         tipo:"intermunicipal", rutas:["Cali","Pereira","Armenia"],       vehiculos:"Aerovan, Busetas",  fundacion:"1992", emoji:"🚀", color:"#c41a4f" },
    { id:3, nombre:"Coopetrans Regional",           tipo:"urbano",         rutas:["Zona Norte","Zona Sur"],          vehiculos:"Buses urbanos",     fundacion:"2001", emoji:"🌐", color:"#1ac44f" },
    { id:4, nombre:"Taxiflota Premium",             tipo:"especial",       rutas:["Aeropuerto","Hotel","Terminal"],  vehiculos:"Taxis",             fundacion:"2010", emoji:"🚕", color:"#c4a41a" },
    { id:5, nombre:"Carga Pesada del Llano",        tipo:"especial",       rutas:["Villavicencio","Yopal","Arauca"], vehiculos:"Camiones",          fundacion:"1998", emoji:"🚛", color:"#8b1ac4" },
    { id:6, nombre:"Interbus Expreso",              tipo:"intermunicipal", rutas:["Santa Marta","Barranquilla"],     vehiculos:"Buses, Aerovan",    fundacion:"2005", emoji:"🚌", color:"#1ac4c4" },
    { id:7, nombre:"VanGo Servicios Especiales",    tipo:"especial",       rutas:["Empresas","Colegios","Eventos"],  vehiculos:"Aerovan, Gazelas",  fundacion:"2015", emoji:"🚐", color:"#c47a1a" },
    { id:8, nombre:"Buses del Sur S.A.S.",          tipo:"urbano",         rutas:["Zona Centro","Zona Occidente"],   vehiculos:"Buses, Busetas",    fundacion:"2008", emoji:"🏙️", color:"#4f1ac4" },
  ],

  vehiculos: [
    { tipo:"Camión",    emoji:"🚛", capacidadCarga:"10-30 ton", pasajeros:0,    disponibles:8,  total:12, descripcion:"Transporte de carga pesada" },
    { tipo:"Gazela",    emoji:"🚐", capacidadCarga:"500 kg",    pasajeros:15,   disponibles:6,  total:10, descripcion:"Minibus para rutas cortas" },
    { tipo:"Bus",       emoji:"🚌", capacidadCarga:"200 kg",    pasajeros:45,   disponibles:14, total:20, descripcion:"Bus intermunicipal estándar" },
    { tipo:"Buseta",    emoji:"🚍", capacidadCarga:"100 kg",    pasajeros:25,   disponibles:9,  total:15, descripcion:"Servicio rápido urbano" },
    { tipo:"Aerovan",   emoji:"🚑", capacidadCarga:"150 kg",    pasajeros:10,   disponibles:7,  total:10, descripcion:"Servicio ejecutivo directo" },
    { tipo:"Taxi",      emoji:"🚕", capacidadCarga:"50 kg",     pasajeros:4,    disponibles:22, total:30, descripcion:"Servicio puerta a puerta" },
  ],

  rutas: [
    { destino:"Bogotá D.C.",     distancia:"290 km", duracion:"5h 30min", empresa:"Transportes del Norte", tipo:"Intermunicipal", precio:45000 },
    { destino:"Medellín",        distancia:"420 km", duracion:"8h 00min", empresa:"Transportes del Norte", tipo:"Intermunicipal", precio:65000 },
    { destino:"Cali",            distancia:"380 km", duracion:"7h 00min", empresa:"Expreso Rápido",        tipo:"Intermunicipal", precio:58000 },
    { destino:"Bucaramanga",     distancia:"120 km", duracion:"2h 30min", empresa:"Transportes del Norte", tipo:"Intermunicipal", precio:22000 },
    { destino:"Pereira",         distancia:"340 km", duracion:"6h 30min", empresa:"Expreso Rápido",        tipo:"Intermunicipal", precio:52000 },
    { destino:"Armenia",         distancia:"360 km", duracion:"7h 00min", empresa:"Expreso Rápido",        tipo:"Intermunicipal", precio:55000 },
    { destino:"Santa Marta",     distancia:"210 km", duracion:"4h 00min", empresa:"Interbus Expreso",      tipo:"Intermunicipal", precio:38000 },
    { destino:"Barranquilla",    distancia:"280 km", duracion:"5h 00min", empresa:"Interbus Expreso",      tipo:"Intermunicipal", precio:44000 },
    { destino:"Villavicencio",   distancia:"90 km",  duracion:"2h 00min", empresa:"Carga Pesada del Llano",tipo:"Especial",       precio:18000 },
    { destino:"Yopal",           distancia:"220 km", duracion:"4h 30min", empresa:"Carga Pesada del Llano",tipo:"Especial",       precio:40000 },
    { destino:"Zona Norte",      distancia:"15 km",  duracion:"45min",    empresa:"Coopetrans Regional",   tipo:"Urbano",         precio:3500  },
    { destino:"Zona Sur",        distancia:"12 km",  duracion:"35min",    empresa:"Coopetrans Regional",   tipo:"Urbano",         precio:3500  },
    { destino:"Aeropuerto",      distancia:"8 km",   duracion:"20min",    empresa:"Taxiflota Premium",     tipo:"Especial",       precio:25000 },
  ],

  horarios: [
    { destino:"Bogotá D.C.",   slots:["05:00","06:30","08:00","10:00","12:00","14:00","16:00","18:00","20:00","22:00"], dias:"L-V",  ocupados:["10:00","18:00"] },
    { destino:"Medellín",      slots:["06:00","09:00","12:00","15:00","18:00","21:00"],                                  dias:"L-V",  ocupados:["09:00"] },
    { destino:"Cali",          slots:["07:00","10:30","14:00","17:30","21:00"],                                           dias:"L-V",  ocupados:[] },
    { destino:"Bucaramanga",   slots:["05:30","07:00","09:00","11:00","13:00","15:00","17:00","19:00","21:00"],           dias:"S",    ocupados:["07:00","13:00"] },
    { destino:"Santa Marta",   slots:["06:00","10:00","14:00","18:00","22:00"],                                           dias:"D",    ocupados:["10:00"] },
    { destino:"Barranquilla",  slots:["07:00","11:00","15:00","19:00"],                                                   dias:"L-V",  ocupados:[] },
    { destino:"Aeropuerto",    slots:["04:00","05:00","06:00","07:00","08:00","09:00","10:00","11:00","12:00","14:00","16:00","18:00","20:00","22:00"], dias:"D", ocupados:[] },
    { destino:"Zona Norte",    slots:["05:00","06:00","07:00","08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00"], dias:"L-V", ocupados:["08:00","17:00"] },
    { destino:"Pereira",       slots:["06:00","09:30","13:00","16:30","20:00"],                                           dias:"S",    ocupados:[] },
    { destino:"Villavicencio", slots:["05:00","07:30","10:00","12:30","15:00","17:30","20:00"],                           dias:"L-V",  ocupados:["07:30"] },
  ],

  precios: {
    bus:     1.0,
    buseta:  0.85,
    aerovan: 1.4,
    taxi:    2.2,
    camion:  3.0,
  },
};

/* ===========================
   2. ESTADO DE LA APP
=========================== */
const State = {
  currentStep: 1,
  selectedViaje: null,
  pasajerosData: [],
  metodoPago: "tarjeta",
  cotizacion: null,
};

/* ===========================
   3. INICIALIZACIÓN
=========================== */
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  renderDepartureLive();
  renderEmpresas();
  renderVehiculos();
  renderRutas();
  renderHorarios();
  populateSelects();
  setMinDate();
  setInterval(renderDepartureLive, 30000);
});

/* ===========================
   4. NAVBAR
=========================== */
function initNavbar() {
  const navbar    = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const menu      = document.getElementById("mobileMenu");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
    updateActiveNav();
  });

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    menu.classList.toggle("open");
  });
}

function updateActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const links    = document.querySelectorAll(".nav-links a");
  let current = "";

  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });

  links.forEach(l => {
    l.classList.toggle("active", l.getAttribute("href") === "#" + current);
  });
}

function closeMobile() {
  document.getElementById("hamburger").classList.remove("open");
  document.getElementById("mobileMenu").classList.remove("open");
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

/* ===========================
   5. TARJETA EN VIVO (HERO)
=========================== */
function renderDepartureLive() {
  const container = document.getElementById("departureLive");
  if (!container) return;

  const sample = DB.rutas.slice(0, 4).map((r, i) => {
    const now   = new Date();
    const mins  = [10, 25, 45, 80][i];
    now.setMinutes(now.getMinutes() + mins);
    const hh    = String(now.getHours()).padStart(2, "0");
    const mm    = String(now.getMinutes()).padStart(2, "0");
    const seats = Math.floor(Math.random() * 30) + 5;
    const color = seats < 10 ? "#ff4c6a" : seats < 20 ? "#f5a623" : "#00d68f";

    return `
      <div class="dep-item">
        <div>
          <div class="dep-route">${r.destino}</div>
          <div class="dep-time">Sale: ${hh}:${mm} · ${r.empresa.split(" ")[0]}</div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px">
          <span class="dep-price">${formatPrice(r.precio)}</span>
          <span class="dep-seats">
            <span class="seats-dot" style="background:${color}"></span>
            ${seats} lugares
          </span>
        </div>
      </div>`;
  }).join("");

  container.innerHTML = sample;
}

/* ===========================
   6. EMPRESAS
=========================== */
function renderEmpresas(filtro = "todas") {
  const grid = document.getElementById("empresasGrid");
  if (!grid) return;

  const lista = filtro === "todas"
    ? DB.empresas
    : DB.empresas.filter(e => e.tipo === filtro);

  grid.innerHTML = lista.map(e => `
    <div class="empresa-card fade-in">
      <div class="empresa-logo" style="background:${e.color}22;border:1px solid ${e.color}44">
        ${e.emoji}
      </div>
      <h3>${e.nombre}</h3>
      <span class="empresa-tipo tipo-${e.tipo}">${capitalize(e.tipo)}</span>
      <div class="empresa-info">
        <strong>Rutas:</strong> ${e.rutas.join(", ")}<br/>
        <strong>Vehículos:</strong> ${e.vehiculos}<br/>
        <strong>Fundada:</strong> ${e.fundacion}
      </div>
    </div>
  `).join("");
}

function filterEmpresas(tipo) {
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  event.target.classList.add("active");
  renderEmpresas(tipo);
}

/* ===========================
   7. VEHÍCULOS
=========================== */
function renderVehiculos() {
  const grid = document.getElementById("vehiculosGrid");
  if (!grid) return;

  grid.innerHTML = DB.vehiculos.map(v => {
    const pct   = Math.round((v.disponibles / v.total) * 100);
    const color = pct >= 60 ? "verde" : pct >= 30 ? "amarillo" : "rojo";

    return `
      <div class="vehiculo-card fade-in">
        <span class="vehiculo-emoji">${v.emoji}</span>
        <h3>${v.tipo}</h3>
        <p style="font-size:0.8rem;color:var(--gray);margin-bottom:8px">${v.descripcion}</p>
        <div class="vehiculo-caps">
          ${v.pasajeros ? `<span class="cap-badge">👥 ${v.pasajeros} pasaj.</span>` : ""}
          <span class="cap-badge">📦 ${v.capacidadCarga}</span>
        </div>
        <div class="disponibilidad-bar">
          <div class="bar-fill bar-${color}" style="width:${pct}%"></div>
        </div>
        <div class="disp-text">${v.disponibles}/${v.total} disponibles (${pct}%)</div>
      </div>
    `;
  }).join("");
}

/* ===========================
   8. RUTAS
=========================== */
function renderRutas(filtro = "") {
  const tbody = document.getElementById("rutasTableBody");
  if (!tbody) return;

  const lista = filtro
    ? DB.rutas.filter(r => r.destino.toLowerCase().includes(filtro.toLowerCase()))
    : DB.rutas;

  if (!lista.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--gray);padding:30px">No se encontraron destinos</td></tr>`;
    return;
  }

  tbody.innerHTML = lista.map(r => `
    <tr>
      <td><span class="ruta-dest">${r.destino}</span></td>
      <td><span class="ruta-dist">${r.distancia}</span></td>
      <td>${r.duracion}</td>
      <td>${r.empresa}</td>
      <td>
        <span class="empresa-tipo tipo-${r.tipo.toLowerCase()}">${r.tipo}</span>
      </td>
      <td>
        <button class="btn-ruta" onclick="irATiquete('${r.destino}')">
          Comprar ${formatPrice(r.precio)}
        </button>
      </td>
    </tr>
  `).join("");
}

function filtrarRutas() {
  renderRutas(document.getElementById("rutaSearch").value);
}

/* ===========================
   9. HORARIOS
=========================== */
function renderHorarios() {
  const grid = document.getElementById("horariosGrid");
  if (!grid) return;

  const destFiltro = document.getElementById("horarioDestino")?.value || "";
  const diaFiltro  = document.getElementById("horarioDia")?.value  || "";

  const lista = DB.horarios.filter(h => {
    const matchDest = !destFiltro || h.destino === destFiltro;
    const matchDia  = !diaFiltro  || h.dias    === diaFiltro;
    return matchDest && matchDia;
  });

  if (!lista.length) {
    grid.innerHTML = `<div style="color:var(--gray);padding:20px">No hay horarios para el filtro seleccionado.</div>`;
    return;
  }

  grid.innerHTML = lista.map(h => `
    <div class="horario-card fade-in">
      <div class="horario-dest">📍 ${h.destino}</div>
      <div class="horario-slots">
        ${h.slots.map(s => `
          <span class="slot ${h.ocupados.includes(s) ? "ocupado" : ""}"
                title="${h.ocupados.includes(s) ? "Agotado" : "Disponible"}"
                onclick="${h.ocupados.includes(s) ? "" : `seleccionarSlot('${h.destino}','${s}')`}">
            ${s}
          </span>
        `).join("")}
      </div>
      <div class="horario-dias">📅 ${formatDias(h.dias)}</div>
    </div>
  `).join("");
}

function filtrarHorarios() { renderHorarios(); }

function seleccionarSlot(destino, hora) {
  irATiquete(destino);
  document.getElementById("tiqFecha").value = getTodayStr();
  showToast(`✅ Horario ${hora} seleccionado para ${destino}`, "success");
}

/* ===========================
   10. SELECTS GLOBALES
=========================== */
function populateSelects() {
  const destinos    = DB.rutas.map(r => r.destino);
  const selectIds   = ["horarioDestino","dispDestino","cotDestino","tiqDestino"];

  selectIds.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    destinos.forEach(d => {
      const opt = document.createElement("option");
      opt.value = d;
      opt.textContent = d;
      el.appendChild(opt);
    });
  });
}

/* ===========================
   11. DISPONIBILIDAD
=========================== */
function consultarDisponibilidad() {
  const destino  = document.getElementById("dispDestino").value;
  const fecha    = document.getElementById("dispFecha").value;
  const personas = parseInt(document.getElementById("dispPersonas").value) || 1;
  const results  = document.getElementById("dispResults");

  if (!destino || !fecha) {
    showToast("⚠️ Por favor selecciona destino y fecha", "error");
    return;
  }

  results.innerHTML = `<div class="skeleton" style="height:120px;border-radius:14px"></div>`.repeat(3);

  setTimeout(() => {
    const ruta      = DB.rutas.find(r => r.destino === destino);
    const horario   = DB.horarios.find(h => h.destino === destino);
    if (!ruta || !horario) {
      results.innerHTML = `<div style="color:var(--gray)">No se encontró información para este destino.</div>`;
      return;
    }

    const disponibles = horario.slots
      .filter(s => !horario.ocupados.includes(s))
      .slice(0, 6);

    results.innerHTML = disponibles.map((slot, i) => {
      const seats = Math.floor(Math.random() * 30) + personas + 2;
      const hayLugar = seats >= personas;
      const borderColor = hayLugar ? "var(--green)" : "var(--accent2)";

      return `
        <div class="disp-card fade-in" style="border-left-color:${borderColor}">
          <h4>🕐 Salida: ${slot}</h4>
          <div class="disp-detail">🎯 <strong>${destino}</strong></div>
          <div class="disp-detail">🚌 ${ruta.empresa}</div>
          <div class="disp-detail">💺 Asientos disponibles: <strong>${seats}</strong></div>
          <div class="disp-detail">👥 Solicitados: <strong>${personas}</strong> ${hayLugar ? "✅" : "❌"}</div>
          <div class="disp-detail">💰 Precio por persona: <strong>${formatPrice(ruta.precio)}</strong></div>
          ${hayLugar
            ? `<button class="btn-primary" style="margin-top:12px;padding:8px 16px;font-size:0.82rem"
                       onclick="irATiquete('${destino}')">Reservar este horario</button>`
            : `<span style="color:var(--accent2);font-size:0.82rem;margin-top:10px;display:block">Sin cupo suficiente</span>`
          }
        </div>
      `;
    }).join("");

    showToast(`✅ Se encontraron ${disponibles.length} horarios disponibles`, "success");
  }, 1000);
}

/* ===========================
   12. COTIZACIÓN
=========================== */
function calcularCotizacion() {
  const destino   = document.getElementById("cotDestino").value;
  const vehiculo  = document.getElementById("cotVehiculo").value;
  const pasajeros = parseInt(document.getElementById("cotPasajeros").value) || 1;
  const fecha     = document.getElementById("cotFecha").value;
  const equipaje  = parseInt(document.getElementById("cotEquipaje").value) || 0;
  const resultado = document.getElementById("cotizacionResultado");

  if (!destino || !vehiculo || !fecha) {
    resultado.innerHTML = `
      <div class="cot-placeholder">
        <span>🧮</span>
        <p>Completa todos los campos para ver la cotización</p>
      </div>`;
    return;
  }

  const ruta       = DB.rutas.find(r => r.destino === destino);
  if (!ruta) return;

  const tarifa     = DB.precios[vehiculo] || 1;
  const precioBase = ruta.precio * tarifa;
  const subtotal   = precioBase * pasajeros;
  const extras     = [0, 5000, 10000, 20000][equipaje] || 0;
  const impuesto   = Math.round(subtotal * 0.04);
  const total      = subtotal + extras + impuesto;

  State.cotizacion = { destino, vehiculo, pasajeros, fecha, subtotal, extras, impuesto, total, ruta };

  resultado.innerHTML = `
    <div class="cot-result-inner fade-in">
      <h3>📋 Cotización</h3>
      <div class="cot-line"><span>Origen</span><span>Terminal Principal</span></div>
      <div class="cot-line"><span>Destino</span><span><strong>${destino}</strong></span></div>
      <div class="cot-line"><span>Vehículo</span><span>${capitalize(vehiculo)}</span></div>
      <div class="cot-line"><span>Distancia</span><span>${ruta.distancia}</span></div>
      <div class="cot-line"><span>Duración estimada</span><span>${ruta.duracion}</span></div>
      <div class="cot-line"><span>Fecha</span><span>${formatFecha(fecha)}</span></div>
      <div class="cot-line"><span>Pasajeros</span><span>${pasajeros}</span></div>
      <div class="cot-line"><span>Subtotal pasajeros</span><span>${formatPrice(subtotal)}</span></div>
      <div class="cot-line"><span>Equipaje extra</span><span>${formatPrice(extras)}</span></div>
      <div class="cot-line"><span>Impuesto (4%)</span><span>${formatPrice(impuesto)}</span></div>
      <div class="cot-line total">
        <span>TOTAL A PAGAR</span>
        <span class="cot-total-price">${formatPrice(total)}</span>
      </div>
      <div class="cot-actions">
        <button class="btn-primary" onclick="irATiquete('${destino}')">Comprar Tiquete</button>
        <button class="btn-outline" onclick="imprimirCotizacion()">🖨️ Imprimir</button>
      </div>
    </div>`;
}

function imprimirCotizacion() {
  if (!State.cotizacion) return;
  const c = State.cotizacion;
  const ventana = window.open("", "_blank", "width=600,height=700");
  ventana.document.write(`
    <html><head><title>Cotización</title>
    <style>
      body{font-family:Arial,sans-serif;padding:30px;color:#111}
      h2{color:#1640c4;margin-bottom:20px}
      table{width:100%;border-collapse:collapse}
      td{padding:10px;border-bottom:1px solid #ddd}
      .total{font-weight:bold;font-size:1.3em;color:#1640c4}
    </style></head><body>
    <h2>🚌 Cotización Terminal de Transporte</h2>
    <p>Fecha de emisión: ${new Date().toLocaleDateString("es-CO")}</p>
    <table>
      <tr><td>Destino</td><td><b>${c.destino}</b></td></tr>
      <tr><td>Vehículo</td><td>${capitalize(c.vehiculo)}</td></tr>
      <tr><td>Pasajeros</td><td>${c.pasajeros}</td></tr>
      <tr><td>Fecha de viaje</td><td>${formatFecha(c.fecha)}</td></tr>
      <tr><td>Subtotal</td><td>${formatPrice(c.subtotal)}</td></tr>
      <tr><td>Extras</td><td>${formatPrice(c.extras)}</td></tr>
      <tr><td>Impuesto (4%)</td><td>${formatPrice(c.impuesto)}</td></tr>
      <tr class="total"><td>TOTAL</td><td>${formatPrice(c.total)}</td></tr>
    </table>
    <br><p><small>Cotización válida por 24 horas. TerminalHub — Sistema de Gestión Online</small></p>
    <script>window.print();</script>
    </body></html>
  `);
  ventana.document.close();
}

/* ===========================
   13. COMPRA DE TIQUETES
=========================== */
function irATiquete(destino) {
  scrollToSection("tiquetes");
  setTimeout(() => {
    const sel = document.getElementById("tiqDestino");
    if (sel) sel.value = destino;
  }, 500);
}

function setMinDate() {
  const today = getTodayStr();
  ["tiqFecha","dispFecha","cotFecha"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.min = today;
  });
}

function buscarViajes() {
  const destino  = document.getElementById("tiqDestino").value;
  const fecha    = document.getElementById("tiqFecha").value;
  const personas = parseInt(document.getElementById("tiqPersonas").value) || 1;
  const container= document.getElementById("viajesDisponibles");

  if (!destino || !fecha) {
    showToast("⚠️ Selecciona destino y fecha", "error");
    return;
  }

  container.innerHTML = `<div class="skeleton" style="height:80px;border-radius:10px;margin-bottom:10px"></div>`.repeat(3);

  setTimeout(() => {
    const ruta    = DB.rutas.find(r => r.destino === destino);
    const horario = DB.horarios.find(h => h.destino === destino);
    if (!ruta || !horario) {
      container.innerHTML = `<div style="color:var(--gray);padding:20px">No hay viajes disponibles para ese destino.</div>`;
      return;
    }

    const slots = horario.slots.filter(s => !horario.ocupados.includes(s)).slice(0, 5);

    container.innerHTML = slots.map((slot, i) => {
      const seats  = Math.floor(Math.random() * 25) + personas + 3;
      const precio = ruta.precio * personas;
      const empresa= ruta.empresa;

      return `
        <div class="viaje-option" onclick="selectViaje(this, '${destino}', '${slot}', '${empresa}', ${ruta.precio}, ${personas})">
          <div>
            <div class="viaje-empresa">🚌 ${empresa}</div>
            <div class="viaje-horario">Salida: ${slot} · ${ruta.duracion} · ${ruta.distancia}</div>
          </div>
          <div style="text-align:right">
            <div class="viaje-precio">${formatPrice(precio)}</div>
            <div class="viaje-seats">💺 ${seats} lugares disponibles</div>
          </div>
        </div>
      `;
    }).join("");
  }, 900);
}

function selectViaje(el, destino, hora, empresa, precio, personas) {
  document.querySelectorAll(".viaje-option").forEach(v => v.classList.remove("selected"));
  el.classList.add("selected");

  State.selectedViaje = { destino, hora, empresa, precio, personas };
  showToast(`✅ Viaje seleccionado: ${destino} a las ${hora}`, "success");

  setTimeout(() => {
    goStep(2);
    buildPasajerosForm(personas);
  }, 600);
}

function buildPasajerosForm(n) {
  const container = document.getElementById("pasajerosForm");
  container.innerHTML = Array.from({ length: n }, (_, i) => `
    <div class="pasajero-block">
      <h4>Pasajero ${i + 1}</h4>
      <div class="form-row">
        <div class="form-group">
          <label>Nombres</label>
          <input type="text" id="pas_nombre_${i}" placeholder="Nombres completos" />
        </div>
        <div class="form-group">
          <label>Apellidos</label>
          <input type="text" id="pas_apellido_${i}" placeholder="Apellidos completos" />
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>Tipo de documento</label>
          <select id="pas_tipodoc_${i}">
            <option value="CC">Cédula de Ciudadanía</option>
            <option value="TI">Tarjeta de Identidad</option>
            <option value="PP">Pasaporte</option>
            <option value="CE">Cédula Extranjería</option>
          </select>
        </div>
        <div class="form-group">
          <label>Número de documento</label>
          <input type="text" id="pas_doc_${i}" placeholder="12345678" />
        </div>
        <div class="form-group">
          <label>Teléfono</label>
          <input type="tel" id="pas_tel_${i}" placeholder="300 000 0000" />
        </div>
      </div>
    </div>
  `).join("");
}

/* ===========================
   14. NAVEGACIÓN PASOS
=========================== */
function goStep(n) {
  const steps = [1,2,3,4];

  steps.forEach(s => {
    document.getElementById(`tStep${s}`)?.classList.add("hidden");
    const ind = document.getElementById(`step${s}Indicator`);
    if (ind) {
      ind.classList.remove("active","done");
      if (s < n) ind.classList.add("done");
    }
  });

  document.getElementById(`tStep${n}`)?.classList.remove("hidden");
  const active = document.getElementById(`step${n}Indicator`);
  if (active) active.classList.add("active");
  State.currentStep = n;

  if (n === 3) buildResumen();
  scrollToSection("tiquetes");
}

function buildResumen() {
  const v = State.selectedViaje;
  if (!v) return;

  const impuesto = Math.round(v.precio * v.personas * 0.04);
  const total    = v.precio * v.personas + impuesto;

  document.getElementById("resumenCompra").innerHTML = `
    <h4>Resumen de compra</h4>
    <div class="res-line"><span>Destino</span><span><b>${v.destino}</b></span></div>
    <div class="res-line"><span>Empresa</span><span>${v.empresa}</span></div>
    <div class="res-line"><span>Salida</span><span>${v.hora}</span></div>
    <div class="res-line"><span>Pasajeros</span><span>${v.personas}</span></div>
    <div class="res-line"><span>Subtotal</span><span>${formatPrice(v.precio * v.personas)}</span></div>
    <div class="res-line"><span>Impuesto (4%)</span><span>${formatPrice(impuesto)}</span></div>
    <div class="res-line res-total"><span><b>TOTAL</b></span><span>${formatPrice(total)}</span></div>
  `;
}

/* ===========================
   15. PAGO
=========================== */
function selectPago(el, metodo) {
  document.querySelectorAll(".pago-card").forEach(c => c.classList.remove("active"));
  el.classList.add("active");
  State.metodoPago = metodo;

  const form = document.getElementById("pagoForm");
  if (metodo === "tarjeta") {
    form.style.display = "block";
  } else {
    form.style.display = "none";
    document.getElementById("pagoForm").insertAdjacentHTML("afterend",
      `<div style="padding:18px;background:rgba(22,64,196,0.1);border-radius:10px;border:1px solid rgba(22,64,196,0.3);font-size:0.88rem;color:var(--gray)">
        Serás redirigido al portal de <strong style="color:var(--white)">${metodo.toUpperCase()}</strong> para completar el pago de forma segura.
      </div>`
    );
  }
}

function formatCard(input) {
  let val = input.value.replace(/\D/g,"").slice(0,16);
  input.value = val.replace(/(\d{4})(?=\d)/g,"$1 ").trim();
}

function procesarPago() {
  const v = State.selectedViaje;
  if (!v) return;

  if (State.metodoPago === "tarjeta") {
    const num  = document.getElementById("cardNum").value.replace(/\s/g,"");
    const name = document.getElementById("cardName").value.trim();
    const exp  = document.getElementById("cardExp").value.trim();
    const cvv  = document.getElementById("cardCvv").value.trim();

    if (num.length < 16 || !name || exp.length < 5 || cvv.length < 3) {
      showToast("⚠️ Por favor completa todos los datos de la tarjeta", "error");
      return;
    }
  }

  showToast("⏳ Procesando pago...", "info");

  setTimeout(() => {
    goStep(4);
    renderConfirmacion();
  }, 2000);
}

/* ===========================
   16. CONFIRMACIÓN
=========================== */
function renderConfirmacion() {
  const v = State.selectedViaje;
  if (!v) return;

  const impuesto = Math.round(v.precio * v.personas * 0.04);
  const total    = v.precio * v.personas + impuesto;
  const codigo   = "TH-" + Math.random().toString(36).substr(2,8).toUpperCase();
  const fecha    = document.getElementById("tiqFecha").value || getTodayStr();

  document.getElementById("confirmacionContent").innerHTML = `
    <span class="confirm-icon">🎉</span>
    <h2>¡Compra exitosa!</h2>
    <p>Tu tiquete ha sido generado. Revisa tu correo electrónico para el envío digital.</p>

    <div class="tiquete-digital">
      <div class="tiq-header">
        <div class="tiq-logo">🚌 TerminalHub</div>
        <div class="tiq-code">${codigo}</div>
      </div>
      <div class="tiq-route">
        <h3>Terminal Principal → ${v.destino}</h3>
        <p>${v.empresa}</p>
      </div>
      <div class="tiq-details">
        <div class="tiq-detail-item">
          <div class="tiq-detail-label">Fecha</div>
          <div class="tiq-detail-val">${formatFecha(fecha)}</div>
        </div>
        <div class="tiq-detail-item">
          <div class="tiq-detail-label">Hora</div>
          <div class="tiq-detail-val">${v.hora}</div>
        </div>
        <div class="tiq-detail-item">
          <div class="tiq-detail-label">Pasajeros</div>
          <div class="tiq-detail-val">${v.personas}</div>
        </div>
        <div class="tiq-detail-item">
          <div class="tiq-detail-label">Método pago</div>
          <div class="tiq-detail-val">${capitalize(State.metodoPago)}</div>
        </div>
      </div>
      <hr class="tiq-divider" />
      <div class="tiq-total">
        <div>
          <div class="tiq-detail-label">Total pagado</div>
          <div class="tiq-total-price">${formatPrice(total)}</div>
        </div>
        <div style="font-size:2.5rem">🎫</div>
      </div>
    </div>

    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:10px">
      <button class="btn-primary" onclick="window.print()">🖨️ Imprimir Tiquete</button>
      <button class="btn-outline" onclick="reiniciarCompra()">Comprar otro tiquete</button>
    </div>
  `;

  showToast("✅ ¡Compra realizada exitosamente!", "success");
}

function reiniciarCompra() {
  State.selectedViaje = null;
  State.currentStep   = 1;
  goStep(1);
  document.getElementById("viajesDisponibles").innerHTML = "";
  document.getElementById("tiqDestino").value = "";
  document.getElementById("tiqFecha").value   = "";
  document.getElementById("tiqPersonas").value= "1";
  [1,2,3,4].forEach(s => {
    const ind = document.getElementById(`step${s}Indicator`);
    if (ind) ind.classList.remove("active","done");
  });
  document.getElementById("step1Indicator")?.classList.add("active");
}

/* ===========================
   17. MODAL
=========================== */
function openModal(html) {
  document.getElementById("modalContent").innerHTML = html;
  document.getElementById("modalOverlay").classList.add("open");
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
}

/* ===========================
   18. TOAST NOTIFICATIONS
=========================== */
function showToast(msg, type = "info", duration = 3500) {
  const prev = document.querySelector(".toast");
  if (prev) prev.remove();

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  document.body.appendChild(toast);

  setTimeout(() => toast.remove(), duration);
}

/* ===========================
   19. UTILIDADES
=========================== */
function formatPrice(n) {
  return "$" + Number(n).toLocaleString("es-CO");
}

function formatFecha(str) {
  if (!str) return "";
  const [y, m, d] = str.split("-");
  const meses = ["","Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"];
  return `${d} ${meses[parseInt(m)]} ${y}`;
}

function formatDias(d) {
  if (d === "L-V") return "Lunes a Viernes";
  if (d === "S")   return "Sábados";
  if (d === "D")   return "Domingos y Festivos";
  return d;
}

function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function getTodayStr() {
  const d = new Date();
  return d.toISOString().split("T")[0];
}
