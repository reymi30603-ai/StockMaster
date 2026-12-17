// Elementos del Dom
const listaDeProductos = document.getElementById("lista-productos")
let productosRegistrados = document.getElementById("total-productos")
let unidadesDisponibles = document.getElementById("total-stock")
const seleccionarCategoria = document.getElementById("filtro-categoria")
const ordenarProductos = document.getElementById("ordenar-productos")
const actualizar=document.getElementById("actualizar")
const btnAgregar = document.getElementById("btn-agregar")
const buscar= document.getElementById("buscar-producto")


// EStado de la App 
let inventario = JSON.parse(localStorage.getItem("inventario"))||[]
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
    editar.classList.add("nav")
    const eliminar = document.createElement("button")
    eliminar.classList.add("nav")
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
    for(let i = 0;i<productos?.length;i++){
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
const actualizarInventarioEnLocal=()=>{
    localStorage.setItem("inventario",JSON.stringify(inventario))
    inventario = JSON.parse(localStorage.getItem("inventario"))
}
const actualizarInventario=(inventario)=>{
        redenderizarInventaraio(inventario)
        actualizarUnidadesDisponibles()
        actualizarProductosRegistrados()
        actualizarInventarioEnLocal()

}
const clickEnActualizar=()=>{
    actualizar.addEventListener("click",function(){
        actualizarInventario(inventario)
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
    <td><button data-tarea="completar" class="btn-completado" "nav">Completado</button></td>    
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
    actualizarInventario(inventario)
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

    


const iniciar=()=>{
    redenderizarInventaraio(inventario)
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