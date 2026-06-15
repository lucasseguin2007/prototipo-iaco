const $ = (s, root = document) => root.querySelector(s);
const content = $("#content");
const state = { role: "admin", page: "dashboard" };

const icons = {
  dashboard:"⌂", works:"▣", orders:"▤", materials:"◇", invoices:"$", budgets:"◫",
  signatures:"✓", reports:"↗", settings:"⚙"
};
const adminNav = [
  ["PRINCIPAL"],["dashboard","Panel Principal"],["GESTION"],["works","Obras"],
  ["orders","Ordenes de Compra"],["materials","Materiales / Stock"],["invoices","Facturas"],
  ["budgets","Presupuestos"],["signatures","Firma Electronica"],["settings","Configuracion"]
];
const vpNav = [
  ["PRINCIPAL"],["dashboard","Panel Direccion"],["works","Obras"],["signatures","Firma Electronica"],
  ["orders","Aprobar OC"],["invoices","Validar Facturas"],["budgets","Presupuestos"],
  ["INFORMES"],["reports","Reportes Contables"]
];

const works = [
  ["ID-009","Pavimentacion Bloque 4","Santa Rosa, La Pampa","Arquitectura","Activa",74,"Mar 2026"],
  ["ID-011","Cisterna 500m3","Victorica, La Pampa","Infraestructura","Activa",58,"Feb 2026"],
  ["ID-010","Agua Potable","Doblas, La Pampa","Infraestructura","Pend. doc.",31,"Abr 2026"],
  ["ID-012","Red Desague Cloacal","La Adela, La Pampa","Infraestructura","Activa",22,"Oct 2025"],
  ["ID-008","Edificio Municipal","Santa Rosa, La Pampa","Arquitectura","Finalizada",100,"Ene 2026"]
];
const orders = [
  ["OC-089","Red Desague - La Adela","Cemex SA","Cemento Portland","$45.200","Pendiente","06/06/2026"],
  ["OC-088","Cisterna - Victorica","Hormicor SRL","Hormigon elaborado","$18.900","Pendiente","05/06/2026"],
  ["OC-087","Agua Potable - Doblas","Aceros del Centro","Hierro y malla","$380.500","Aprobada","03/06/2026"],
  ["OC-086","Pavimentacion B4","Vialco SA","Aridos","$246.000","Pagada","28/05/2026"],
  ["OC-085","Red Desague - La Adela","Ferreteria Central","Insumos varios","$89.400","Aprobada","24/05/2026"]
];
const materials = [
  ["MAT-001","Cemento Portland","Aglomerante · Galpon B","Bolsa","38 bolsas","50 bolsas","Critico","ID-012 - La Adela"],
  ["MAT-002","Arena Fina","Arido · Galpon A","Kg","120 kg","500 kg","Critico","ID-012 - La Adela"],
  ["MAT-003","Hierro Ø 8mm","Ferreria · Galpon C","Barra","840 barras","200 barras","Normal","ID-009 - Santa Rosa"],
  ["MAT-004","Ladrillos Comun","Mamposteria · Galpon A","Unidad","12.500 u.","5.000 u.","Normal","ID-009 - Santa Rosa"],
  ["MAT-005","Ripio Grueso","Arido · Galpon A","m3","2 m3","15 m3","Bajo","ID-011 - Victorica"]
];
const invoices = [
  ["FAC-2024-031","Hormigones del Sur","OC-2024-089","Red Desague - La Adela","15/12/2024","$1.240.000","Pendiente"],
  ["FAC-2024-028","Ferreteria La Pampa","OC-2024-087","Cisterna - Victorica","10/12/2024","$540.000","Pagada"],
  ["FAC-2024-026","Cementos del Oeste","OC-2024-085","Agua Potable - Doblas","18/11/2024","$890.000","Aprobada"],
  ["FAC-2024-023","Aceros San Martin S.A.","OC-2024-081","Cisterna - Victorica","01/12/2024","$1.050.000","Vencida"],
  ["FAC-2024-020","Hormigones del Sur","OC-2024-075","Red Desague - La Adela","28/12/2024","$2.100.000","Pendiente"]
];
const budgets = [
  ["PRES-2024-013","Red Desague - La Adela","Infraestructura","$14.200.000","$9.758.000","Vigente"],
  ["PRES-2024-011","Cisterna 500m3 - Victorica","Infraestructura","$11.800.000","$4.890.000","Vigente"],
  ["PRES-2024-009","Agua Potable - Doblas","Infraestructura","$9.620.000","$8.500.000","En Revision"],
  ["PRES-2024-007","Veredas - Santa Rosa","Arquitectura","$5.100.000","—","Borrador"],
  ["PRES-2024-006","Pluviales - General Pico","Vial","$8.500.000","—","Desvio Alto"]
];

