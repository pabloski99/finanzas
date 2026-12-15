const categorias = document.getElementById('categoria')
const monto = document.getElementById('monto')
const fecha = document.getElementById('fecha')
const lista = document.getElementById('registros')



fetch('http://localhost:3000/api/categorias')
  .then(respuesta => respuesta.json())
  .then(datos => {
    for (let i = 0; i < datos.length; i++) {
      categorias.innerHTML += `<option value="${datos[i].id_categoria}">${datos[i].nombre}</option>`
    }
  })


fetch('http://localhost:3000/api/gastos')
  .then(respuesta => respuesta.json())
  .then(datos => {
    for (let i = 0; i < datos.length; i++) {
      lista.innerHTML += `
        <div class="registro">
          <span>$${datos[i].monto}</span>
          <span>${datos[i].nombre}</span>
        </div>`
    }
  })


function guardarGasto() {
  const gasto = {
    monto: monto.value,
    fecha: fecha.value,
    id_categoria: categorias.value
  }

fetch('http://localhost:3000/api/gastos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(gasto)
  })
 
}

