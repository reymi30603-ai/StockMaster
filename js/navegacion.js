const navbtn = document.querySelectorAll(".nav-btn")
const SectionInventario =document.getElementById("inventario") 
const SectionEstadisticas =document.getElementById("estadisticas")
const paneles = document.querySelectorAll(".panel")


const llamarFuncionesDeActualizacion=(btn)=>{
if(btn.dataset.section==="inventario"){
    actualizarInventario(inventario)
}
else if(btn.dataset.section==="ventas"){
    iniciarVentas()
}
else if(btn.dataset.section==="estadisticas"){
    iniciarEstadisticas(ventas,inventario)
}
}

const navegar =()=>{
    navbtn.forEach(function(btn){
        btn.onclick=function(){
            navbtn.forEach(function(btn){
                btn.classList.remove("activo")
            })
            for(pane of paneles){
                if(pane.id==btn.dataset.section){
                    pane.classList.remove("oculto")
                    btn.classList.add("activo")
                }
                else{
                    pane.classList.add("oculto")
                }
            }
            llamarFuncionesDeActualizacion(btn)
        }
    })
}
navegar()
