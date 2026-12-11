// Elementos Del Dom
const productoMasVendido = document.getElementById("producto-mas-vendido")
const productoConMayorStock = document.getElementById("producto-mayor-stock")
const unidadesMasVendidas = document.getElementById("unidades-vendidas")
const btn = document.querySelector(".btn-estadisticas")
const valorDelInventario = document.getElementById("valor-inventario")

const organizarVentasPorCantidad = (array)=>{
    const mapa = new Map()
    for(let i = 0;i<array.length;i++){
        if(mapa.has(array[i].nombre)){
            mapa.set(array[i].nombre,(mapa.get(array[i].nombre)+array[i].cantidad))
        }
        else(mapa.set(array[i].nombre,array[i].cantidad))
    }
    const cantidadVendidaPorProducto = [...mapa]
    return cantidadVendidaPorProducto
    
}

const mostrarProductoMasVendido=(ventas)=>{
        const productos = organizarVentasPorCantidad(ventas)
        const productosOrganizados =productos.toSorted(function(a,b){
            return b[1] - a[1]
        })
        if(productosOrganizados.length){
            productoMasVendido.textContent=productosOrganizados[0][0]
        }
        else{productoMasVendido.textContent="---"}
    }
const mostrarMayorStock=(array)=>{
    const resultado =  array.toSorted(function(a,b){
        return b.stock - a.stock
    })
    productoConMayorStock.textContent = resultado[0].nombre
}
const mostrarValorDelInventario=(array)=>{
    const resultado = array.reduce((acum,producto)=>{
        acum+= producto.precio * producto.stock
        return acum
    },0)
    valorDelInventario.textContent=resultado+"$"
}
const mostrarUnidadesVendidas=(array)=>{
    const productos = organizarVentasPorCantidad(array)
    const resultado = productos.reduce((acum,producto)=>{
        acum+=producto[1]
        return acum
    },0)
    unidadesMasVendidas.textContent=resultado
}

btn.addEventListener("click",function(){
    mostrarProductoMasVendido(ventas)
    mostrarMayorStock(inventario)
    mostrarValorDelInventario(inventario)
    mostrarUnidadesVendidas(ventas)

})

