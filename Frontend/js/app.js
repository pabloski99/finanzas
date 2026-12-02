const categorias = document.getElementById('categoria')
let monto = document.getElementById("monto")
let fecha = document.getElementById("fecha")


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
  function guardarGastos(){
   
   const formulario = {
   monto: monto.valueAsNumber,
   fecha: fecha.value,
  categoria: categoria.value
   }
   
    fetch("http://localhost:3000/api/gastos",{
      method: 'POST',
      headers:{
        'Content-Type': 'aplication/json'
      },
      body: JSON.stringify(formulario)

    })

    
  
  }