// ===== MODELO =====
const ExcuseModel = {
  async obtenerExcusa() {
    const response = await fetch("https://excuser-three.vercel.app/v1/excuse/");
    const data = await response.json();
    return data[0].excuse;
  },

  guardarTemaOscuro(activo) {
    localStorage.setItem("temaOscuro", activo ? "1" : "0");
  },

  cargarTemaOscuro() {
    return localStorage.getItem("temaOscuro") === "1";
  }
};

// ===== CONTROLADOR =====
const ExcuseController = {
  init() {
    const temaOscuro = ExcuseModel.cargarTemaOscuro();
    Vista.aplicarTema(temaOscuro);
  },

  async generarExcusa() {
    try {
      const excusa = await ExcuseModel.obtenerExcusa();
      Vista.mostrarExcusa(excusa);
      Vista.agregarAlHistorial(excusa);
    } catch (error) {
      Vista.mostrarExcusa("Hubo un problema generando la excusa.");
    }
  },

  cambiarTema() {
    const esOscuro = document.body.classList.toggle("dark");
    ExcuseModel.guardarTemaOscuro(esOscuro);
    Vista.actualizarIconoTema(esOscuro);
  }
};

// ===== VISTA =====
const Vista = {
  caja: document.getElementById("excuse-box"),
  listaHistorial: document.getElementById("historial"),
  btnTema: document.getElementById("btnTema"),

  mostrarExcusa(texto) {
    this.caja.classList.remove("visible");

    setTimeout(() => {
      this.caja.textContent = texto;
      this.caja.classList.add("visible");
    }, 100);
  },

  agregarAlHistorial(texto) {
    const li = document.createElement("li");
    li.textContent = texto;
    this.listaHistorial.prepend(li);
  },

  aplicarTema(oscuridad) {
    if (oscuridad) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
    this.actualizarIconoTema(oscuridad);
  },

  actualizarIconoTema(esOscuro) {
    this.btnTema.textContent = esOscuro ? "☀️" : "🌙";
  }
};

// ===== EVENTOS =====
document.getElementById("btnExcusa").addEventListener("click", () => {
  ExcuseController.generarExcusa();
});

document.getElementById("btnTema").addEventListener("click", () => {
  ExcuseController.cambiarTema();
});

// Inicialización
ExcuseController.init();