function statusClass(s){
  if (/Activa|Aprobada|Pagada|Vigente|Normal|Finalizada/.test(s)) return "green";
  if (/Pend|Revision|Bajo/.test(s)) return "amber";
  if (/Vencida|Critico|Desvio/.test(s)) return "red";
  return "blue";
}
function badge(s){ return `<span class="status ${statusClass(s)}">${s}</span>`; }
function pageHead(title, sub, actions=""){
  return `<div class="page-head"><div><div class="breadcrumb">Inicio › <b>${title}</b></div><h1>${title}</h1><p class="page-sub">${sub}</p></div><div class="head-actions">${actions}</div></div>`;
}
function kpis(items){
  return `<div class="grid kpis">${items.map(([label,value,note,icon,tone=""])=>`<div class="kpi"><div class="kpi-top"><span>${label}</span><span class="kpi-icon ${tone}">${icon}</span></div><strong>${value}</strong><span class="trend ${tone==="amber"?"warn":""}">${note}</span></div>`).join("")}</div>`;
}
function card(title, body, extra=""){ return `<section class="card"><div class="card-head"><h2>${title}</h2>${extra}</div>${body}</section>`; }
function table(headers, rows, render, count){
  return `<div class="table-wrap"><table><thead><tr>${headers.map(x=>`<th>${x}</th>`).join("")}</tr></thead><tbody>${rows.map(render).join("")}</tbody></table></div><div class="table-foot">Mostrando ${rows.length} de ${count} registros</div>`;
}
function actions(){ return `<div class="row-actions"><button class="mini-btn" title="Ver">◉</button><button class="mini-btn" title="Editar">✎</button><button class="mini-btn" title="Mas">•••</button></div>`; }
function listShell(tabs, tableHtml){
  return `<section class="card"><div class="toolbar"><div class="search-box"><span>⌕</span><input class="table-search" placeholder="Buscar..."></div><button class="btn secondary">≡ Filtrar</button></div><div class="tabs">${tabs.map((x,i)=>`<button class="tab ${i===0?"active":""}">${x}</button>`).join("")}</div>${tableHtml}</section>`;
}

