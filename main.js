
const productosIniciales = [
    { id: 1, nombre: "Laptop Lenovo", categoria: "electronica", precio: 650, stock: 12 },
    { id: 2, nombre: "Teclado mecánico", categoria: "electronica", precio: 45, stock: 25 },
    { id: 3, nombre: "Mouse inalámbrico", categoria: "electronica", precio: 20, stock: 40 },
    { id: 4, nombre: "Monitor Samsung", categoria: "electronica", precio: 180, stock: 8 },
    { id: 5, nombre: "Camiseta deportiva", categoria: "ropa", precio: 18, stock: 35 },
    { id: 6, nombre: "Pantalón vaquero", categoria: "ropa", precio: 40, stock: 20 },
    { id: 7, nombre: "Zapatillas Nike", categoria: "ropa", precio: 90, stock: 15 },
    { id: 8, nombre: "Lámpara LED", categoria: "hogar", precio: 25, stock: 18 },
    { id: 9, nombre: "Silla ergonómica", categoria: "hogar", precio: 120, stock: 10 },
    { id: 10, nombre: "Arroz 1kg", categoria: "alimentacion", precio: 2, stock: 100 },
    { id: 11, nombre: "Aceite 1L", categoria: "alimentacion", precio: 4, stock: 60 },
    { id: 12, nombre: "Café 250g", categoria: "alimentacion", precio: 6, stock: 45 }
];

// Elementos del Dom
const listaDeProductos = document.getElementById("lista-productos")
let productosRegistrados = document.getElementById("total-productos")
let unidadesDisponibles = document.getElementById("total-stock")
const seleccionarCategoria = document.getElementById("filtro-categoria")
const ordenarProductos = document.getElementById("ordenar-productos")
const actualizar=document.getElementById("actualizar")
const btnAgregar = document.getElementById("btn-agregar")
const buscar= document.getElementById("buscar-producto")
const volverYactualizar = document.querySelector(".btn-inventario")
console.log(volverYactualizar)

// EStado de la App 
let inventario = [...productosIniciales]
// Cuerpo de la App
const crearFilaDeProducto=(producto)=>{
    const fila = document.createElement("tr")
    fila.dataset.id = producto.id
    const id = document.createElement("td")
    id.textContent=producto.id
    const nombre = document.createElement("td")
    nombre.textContent = producto.nombre
    nombre.id="nombre"
    const categoria = document.createElement("td")
    categoria.textContent = producto.categoria
    const precio = document.createElement("td")
    precio.textContent = producto.precio
    const stock = document.createElement("td")
    stock.textContent= producto.stock
    const acciones = document.createElement("td")
    const editar = document.createElement("button")
    editar.textContent ="Editar"
    editar.dataset.tarea ="editar"
    const eliminar = document.createElement("button")
    eliminar.dataset.tarea = "eliminar"
    eliminar.textContent = "Eliminar"
    acciones.append(editar,eliminar)
    fila.append(id,nombre,categoria,precio,stock,acciones)
    listaDeProductos.append(fila)
}

const actualizarProductosRegistrados=()=>{
    productosRegistrados.textContent =inventario.length
}

const actualizarUnidadesDisponibles=()=>{
    let total = 0
    if(inventario.length===0){
            total=0
            unidadesDisponibles.textContent = total
        }
        else{
    for(let i = 0;i<inventario.length;i++){
    total+=inventario[i].stock
    }
    unidadesDisponibles.textContent = total
}
}

const redenderizarInventaraio = (productos)=>{
    listaDeProductos.innerHTML=""
    for(let i = 0;i<productos.length;i++){
        crearFilaDeProducto(productos[i])
    }
}
const filtrarPorCategoria=(productos)=>{
    for(let i = 0;i<productos.length;i++){
        if(productos[i].categoria===seleccionarCategoria.value||seleccionarCategoria.value ==="todas"){
            crearFilaDeProducto(productos[i])
        }
    }
}

const cambiarselectCategoria=()=>{
    seleccionarCategoria.addEventListener("change",function(){
        listaDeProductos.innerHTML = ""
        filtrarPorCategoria(inventario)
        
    })
}

