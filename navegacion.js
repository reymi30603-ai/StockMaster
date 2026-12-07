const navbtn = document.querySelectorAll(".nav-btn")

const SectionInventario =document.getElementById("inventario") 
const SectionEstadisticas =document.getElementById("estadisticas")
const paneles = document.querySelectorAll(".panel")

const navegar =()=>{
    navbtn.forEach(function(btn){
        btn.onclick=function(){
            for(pane of paneles){
                if(pane.id==btn.dataset.section){
                    pane.classList.remove("oculto")
                    btn.classList.add("activo")
                }
                else{
                    pane.classList.add("oculto")
                }
            }
            btn.classList.add("activo")
        }
    })
}
navegar()