function dashboard(){
  if(state.role==="vp") return vpDashboard();
  return pageHead("Panel Principal","Resumen general de la operacion",`<button class="btn primary" data-page="new-work">+ Nueva Obra</button>`) +
  kpis([["Obras Activas","12","+2 este mes","▣"],["Ordenes Pendientes","3","2 requieren firma","▤","amber"],["Facturas Pendientes","6","listas para pago","$"],["Items Solicitados","4","reponer pronto","◇","amber"]]) +
  `<div class="grid dashboard-grid">${card("Obras Recientes",table(["OBRA","ESTADO","INGENIERO","AVANCE"],works.slice(0,3),r=>`<tr><td><span class="cell-title">${r[1]}</span><small class="cell-sub">${r[2]}</small></td><td>${badge(r[4])}</td><td>Ing. ${r[0]==="ID-011"?"A. Ferrari":"M. Garcia"}</td><td><div class="progress"><i style="width:${r[5]}%"></i></div><small>${r[5]}%</small></td></tr>`,12),`<button class="mini-btn" data-page="works">Ver todas</button>`)}
  <div class="grid">${card("Acciones Rapidas",`<div class="card-body quick-grid"><button class="quick" data-page="orders">▤ Nueva Orden de Compra</button><button class="quick" data-page="materials">◇ Registrar Ingreso</button><button class="quick" data-page="signatures">✓ Ir a Firma Electronica</button><button class="quick" data-page="invoices">$ Cargar Factura</button></div>`)}
  ${card("Avisos del Sistema",`<div class="card-body notice-list"><div class="notice"><i class="dot"></i><div><strong>Stock bajo: Arena</strong><small>Quedan 120 kg · Minimo 500 kg</small></div></div><div class="notice"><i class="dot"></i><div><strong>Firma pendiente: OC-2024-089</strong><small>Vicepresidente debe aprobar</small></div></div><div class="notice"><i class="dot" style="background:var(--green)"></i><div><strong>Pedido hormigon recibido</strong><small>Pedido #0045 · 15 m3 confirmado</small></div></div></div>`)}</div></div>`;
}
function vpDashboard(){
  return pageHead("Panel de Direccion","Resumen ejecutivo y aprobaciones pendientes")+
  kpis([["Obras en Ejecucion","12","Dentro de proyeccion","▣"],["Firmas Pendientes","5","Requieren atencion hoy","✓","amber"],["Pagos este mes","$320K","4 facturas pendientes","$"],["Presupuesto Total Activo","$4.8M","+4,2% vs. plan","◫"]])+
  `<div class="grid dashboard-grid">${card("Solicitudes Pendientes de Firma",`<div class="card-body sign-list">${orders.slice(0,2).map(r=>`<div class="sign-row"><div><strong>${r[0]} — Proveedor: ${r[2]}</strong><small>Obra: ${r[1]} · Solicitado por L. Administrador</small></div><span class="amount">${r[4]}</span><div class="sign-actions"><button class="btn danger">Rechazar</button><button class="btn primary">Firmar</button></div></div>`).join("")}</div>`)}
  ${card("Ejecucion presupuestaria",`<div class="card-body"><div class="chart">${[64,82,58,90,73,86].map((x,i)=>`<div class="bar" style="height:${x}%"><span>${x}%</span><small>${["Ene","Feb","Mar","Abr","May","Jun"][i]}</small></div>`).join("")}</div></div>`)}</div>`;
}
function worksPage(){
  return pageHead("Obras","Gestion y seguimiento de proyectos",`<button class="btn primary" data-page="new-work">+ Nueva Obra</button>`)+
  listShell(["Todas (12)","Activas: 7","Pendiente doc.: 2","Finalizadas: 3"],table(["ID","NOMBRE DE LA OBRA","TIPO","ESTADO","AVANCE","INICIO","ACCIONES"],works,r=>`<tr><td>${r[0]}</td><td><span class="cell-title">${r[1]}</span><small class="cell-sub">${r[2]}</small></td><td>${r[3]}</td><td>${badge(r[4])}</td><td><div class="progress"><i style="width:${r[5]}%"></i></div><small>${r[5]}%</small></td><td>${r[6]}</td><td>${actions()}</td></tr>`,12));
}
function ordersPage(){
  return pageHead("Ordenes de Compra","Gestion y seguimiento de todas las ordenes",`<button class="btn primary">+ Nueva OC</button>`)+
  listShell(["Todas (18)","Pendientes (4)","Aprobadas (9)","Pagadas (5)","Canceladas (0)"],table(["N° OC","OBRA","PROVEEDOR","MATERIALES","TOTAL","ESTADO","FECHA","ACCIONES"],orders,r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td class="amount">${r[4]}</td><td>${badge(r[5])}</td><td>${r[6]}</td><td>${actions()}</td></tr>`,18));
}
function materialsPage(){
  return pageHead("Materiales / Stock","Control de inventario y movimientos",`<button class="btn secondary">− Registrar Egreso</button><button class="btn primary">+ Registrar Ingreso</button>`)+
  kpis([["Total Items","28","Inventario general","◇"],["Stock Bajo","4","Requieren reposicion","!","amber"],["Ingresos Hoy","7","+5.000 unidades","↘"],["Egresos Hoy","3","Movimientos registrados","↗"]])+
  `<div class="grid split"><div>${listShell(["Todos (28)","Ingresos","Egresos"],table(["ID","MATERIAL","UNIDAD","STOCK ACTUAL","STOCK MINIMO","ESTADO","OBRA ASIGNADA","ACCIONES"],materials,r=>`<tr><td>${r[0]}</td><td><b>${r[1]}</b><small class="cell-sub">${r[2]}</small></td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td><td>${badge(r[6])}</td><td>${r[7]}</td><td>${actions()}</td></tr>`,28))}</div>
  <div class="grid">${card("Alertas de Stock",`<div class="card-body"><div class="stock-alert"><strong>Arena Fina</strong><span>Actual: 120 kg · Min: 500 kg</span></div><div class="stock-alert"><strong>Ripio Grueso</strong><span>Actual: 2 m3 · Min: 15 m3</span></div><div class="stock-alert"><strong>Cemento Portland</strong><span>Actual: 38 bolsas · Min: 50</span></div></div>`)}
  ${card("Ultimos Movimientos",`<div class="card-body movement-list"><div class="movement"><b class="green">+200</b><div><strong>Ingreso · Hierro Ø8mm</strong><small>hace 2h</small></div></div><div class="movement"><b class="red">−380</b><div><strong>Egreso · Arena Fina</strong><small>hace 5h</small></div></div><div class="movement"><b class="green">+5.000</b><div><strong>Ingreso · Ladrillos</strong><small>ayer</small></div></div></div>`)}</div></div>`;
}
function invoicesPage(){
  return pageHead("Facturas","Control financiero y seguimiento de pagos",`<button class="btn secondary">↗ Exportar PDF</button><button class="btn primary">+ Cargar Factura</button>`)+
  kpis([["Total Facturas","24","Monto total emitido","▤"],["Monto Pendiente","$4.820.500","9 por cobrar","$","amber"],["Aprobadas / Pagadas","15","$7.660.000 pagado","✓"],["Vencidas","3","Requieren atencion","!","amber"]])+
  listShell(["Todas (24)","Pendientes (9)","Aprobadas (6)","Pagadas (6)","Vencidas (3)"],table(["N° FACTURA","PROVEEDOR","OC VINCULADA","OBRA","FECHA EMISION","MONTO","ESTADO","ACCIONES"],invoices,r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}<small class="cell-sub">CUIT 30-71234567-8</small></td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td class="amount">${r[5]}</td><td>${badge(r[6])}</td><td>${actions()}</td></tr>`,24));
}
function budgetsPage(){
  return pageHead("Presupuestos","Planificacion, ejecucion y control presupuestario",`<button class="btn secondary">↗ Exportar PDF</button><button class="btn primary">+ Nuevo Presupuesto</button>`)+
  kpis([["Total Presupuestos","14","$48.320.000 activo","◫"],["Monto Total Presupuestado","$48.320.000","6 / 8 dentro del plan","$"],["Vigentes","8","$35.260.000","✓"],["Con Desvio > 10%","2","Desvio promedio +4,2%","!","amber"]])+
  `<div class="grid split"><div>${listShell(["Todos (14)","Vigentes (8)","En Revision","Borradores (3)"],table(["N° PRESUPUESTO","OBRA","RUBRO","MONTO PRESUP.","EJECUTADO","ESTADO","ACCIONES"],budgets,r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}<small class="cell-sub">ID-0012 · Ing. M. Garcia</small></td><td>${r[2]}</td><td class="amount">${r[3]}</td><td>${r[4]}</td><td>${badge(r[5])}</td><td>${actions()}</td></tr>`,14))}</div>
  <div class="grid">${card("Ejecucion Global",`<div class="card-body"><div class="donut"></div><div style="display:flex;justify-content:space-between"><span>Presupuestado <b>$48.32M</b></span><span>Ejecutado <b>$35.26M</b></span></div></div>`)}
  ${card("Alertas de Desvio",`<div class="card-body"><div class="stock-alert"><strong>Cisterna - Victorica</strong><span>+14,8% sobre presupuesto</span></div><div class="stock-alert"><strong>Red Desague - La Adela</strong><span>+8,5% sobre presupuesto</span></div></div>`)}</div></div>`;
}
function signaturesPage(){
  const sign = [
    ["OC-2026-089","Cemex SA · Materiales construccion","Red Desague - La Adela","$45.200"],
    ["OC-2026-088","Hormicor SRL · Hormigon elaborado","Cisterna - Victorica","$18.900"],
    ["PRES-2024-013","Cementos La Adela · Presupuesto v2","Agua Potable - Doblas","$9.758.000"],
    ["CONT-2026-014","Vialco SA · Contrato de servicios","Pavimentacion B4","$246.000"],
    ["OC-2026-084","Ferreteria Central · Insumos varios","Red Desague - La Adela","$89.400"]
  ];
  return pageHead("Firma Electronica","Documentos que requieren su firma electronica")+
  `<section class="card"><div class="toolbar"><div class="search-box"><span>⌕</span><input placeholder="Buscar solicitud..."></div><button class="btn secondary">≡ Filtrar</button></div><div class="tabs"><button class="tab active">Pendientes (5)</button><button class="tab">Firmados</button><button class="tab">Rechazados</button></div><div class="card-body">${sign.map(r=>`<div class="signature-card"><div class="sign-row"><span class="kpi-icon">✓</span><div><strong>${r[0]}</strong><small>${r[1]} · Obra: ${r[2]}</small></div><span class="amount">${r[3]}</span><div class="sign-actions"><button class="btn danger" data-action="reject">Rechazar</button><button class="btn primary" data-action="sign">Firmar</button></div></div></div>`).join("")}</div></section>`;
}
function newWorkPage(){
  return pageHead("Registrar Nueva Obra","Complete los datos para crear un nuevo proyecto")+
  `<section class="card form-card"><div class="steps"><div class="step active">1 · Datos Generales</div><div class="step">2 · Equipo y Docs</div><div class="step">3 · Confirmar</div></div>
  <form id="workForm"><div class="form-section"><h2>Datos Generales de la Obra</h2><div class="form-grid">
  <label class="field full">Nombre de la Obra <span class="required">*</span><input required value="Red Desague Cloacal - La Adela"></label>
  <label class="field">Tipo de Obra <span class="required">*</span><select><option>Infraestructura</option><option>Arquitectura</option><option>Vial</option></select></label>
  <label class="field">Cliente <span class="required">*</span><select><option>Seleccionar cliente registrado</option><option>Municipalidad de La Adela</option></select></label>
  <label class="field full">Ubicacion <span class="required">*</span><input required placeholder="Ciudad, Provincia"></label>
  <label class="field">Fecha de Inicio <input type="date"></label><label class="field">Fecha Fin Estimada <input type="date"></label>
  <label class="field full">Descripcion / Observaciones<textarea placeholder="Descripcion general de la obra, requisitos especiales..."></textarea></label>
  </div></div><div class="form-section"><h2>Documentacion Tecnica</h2><div class="form-grid"><div class="upload">↑ Adjuntar cronograma de obra</div><div class="upload">↑ Adjuntar listado de materiales</div><div class="upload">↑ Adjuntar planos finales</div><div class="upload">↑ Adjuntar permiso municipal</div></div></div>
  <div class="form-actions"><button type="button" class="btn secondary" data-page="works">Cancelar</button><button class="btn primary">Guardar y Continuar</button></div></form></section>`;
}
function reportsPage(){
  return pageHead("Reportes Contables","Indicadores financieros consolidados")+kpis([["Ingresos","$8.4M","+12% interanual","↗"],["Egresos","$6.2M","73% del presupuesto","↘"],["Resultado","$2.2M","Margen 26%","$"],["Por cobrar","$1.4M","9 facturas","▤","amber"]])+card("Flujo mensual",`<div class="card-body"><div class="chart">${[52,68,61,82,74,91,78,88].map((x,i)=>`<div class="bar" style="height:${x}%"><span>$${x}0K</span><small>${["Nov","Dic","Ene","Feb","Mar","Abr","May","Jun"][i]}</small></div>`).join("")}</div></div>`);
}
function settingsPage(){ return pageHead("Configuracion","Preferencias del sistema")+`<section class="card"><div class="card-body form-grid"><label class="field">Nombre de empresa<input value="IACO Construcciones SA"></label><label class="field">Zona horaria<select><option>America/Argentina/Buenos_Aires</option></select></label><label class="field">Correo de notificaciones<input value="administracion@iaco.com.ar"></label><label class="field">Moneda<select><option>ARS - Peso argentino</option></select></label><div class="field full"><button class="btn primary">Guardar cambios</button></div></div></section>`; }

const pages = { dashboard, works:worksPage, orders:ordersPage, materials:materialsPage, invoices:invoicesPage, budgets:budgetsPage, signatures:signaturesPage, "new-work":newWorkPage, reports:reportsPage, settings:settingsPage };
function renderNav(){
  const nav = state.role==="vp" ? vpNav : adminNav;
  $("#mainNav").innerHTML = nav.map(x=>x.length===1?`<div class="nav-label">${x[0]}</div>`:`<button class="nav-item ${state.page===x[0]?"active":""}" data-page="${x[0]}"><span>${icons[x[0]]}</span>${x[1]}</button>`).join("");
}
function render(){
  renderNav(); content.innerHTML=(pages[state.page]||dashboard)();
  window.scrollTo(0,0); $(".sidebar").classList.remove("open");
}
function toast(msg){ const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200); }
function login(){
  state.role=$('input[name="role"]:checked').value==="vp"?"vp":"admin";
  const vp=state.role==="vp";
  $("#userName").textContent=vp?"Alejandro Ferrari":"Lucas Administrador";
  $("#userRole").textContent=vp?"Vicepresidente":"Personal Administrativo";
  $("#avatar").textContent=$("#topAvatar").textContent=vp?"AF":"LA";
  $("#login").classList.add("hidden");$("#app").classList.remove("hidden");state.page="dashboard";render();
}
document.addEventListener("click",e=>{
  const page=e.target.closest("[data-page]")?.dataset.page;
  if(page){state.page=page;render();return}
  const action=e.target.closest("[data-action]")?.dataset.action;
  if(action==="logout"){ $("#app").classList.add("hidden");$("#login").classList.remove("hidden"); }
  if(action==="sign"){ e.target.closest(".signature-card").remove();toast("Documento firmado correctamente"); }
  if(action==="reject"){ e.target.closest(".signature-card").remove();toast("Solicitud rechazada"); }
  if(e.target.classList.contains("tab")){e.target.parentElement.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));e.target.classList.add("active")}
});
document.addEventListener("input",e=>{
  if(!e.target.classList.contains("table-search"))return;
  const q=e.target.value.toLowerCase();
  e.target.closest(".card").querySelectorAll("tbody tr").forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(q));
});
document.addEventListener("submit",e=>{e.preventDefault();toast("Obra guardada correctamente");state.page="works";setTimeout(render,500)});
$("#loginBtn").addEventListener("click",login);
$("#menuOpen").addEventListener("click",()=>$(".sidebar").classList.add("open"));
$("#menuClose").addEventListener("click",()=>$(".sidebar").classList.remove("open"));
