const categorias = document.getElementById('categoria')

fetch('http://localhost:3000/api/categorias')
.then(respuesta => respuesta.json()).then(datos => {

for(i=0;i < datos.length; i++){
  categorias.innerHTML += `<option>${datos[i].nombre}</option>`

}
})

fetch('http://localhost:3000/api/gastos')
.then(respuesta => respuesta.json()).then(datos => {

for(i=0;i < datos.length; i++){
  gastos.innerHTML += `<div>${datos[i].nombre}</div>`

}
})