const filtarPorOrden=()=>{
    ordenarProductos.addEventListener("change",function(){
        listaDeProductos.innerHTML = ""
        if(ordenarProductos.value ==="id"){
            inventario.sort(function(a,b){
                return a.id - b.id
            })
        }
        else if(ordenarProductos.value ==="precio-menor"){
            inventario.sort(function(a,b){
                return a.precio - b.precio
            })
            
        }
        else if(ordenarProductos.value ==="precio-mayor"){
            inventario.sort(function(a,b){
            return b.precio - a.precio
            })
            }
        else if(ordenarProductos.value ==="stock"){
            inventario.sort(function(a,b){
                return a.stock - b.stock
            })
        }
        for(let i =0;i<inventario.length;i++){
            crearFilaDeProducto(inventario[i])
        }
    })
}
const actualizarInventario=()=>{
        redenderizarInventaraio(inventario)
        actualizarUnidadesDisponibles()
        actualizarProductosRegistrados()
}
const clickEnActualizar=()=>{
    actualizar.addEventListener("click",function(){
        actualizarInventario()
    })
}
const eliminiarFila = (botonEliminar)=>{
            const idFila = botonEliminar.target.parentElement.parentElement.dataset.id 
            botonEliminar.target.parentElement.parentElement.remove()
            const resultado =inventario.filter(function(producto){
                return producto.id!==Number(idFila)
            })
            inventario = resultado
            actualizarUnidadesDisponibles()
            actualizarProductosRegistrados()
}
const buscarProductoPorNombre=(input)=>{
    input.addEventListener("input",()=>{
        const resultado = inventario.filter(producto=>{
            return producto.nombre.toLocaleLowerCase().includes(input.value.toLocaleLowerCase())
        })
        redenderizarInventaraio(resultado)
    })
}
const botonCompleta=(botonCompletar)=>{
    const fila = botonCompletar.parentElement.parentElement
    const idFila = botonCompletar.parentElement.parentElement.dataset.id
    const producto = inventario.map(function(producto){
        if(producto.id==Number(idFila)){
            producto.nombre=fila.querySelector(".input-nombre").value
            producto.id = Number(fila.querySelector(".input-id").value)
            producto.categoria = fila.querySelector(".input-categoria").value
            producto.precio = Number(fila.querySelector(".input-precio").value)
            producto.stock = Number(fila.querySelector(".input-stock").value)
        }
        return producto
    })
    inventario=producto
    botonCompletar.textContent ="✅"
    botonCompletar.disabled= true
    fila.querySelectorAll("input").forEach(input=>{input.disabled = true})
    fila.querySelector("select").disabled=true
}


const editarFila =(botonEditar)=>{
    const fila = botonEditar.parentElement.parentElement
    const IdFila = fila.dataset.id
    const producto = inventario.find(function(producto){
        return producto.id===Number(IdFila)
    })
    botonEditar.parentElement.parentElement.innerHTML= `
    <td><input type=number class="input-id" min="1"  value=${producto.id}></td>
    <td><input type=text class="input-nombre" min="1" value="${producto.nombre}"></td>
    <td><select class="input-categoria">
                    <option value="electronica" ${producto.categoria=== "electronica"?"selected":""}>Electrónica</option>
                    <option value="ropa" ${producto.categoria=== "ropa"?"selected":""}>Ropa</option>
                    <option value="hogar"${producto.categoria=== "hogar"?"selected":""}>Hogar</option>
                    <option value="alimentacion"${producto.categoria=== "alimentacion"?"selected":""}>Alimentación</option>
                </select></td>
    <td><input type=number class="input-precio" min="1" value=${producto.precio}></td> 
    <td><input type=number class="input-stock" min="1" value=${producto.stock}></td>
    <td><button data-tarea="completar" class="btn-completado">Completado</button></td>    
    `
}


const agregarProducto=()=>{
    btnAgregar.addEventListener("click",function(){
        const fila = document.createElement("tr")
        fila.innerHTML=`
    <td><input type=number min="1" class="input-id"></td>
    <td><input type=text min="1" class="input-nombre"></td>
    <td><select class="input-categoria">
                    <option value="electronica">Electronica</option>
                    <option value="ropa">Ropa</option>
                    <option value="hogar">Hogar</option>
                    <option value="alimentacion">Alimentacion</option>
                </select></td>
    <td><input type=number min="1" class="input-precio"></td> 
    <td><input type=number min="1" class="input-stock"></td>
    <td><button data-tarea="agregar" class="btn-Agregar">Agregar</button></td>    
    `
    listaDeProductos.append(fila)
    })
}

const terminarDeAgregarNuevoProducto=(botonTerminarAgregar)=>{
    const fila = botonTerminarAgregar.parentElement.parentElement
    const id = Number(fila.querySelector(".input-id").value)
    const nombre = fila.querySelector(".input-nombre").value
    const categoria = fila.querySelector(".input-categoria").value
    const precio = Number(fila.querySelector(".input-precio").value)
    const stock =Number(fila.querySelector(".input-stock").value)
    inventario.push({id: Number(id), nombre:nombre, categoria:categoria, precio:precio, stock:stock})
    listaDeProductos.innerHTML=""
    redenderizarInventaraio(inventario)
    actualizarUnidadesDisponibles()
        actualizarProductosRegistrados()
}


const clickEnBotonesFila = ()=>{
    listaDeProductos.addEventListener("click",function(event){
        if(event.target.dataset.tarea=="eliminar"){
        eliminiarFila(event)
        }
        else if(event.target.dataset.tarea=="editar"){
            editarFila(event.target)
        }
        else if(event.target.dataset.tarea=="completar"){
            botonCompleta(event.target)
        }
        else if(event.target.dataset.tarea=="agregar"){
            terminarDeAgregarNuevoProducto(event.target)
        }
    })
}
const volverAInventario=()=>{
    volverYactualizar.addEventListener("click",function(){
        actualizarInventario()
        })
    }
    


const iniciar=()=>{
    redenderizarInventaraio(inventario)
    volverAInventario()
    clickEnActualizar()
    clickEnBotonesFila()
    actualizarProductosRegistrados()
    actualizarUnidadesDisponibles()
    cambiarselectCategoria()
    agregarProducto()
    filtarPorOrden()
    buscarProductoPorNombre(buscar)
}

iniciar()