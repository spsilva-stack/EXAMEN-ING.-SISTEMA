// =========================
// 📚 main.js - Academia de Idiomas
// =========================

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("formInscripcion");
  const tabla = document.getElementById("tablaInscritos");
  const totalInscritos = document.getElementById("totalInscritos");

  // ========== 1️⃣ REGISTRO ==========
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const nombre = document.getElementById("nombre").value.trim();
      const email = document.getElementById("email").value.trim();
      const curso = document.getElementById("curso").value;
      const nivel = document.getElementById("nivel").value;
      const horario = document.getElementById("horario").value;
      const modalidad = document.getElementById("modalidad").value;

      // Validación
      if (
        nombre === "" ||
        email === "" ||
        curso === "" ||
        nivel === "" ||
        horario === "" ||
        modalidad === ""
      ) {
        alert("⚠️ Todos los campos son obligatorios.");
        return;
      }

      // Crear objeto inscrito
      const inscrito = { nombre, email, curso, nivel, horario, modalidad };

      // Guardar en localStorage
      let inscritos = JSON.parse(localStorage.getItem("inscritos")) || [];
      inscritos.push(inscrito);
      localStorage.setItem("inscritos", JSON.stringify(inscritos));

      // Actualizar tabla si existe
      if (tabla) {
        agregarInscritoATabla(inscrito);
        actualizarContador();
      }

      // 📄 Generar PDF individual
      generarPDF(inscrito);

      alert(" Inscripción completada correctamente.");
      form.reset();
    });
  }

  // ========== 2️⃣ MOSTRAR INSCRITOS ==========
  if (tabla) {
    let inscritos = JSON.parse(localStorage.getItem("inscritos")) || [];
    inscritos.forEach((i) => agregarInscritoATabla(i));
    actualizarContador();
  }

  // ========== 3️⃣ ELIMINAR INSCRIPCIÓN ==========
  if (tabla) {
    tabla.addEventListener("click", function (e) {
      if (e.target.classList.contains("btn-eliminar")) {
        const fila = e.target.closest("tr");
        const nombre = fila.querySelector(".nombre").textContent;

        let inscritos = JSON.parse(localStorage.getItem("inscritos")) || [];
        inscritos = inscritos.filter((i) => i.nombre !== nombre);
        localStorage.setItem("inscritos", JSON.stringify(inscritos));

        fila.remove();
        actualizarContador();
      }
    });
  }

  // ========== 4️⃣ TEMARIOS INTERACTIVOS ==========
  document.querySelectorAll(".temario-item").forEach((item) => {
    item.addEventListener("click", () => {
      item.classList.toggle("active");
    });
  });

  // ========== 5️⃣ EXPORTAR A PDF ==========
  const btnPDF = document.getElementById("btnExportPDF");
  if (btnPDF) {
    btnPDF.addEventListener("click", () => {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();

      doc.setFontSize(16);
      doc.text(" Lista de Inscritos - Academia de Idiomas", 20, 20);

      let inscritos = JSON.parse(localStorage.getItem("inscritos")) || [];
      if (inscritos.length === 0) {
        alert(" No hay datos para exportar.");
        return;
      }

      let y = 40;
      doc.setFontSize(10);
      inscritos.forEach((i, index) => {
        doc.text(
          `${index + 1}. ${i.nombre} | ${i.email} | ${i.curso} | ${i.nivel} | ${i.horario} | ${i.modalidad}`,
          20,
          y
        );
        y += 8;
        if (y > 270) {
          doc.addPage();
          y = 20;
        }
      });

      doc.save("Lista_Inscritos.pdf");
    });
  }

  // ========== 6️⃣ EXPORTAR A EXCEL ==========
  const btnExcel = document.getElementById("btnExportExcel");
  if (btnExcel) {
    btnExcel.addEventListener("click", () => {
      let inscritos = JSON.parse(localStorage.getItem("inscritos")) || [];
      if (inscritos.length === 0) {
        alert(" No hay datos para exportar.");
        return;
      }

      const ws = XLSX.utils.json_to_sheet(inscritos);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Inscritos");
      XLSX.writeFile(wb, "Lista_Inscritos.xlsx");
    });
  }
});

// =========================
// 🧩 FUNCIONES AUXILIARES
// =========================

// 📌 Agregar inscrito a tabla
function agregarInscritoATabla(inscrito) {
  const tablaBody = document.getElementById("tablaInscritos").querySelector("tbody");
  const fila = document.createElement("tr");

  fila.innerHTML = `
    <td class="nombre">${inscrito.nombre}</td>
    <td>${inscrito.email}</td>
    <td>${inscrito.curso}</td>
    <td>${inscrito.nivel}</td>
    <td>${inscrito.horario}</td>
    <td>${inscrito.modalidad}</td>
    <td><button class="btn btn-danger btn-sm btn-eliminar">Eliminar</button></td>
  `;
  tablaBody.appendChild(fila);
}

// 📊 Actualizar contador
function actualizarContador() {
  const totalInscritos = document.getElementById("totalInscritos");
  if (totalInscritos) {
    let inscritos = JSON.parse(localStorage.getItem("inscritos")) || [];
    totalInscritos.textContent = inscritos.length;
  }
}

// 📄 Generar PDF individual al registrarse
function generarPDF(inscrito) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text("Confirmación de Inscripción", 20, 20);

  doc.setFontSize(12);
  doc.text(`Hola ${inscrito.nombre},`, 20, 35);
  doc.text("¡Gracias por inscribirte en la Academia de Idiomas!", 20, 45);
  doc.text("Estos son los detalles de tu inscripción:", 20, 55);

  doc.text(" Nombre: " + inscrito.nombre, 20, 70);
  doc.text("Correo: " + inscrito.email, 20, 80);
  doc.text("Curso: " + inscrito.curso, 20, 90);
  doc.text("Nivel: " + inscrito.nivel, 20, 100);
  doc.text(" Horario: " + inscrito.horario, 20, 110);
  doc.text("Modalidad: " + inscrito.modalidad, 20, 120);

  doc.setFontSize(10);
  doc.text("Fecha de inscripción: " + new Date().toLocaleDateString(), 20, 140);
  doc.text("Por favor, llega 10 minutos antes de tu primera clase.", 20, 150);
  doc.text("Academia de Idiomas - © 2025", 20, 160);

  doc.save(`Inscripcion_${inscrito.curso}_${inscrito.nombre}.pdf`);
}



