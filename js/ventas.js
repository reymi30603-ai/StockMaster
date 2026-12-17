// Dom Element
const SectionVentas = document.getElementById("ventas")
const productoVenta = document.getElementById("producto-venta")
const btnVenta = document.getElementById("btn-vender")
const inputCantidad = document.getElementById("cantidad-venta")
const select = document.getElementById("producto-venta")
const listaDeVentas = document.getElementById("lista-ventas")
const ingresos = document.getElementById("ingresos")
const totalVentas = document.getElementById("total-ventas")

const today = new Date

// Estados
const ventas = JSON.parse(localStorage.getItem("ventas"))||[]
let contador =0
// Cuerpo del Proyecto
const actualizarSeleccionarProductos=()=>{
    productoVenta.innerHTML =`<option value="">Seleccionar producto</option>`
    inputCantidad.value=""
    for(let i = 0;i<inventario.length;i++){
        const option = document.createElement("option")
        option.value =`${inventario[i].nombre}`
        option.dataset.id=inventario[i].id
        option.textContent = `${inventario[i].nombre}`
        productoVenta.append(option)
        }
}
const calcularTotal =(nombre,cantidad)=>{
    const producto = inventario.find(function(product){
        return product.nombre == nombre.textContent
    })
    const resultado = producto?.precio * Number(cantidad.textContent)??"0"
    return resultado
}
const agregarAelArrayVentas = (id,nombre,cantidad,total,fecha)=>{
    ventas.push({id:Number(id.textContent),nombre:nombre.textContent,cantidad:Number(cantidad.textContent),total:Number(total.textContent),fecha:fecha.textContent})
    
}
const calcularIngresos =()=>{
    ingresos.textContent = ventas.reduce((acum,venta)=>{
        acum+=venta.total
        return acum
    },0)+"$"
}

const calcularCantidadDeVentas=()=>{
    totalVentas.textContent= ventas.length
}

const redenderizarHistorial=()=>{
    const fila = document.createElement("tr")
    let id = document.createElement("td")
    contador++
    id.textContent = contador
    const nombre = document.createElement("td")
    nombre.textContent = select.value
    const cantidad= document.createElement("td")
    cantidad.textContent = inputCantidad.value
    const total = document.createElement("td")
    total.textContent = Number(calcularTotal(nombre,cantidad))
    const fecha= document.createElement("td")
    fecha.textContent = `${today.getDate()}/${today.getMonth()+1}/${today.getFullYear()}`
    fila.append(id,nombre,cantidad,total,fecha)
    listaDeVentas.append(fila)
    agregarAelArrayVentas(id,nombre,cantidad,total,fecha)
}
const crearTarjetaMedianteArrayVentas =(ventas)=>{
    const fila = document.createElement("tr")
    let id = document.createElement("td")
    id.textContent = ventas.id
    const nombre = document.createElement("td")
    nombre.textContent = ventas.nombre
    const cantidad= document.createElement("td")
    cantidad.textContent = ventas.cantidad
    const total = document.createElement("td")
    total.textContent = ventas.total
    const fecha= document.createElement("td")
    fecha.textContent = ventas.fecha
    fila.append(id,nombre,cantidad,total,fecha)
    listaDeVentas.append(fila)
}
const mostrarVentasGuardadas=()=>{
    listaDeVentas.innerHTML=""
    for(let i = 0;i<ventas.length;i++){
        crearTarjetaMedianteArrayVentas(ventas[i])
    }
}


const conseguirProductoDelArrayOriginal=(select)=>{
    const idProducto =select.selectedOptions[0].dataset.id
    const productoActual = inventario.find(function(producto){
        return producto.id === Number(idProducto)
    })
    return productoActual
}

const restarStock=(select)=>{
    const producto = conseguirProductoDelArrayOriginal(select)
    console.log(producto)
    if(producto.stock<Number(inputCantidad.value)||producto.stock===0){
        
        return false
    }
    else
        {
            producto.stock -= Number(inputCantidad.value)
            return true
        }
}

const formularioIncorrecto =(input,texto)=>{
        input.value=""
        input.classList.add("border-red")
        input.placeholder = `${texto}`
        setTimeout(() => {
            input.classList.remove("border-red")
        }, 1000);
}


const actualizarVentasEnLocal=()=>{
    localStorage.setItem("ventas",JSON.stringify(ventas))
}
const RegistrarVenta =()=>{
    btnVenta.onclick=function(){
        if(inputCantidad.value===""||inputCantidad.value===0||select.value===""){
            formularioIncorrecto(inputCantidad,"Casilla Vacia")
            formularioIncorrecto(select)
            return
        }
        let resultado = restarStock(select)
        if(resultado==false){
            formularioIncorrecto(inputCantidad,"Cantidad no Valida")
            return
        }
        redenderizarHistorial()
        calcularIngresos()
        calcularCantidadDeVentas()
        actualizarUnidadesDisponibles()
        actualizarVentasEnLocal()
        actualizarInventario()
}
}


const iniciarVentas =()=>{
    actualizarVentasEnLocal()
    actualizarSeleccionarProductos()
    actualizarUnidadesDisponibles()
    mostrarVentasGuardadas()
}
console.log(ventas)

RegistrarVenta()
calcularIngresos()
calcularCantidadDeVentas()

