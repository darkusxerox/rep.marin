(() => {
  const pagina = document.querySelector(".marin-auth");
  if (!pagina) return;
  const tarjeta = pagina.querySelector(".marin-auth-card"), ingreso = pagina.querySelector(".marin-auth-signin"), registro = pagina.querySelector(".marin-auth-signup"), heroeIngreso = pagina.querySelector(".marin-auth-hero-login"), heroeRegistro = pagina.querySelector(".marin-auth-hero-register"), pestañas = [...pagina.querySelectorAll("[data-auth-view]")];
  let estado = "login";
  const esReducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const formularioActivo = vista => vista === "registro" ? registro : ingreso;
  function marcarPestanas(vista) { pestañas.forEach(boton => { const activa = boton.dataset.authView === vista; boton.classList.toggle("activo", activa); if (boton.getAttribute("role") === "tab") boton.setAttribute("aria-selected", String(activa)); }); }
  function aplicarVista(vista, enfocar = false) {
    const esRegistro = vista === "registro";
    tarjeta.classList.toggle("marin-auth-register", esRegistro);
    ingreso.hidden = esRegistro; registro.hidden = !esRegistro; heroeIngreso.hidden = esRegistro; heroeRegistro.hidden = !esRegistro;
    ingreso.inert = esRegistro; registro.inert = !esRegistro;
    marcarPestanas(vista);
    if (enfocar) formularioActivo(vista).querySelector("input")?.focus();
  }
  function cambiarVista(vista) {
    const destino = vista === "registro" ? "registro" : "login";
    if (estado.startsWith("transitioning") || estado === destino) return;
    const haciaRegistro = destino === "registro";
    estado = haciaRegistro ? "transitioning-to-register" : "transitioning-to-login";
    tarjeta.classList.add("marin-auth-animating", "marin-auth-fade-out", haciaRegistro ? "marin-auth-to-register" : "marin-auth-to-login");
    pestañas.forEach(boton => boton.disabled = true);
    let yaCubierto = false;
    const cubrir = () => { if (yaCubierto) return; yaCubierto = true; aplicarVista(destino); tarjeta.classList.remove("marin-auth-fade-out"); };
    const finalizar = () => { tarjeta.classList.remove("marin-auth-animating", "marin-auth-to-register", "marin-auth-to-login"); pestañas.forEach(boton => boton.disabled = false); estado = destino; formularioActivo(destino).querySelector("input")?.focus(); };
    if (esReducido) { cubrir(); finalizar(); return; }
    const completar = evento => { if (evento.animationName.includes(haciaRegistro ? "bg-2-register" : "bg-login")) { tarjeta.removeEventListener("animationend", completar); finalizar(); } };
    tarjeta.addEventListener("animationend", completar);
    setTimeout(cubrir, 600);
    setTimeout(() => { cubrir(); if (estado !== destino) finalizar(); }, 1350);
  }
  pagina.querySelectorAll(".marin-auth-password-toggle").forEach(boton => boton.addEventListener("click", () => { const campo = boton.previousElementSibling, mostrar = campo.type === "password"; campo.type = mostrar ? "text" : "password"; boton.textContent = mostrar ? "Ocultar" : "Mostrar"; boton.setAttribute("aria-label", mostrar ? "Ocultar contraseña" : "Mostrar contraseña"); boton.setAttribute("aria-pressed", String(mostrar)); }));
  pestañas.forEach(boton => boton.addEventListener("click", () => cambiarVista(boton.dataset.authView)));
  const informar = (formulario, mensaje, error = false) => { const salida = formulario.parentElement.querySelector(".marin-auth-estado"); salida.textContent = mensaje; salida.classList.toggle("es-error", error); };
  const continuar = () => { actualizarInterfaz(); location.href = "index.html"; };
  pagina.querySelector("#marinAuthLogin").addEventListener("submit", evento => { evento.preventDefault(); if (estado !== "login") return; const formulario = evento.currentTarget, datos = new FormData(formulario), email = String(datos.get("email")).toLowerCase().trim(), usuario = usuarios().find(item => item.email === email && item.password === String(datos.get("password"))); if (!usuario) return informar(formulario, "Correo o contraseña incorrectos.", true); guardar(CLAVE_SESION, { email: usuario.email }); informar(formulario, "Sesión iniciada correctamente."); setTimeout(continuar, 220); });
  pagina.querySelector("#marinAuthRegister").addEventListener("submit", evento => { evento.preventDefault(); if (estado !== "registro") return; const formulario = evento.currentTarget, datos = new FormData(formulario), nombre = String(datos.get("nombre")).trim(), email = String(datos.get("email")).toLowerCase().trim(), password = String(datos.get("password")), confirmacion = String(datos.get("confirmarPassword")); if (password !== confirmacion) return informar(formulario, "Las contraseñas no coinciden.", true); if (usuarios().some(item => item.email === email)) return informar(formulario, "Ya existe una cuenta con ese correo.", true); const datosUsuarios = usuarios(); datosUsuarios.push({ nombre, email, password, rol:"usuario", fechaRegistro:new Intl.DateTimeFormat("es-PA", { dateStyle:"short" }).format(new Date()) }); guardar(CLAVE_USUARIOS, datosUsuarios); guardar(CLAVE_SESION, { email }); informar(formulario, "Cuenta creada correctamente."); setTimeout(continuar, 220); });
  const inicial = new URLSearchParams(location.search).get("vista") === "registro" ? "registro" : "login";
  aplicarVista(inicial); estado = inicial;
})();
