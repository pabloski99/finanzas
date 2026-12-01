const categorias = document.getElementById('categoria')

fetch('http://localhost:3000/api/categorias')
.then(respuesta => respuesta.json()).then(datos => {

for(i=0;i < datos.length; i++){
  categorias.innerHTML += `<option value="${datos[i].id_categoria}">${datos[i].nombre}</option>`

}
})

const gastos = document.getElementById('registros')


fetch('http://localhost:3000/api/gastos')
  .then(respuesta => respuesta.json())
  .then(datos => {
    
    for (let i = 0; i < datos.length; i++) {
      lista.innerHTML += `<div class="registro">
      <span>$${datos[i].monto}</span>
      <span>${datos[i].categoria}</span>
        <span>${datos[i].fecha}</span>
        </div>`
    }
  })